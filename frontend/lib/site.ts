export const siteConfig = {
  name: "Sohail Portfolio",
  title: "Recruiter-Focused Portfolio Platform",
  description:
    "A modern personal portfolio designed to help recruiters evaluate experience, projects, writing, and reach out quickly.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000",
  email: "sohail@example.com",
  location: "India",
  role: "Full-Stack Developer",
  social: {
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername"
  }
};

export const stats = [
  { label: "Years building", value: "5+" },
  { label: "Projects shipped", value: "20+" },
  { label: "Avg reply time", value: "<24h" }
];

export const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "FastAPI",
  "Supabase",
  "PostgreSQL",
  "Tailwind CSS",
  "Framer Motion",
  "REST APIs",
  "CI/CD"
];

export const experiences = [
  {
    title: "Senior Full-Stack Developer",
    company: "GrowthStack Labs",
    period: "2023 - Present",
    summary:
      "Built recruiter-friendly product experiences, portfolio systems, and internal tools with measurable conversion improvements."
  },
  {
    title: "Frontend Engineer",
    company: "Nimbus Digital",
    period: "2021 - 2023",
    summary:
      "Delivered polished React interfaces, performance optimization, and responsive design systems for B2B products."
  }
];

export const projects = [
  {
    title: "TalentOps Dashboard",
    description:
      "An analytics dashboard for tracking inbound candidates, interview flow, and hiring team performance.",
    stack: ["Next.js", "FastAPI", "PostgreSQL"]
  },
  {
    title: "Creator Commerce Platform",
    description:
      "A storefront and admin suite with CMS publishing, payment workflows, and customer automation.",
    stack: ["React", "Supabase", "Tailwind CSS"]
  },
  {
    title: "Portfolio CMS",
    description:
      "A deployable personal branding system with blog publishing, inbound forms, and recruiter feedback capture.",
    stack: ["Next.js", "FastAPI", "Render"]
  }
];

export const blogPosts = [
  {
    slug: "building-for-recruiter-conversion",
    title: "Building portfolios that convert recruiter interest",
    excerpt:
      "How to reduce friction between discovery, validation, and outreach in a personal portfolio.",
    publishedAt: "2026-04-10"
  },
  {
    slug: "full-stack-case-study-writing",
    title: "How I write full-stack case studies recruiters actually read",
    excerpt:
      "A practical framework for showing product thinking, technical depth, and delivery outcomes.",
    publishedAt: "2026-03-28"
  }
];

