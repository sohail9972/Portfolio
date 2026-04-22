import Link from "next/link";
import { HeroSection } from "@/components/hero-section";
import { SectionHeading } from "@/components/section-heading";
import { CommentForm } from "@/components/forms/comment-form";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { blogPosts, experiences, projects, skills } from "@/lib/site";

export default function HomePage() {
  return (
    <div className="space-y-20 pb-20">
      <HeroSection />

      <section className="mx-auto max-w-6xl px-4 md:px-6" id="about">
        <SectionHeading
          eyebrow="About"
          title="A portfolio built to accelerate recruiter confidence"
          description="The site is designed around fast validation: what I build, how I think, what I’ve shipped, and the easiest way to start a conversation."
        />
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-6" id="skills">
        <SectionHeading
          eyebrow="Skills"
          title="Modern stack, production mindset"
          description="I work across UX, APIs, data persistence, deployment, and iteration loops that keep products moving."
        />
        <div className="mt-8 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full border bg-card px-4 py-2 text-sm">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-6" id="experience">
        <SectionHeading
          eyebrow="Experience"
          title="Work that balances polish and delivery"
          description="A few of the roles and outcomes that shaped how I build."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {experiences.map((experience) => (
            <Card key={experience.title}>
              <CardContent className="space-y-3">
                <p className="text-sm uppercase tracking-[0.25em] text-primary">{experience.period}</p>
                <h3 className="text-2xl font-bold">{experience.title}</h3>
                <p className="font-medium text-muted-foreground">{experience.company}</p>
                <p className="text-muted-foreground">{experience.summary}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-6" id="projects">
        <SectionHeading
          eyebrow="Projects"
          title="Case-study friendly showcases"
          description="Selected builds that reflect technical range and product thinking."
        />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title}>
              <CardContent className="space-y-4">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-6" id="blog">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Blog"
            title="Writing that shows how I think"
            description="Short, recruiter-friendly articles that explain process, tradeoffs, and outcomes."
          />
          <Button asChild variant="outline">
            <Link href="/blog">View all posts</Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {blogPosts.map((post) => (
            <Card key={post.slug}>
              <CardContent className="space-y-3">
                <p className="text-sm text-primary">{post.publishedAt}</p>
                <h3 className="text-xl font-bold">{post.title}</h3>
                <p className="text-muted-foreground">{post.excerpt}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="Recruiter Feedback"
              title="Leave a quick comment"
              description="A lightweight way for recruiters or hiring managers to leave context after visiting the portfolio."
            />
          </div>
          <Card>
            <CardContent>
              <CommentForm />
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}

