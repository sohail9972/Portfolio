import { AdminLogin } from "@/components/forms/admin-login";
import { SectionHeading } from "@/components/section-heading";

export const metadata = {
  title: "Admin"
};

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-16 md:px-6">
      <SectionHeading
        eyebrow="Admin Dashboard"
        title="Review recruiter activity"
        description="Secure login for reviewing recruiter messages, interview requests, and comments stored in Supabase."
      />
      <AdminLogin />
    </div>
  );
}

