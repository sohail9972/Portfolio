import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { blogPosts } from "@/lib/site";

export const metadata = {
  title: "Blog"
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-16 md:px-6">
      <SectionHeading
        eyebrow="Blog"
        title="Thoughtful writing for technical and hiring audiences"
        description="This section can later be connected to a CMS or Supabase-backed content table."
      />
      <div className="grid gap-6">
        {blogPosts.map((post) => (
          <Card key={post.slug}>
            <CardContent className="space-y-3">
              <p className="text-sm text-primary">{post.publishedAt}</p>
              <h2 className="text-2xl font-bold">{post.title}</h2>
              <p className="text-muted-foreground">{post.excerpt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

