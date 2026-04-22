"use client";

import { useState } from "react";
import { adminLogin, fetchAdminDashboard } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type DashboardData = {
  contacts: Record<string, string>[];
  interviews: Record<string, string>[];
  comments: Record<string, string>[];
};

export function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [data, setData] = useState<DashboardData | null>(null);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    try {
      setError("");
      const session = await adminLogin({ email, password });
      setToken(session.access_token);
      const dashboard = await fetchAdminDashboard(session.access_token);
      setData(dashboard as DashboardData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardContent className="p-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-email">Admin Email</Label>
              <Input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-password">Password</Label>
              <Input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <Button type="submit">Open Dashboard</Button>
            {error && <p className="text-sm text-destructive">{error}</p>}
            {token && <p className="text-sm text-primary">Authenticated successfully.</p>}
          </form>
        </CardContent>
      </Card>

      {data && (
        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardContent className="space-y-4 p-6">
              <h3 className="text-xl font-semibold">Contacts</h3>
              {data.contacts.map((item) => (
                <div key={item.id} className="rounded-2xl bg-secondary/70 p-4 text-sm">
                  <p className="font-semibold">{item.name}</p>
                  <p>{item.email}</p>
                  <p>{item.company}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 p-6">
              <h3 className="text-xl font-semibold">Interviews</h3>
              {data.interviews.map((item) => (
                <div key={item.id} className="rounded-2xl bg-secondary/70 p-4 text-sm">
                  <p className="font-semibold">{item.recruiter_name}</p>
                  <p>{item.company}</p>
                  <p>{item.preferred_date}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-4 p-6">
              <h3 className="text-xl font-semibold">Comments</h3>
              {data.comments.map((item) => (
                <div key={item.id} className="rounded-2xl bg-secondary/70 p-4 text-sm">
                  <p className="font-semibold">{item.recruiter_name}</p>
                  <p>{item.company}</p>
                  <p>{item.comment}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

