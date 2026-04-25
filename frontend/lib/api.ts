export type ApiResponse = {
  message: string;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8001"}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {})
    }
  });

  if (!response.ok) {
    const payload = await response
      .json()
      .catch(() => ({ detail: `Request failed with status ${response.status}` }));

    const detail =
      typeof payload?.detail === "string"
        ? payload.detail
        : typeof payload?.message === "string"
          ? payload.message
          : `Request failed with status ${response.status}`;

    throw new Error(detail);
  }

  return response.json() as Promise<T>;
}

export async function submitContact(data: Record<string, string>) {
  return request<ApiResponse>("/api/v1/public/contact", {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function submitInterviewRequest(data: Record<string, string>) {
  return request<ApiResponse>("/api/v1/public/interview-request", {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function submitRecruiterComment(data: Record<string, string>) {
  return request<ApiResponse>("/api/v1/public/comments", {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function adminLogin(data: Record<string, string>) {
  return request<{ access_token: string; token_type: string }>("/api/v1/admin/login", {
    method: "POST",
    body: JSON.stringify(data)
  });
}

export async function fetchAdminDashboard(token: string) {
  return request<{
    contacts: unknown[];
    interviews: unknown[];
    comments: unknown[];
  }>("/api/v1/admin/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}
