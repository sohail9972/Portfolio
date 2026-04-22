import { ContactForm } from "@/components/forms/contact-form";
import { InterviewRequestForm } from "@/components/forms/interview-request-form";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-16 md:px-6">
      <SectionHeading
        eyebrow="Contact"
        title="Reach out directly"
        description="Two recruiter-friendly paths: send a message or request an interview slot."
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardContent className="space-y-6">
            <h2 className="text-2xl font-bold">Recruiter Contact Form</h2>
            <ContactForm />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-6">
            <h2 className="text-2xl font-bold">Interview Request Form</h2>
            <InterviewRequestForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

