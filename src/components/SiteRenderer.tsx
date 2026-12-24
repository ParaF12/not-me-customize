import type { Section } from "@/lib/templates";

export default function SiteRenderer({
  sections,
}: {
  sections: Section[];
}) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      {sections.length === 0 && (
        <p className="text-zinc-500">This site has no content yet.</p>
      )}
      {sections.map((section, i) => {
        switch (section.type) {
          case "hero":
            return (
              <section
                key={i}
                className={`py-16 ${
                  section.align === "center" ? "text-center" : "text-left"
                }`}
              >
                <h1 className="text-4xl font-bold tracking-tight text-zinc-900">
                  {section.heading}
                </h1>
                {section.subheading && (
                  <p className="mt-4 text-lg text-zinc-600">
                    {section.subheading}
                  </p>
                )}
              </section>
            );
          case "text":
            return (
              <section key={i} className="py-8">
                {section.heading && (
                  <h2 className="text-2xl font-semibold text-zinc-900">
                    {section.heading}
                  </h2>
                )}
                <p className="mt-3 whitespace-pre-line text-zinc-700">
                  {section.body}
                </p>
              </section>
            );
          case "features":
            return (
              <section key={i} className="py-8">
                {section.heading && (
                  <h2 className="text-2xl font-semibold text-zinc-900">
                    {section.heading}
                  </h2>
                )}
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {section.items.map((item, j) => (
                    <div
                      key={j}
                      className="rounded-xl border border-zinc-200 p-5"
                    >
                      <h3 className="font-semibold text-zinc-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-600">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            );
          case "image":
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={section.url}
                alt={section.alt ?? ""}
                className="my-8 w-full rounded-xl"
              />
            );
          case "footer":
            return (
              <footer
                key={i}
                className="mt-16 border-t border-zinc-200 pt-8 text-center text-sm text-zinc-500"
              >
                {section.text}
              </footer>
            );
          default:
            return null;
        }
      })}
    </main>
  );
}
