export type Section =
  | { type: "hero"; heading: string; subheading?: string; align?: "left" | "center" }
  | { type: "text"; heading?: string; body: string }
  | {
      type: "features";
      heading?: string;
      items: { title: string; description: string }[];
    }
  | { type: "image"; url: string; alt?: string }
  | { type: "footer"; text: string };

export interface SiteData {
  sections: Section[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
  emoji: string;
  data: SiteData;
}

export const templates: Template[] = [
  {
    id: "blank",
    name: "Blank site",
    description: "Start from an empty page",
    emoji: "📄",
    data: { sections: [] },
  },
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Showcase your work and skills",
    emoji: "🎨",
    data: {
      sections: [
        {
          type: "hero",
          heading: "Hi, I'm [Your Name]",
          subheading: "Creative developer & designer",
          align: "center",
        },
        {
          type: "features",
          heading: "What I do",
          items: [
            { title: "Web Design", description: "Clean, modern interfaces" },
            { title: "Development", description: "Fast, responsive sites" },
            { title: "Branding", description: "Memorable visual identity" },
          ],
        },
        { type: "footer", text: "© 2026 [Your Name]" },
      ],
    },
  },
  {
    id: "business",
    name: "Business",
    description: "Promote your company or service",
    emoji: "💼",
    data: {
      sections: [
        {
          type: "hero",
          heading: "Welcome to [Business Name]",
          subheading: "We help you grow",
          align: "center",
        },
        {
          type: "features",
          heading: "Our services",
          items: [
            { title: "Service 1", description: "Describe what you offer" },
            { title: "Service 2", description: "Describe what you offer" },
            { title: "Service 3", description: "Describe what you offer" },
          ],
        },
        {
          type: "text",
          heading: "Contact us",
          body: "Email us at hello@example.com or call +1 234 567 8900.",
        },
        { type: "footer", text: "© 2026 [Business Name]" },
      ],
    },
  },
  {
    id: "blog",
    name: "Blog",
    description: "Share articles and posts",
    emoji: "✍️",
    data: {
      sections: [
        {
          type: "hero",
          heading: "My Blog",
          subheading: "Thoughts, stories and ideas",
          align: "center",
        },
        {
          type: "text",
          heading: "Latest post",
          body: "Write your first post here. Share what you're learning, building, or thinking about.",
        },
        { type: "footer", text: "© 2026 My Blog" },
      ],
    },
  },
];

export function generateSlug(name: string) {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const suffix = Math.random().toString(36).slice(2, 6);
  return `${base || "site"}-${suffix}`;
}
