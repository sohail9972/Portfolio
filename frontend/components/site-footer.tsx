import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between md:px-6">
        <p>
          {siteConfig.name} • {siteConfig.role}
        </p>
        <div className="flex gap-4">
          <Link href={siteConfig.social.github} target="_blank">
            GitHub
          </Link>
          <Link href={siteConfig.social.linkedin} target="_blank">
            LinkedIn
          </Link>
          <Link href="/resume.pdf" target="_blank">
            Resume
          </Link>
        </div>
      </div>
    </footer>
  );
}

