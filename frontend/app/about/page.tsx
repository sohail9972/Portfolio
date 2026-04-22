import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-16 md:px-6">
      <SectionHeading
        eyebrow="About Me"
        title="I build products that communicate clearly and scale sensibly"
        description="My strongest work sits at the intersection of product clarity, engineering discipline, and thoughtful UX."
      />
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="space-y-4">
            <h3 className="text-2xl font-bold">How I work</h3>
            <p className="text-muted-foreground">
              I care about readable systems, smooth user journeys, and technical choices that keep future iterations
              cheap.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="space-y-4">
            <h3 className="text-2xl font-bold">What recruiters get</h3>
            <p className="text-muted-foreground">
              Fast evidence of communication, architecture thinking, implementation ability, and practical business
              outcomes.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

