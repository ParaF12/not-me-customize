"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { templates, generateSlug, type SiteData } from "@/lib/templates";
import RingMenu from "@/components/RingMenu";

export default function Home() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [creating, setCreating] = useState<string | null>(null);

  async function createSite(templateId: string) {
    const template = templates.find((t) => t.id === templateId);
    if (!template || creating) return;
    setCreating(templateId);
    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: template.name,
          slug: generateSlug(template.name),
          data: template.data satisfies SiteData,
        }),
      });
      if (!res.ok) throw new Error("create failed");
      const site = await res.json();
      router.push(`/s/${site.slug}`);
    } finally {
      setCreating(null);
      setMenuOpen(false);
    }
  }

  return (
    <div className="dot-canvas min-h-screen bg-[#FAFAFA]">
      <RingMenu
        open={menuOpen}
        busy={creating !== null}
        onToggle={() => setMenuOpen((v) => !v)}
        onSelect={(id) => void createSite(id)}
      />
    </div>
  );
}
