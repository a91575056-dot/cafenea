import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { menuCategories } from "@/lib/site-data";

export function MenuSection() {
  return (
    <section id="menu" className="section-shell section-gap">
      <Reveal>
        <SectionHeading
          eyebrow="Menu Preview"
          title="Curated favorites for espresso lovers and slow-sipping afternoons."
          description="Signature classics and seasonally tuned creations made to balance boldness, clarity, and comfort."
        />
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {menuCategories.map((category, categoryIndex) => (
          <Reveal key={category.title} delay={0.06 * categoryIndex}>
            <div className="glass-card rounded-3xl p-4 sm:p-5">
              <h3 className="font-display text-2xl text-[color:var(--text-strong)]">{category.title}</h3>

              <div className="mt-5 space-y-4">
                {category.items.map((item) => (
                  <article
                    key={item.name}
                    className="group rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-3 shadow-[var(--soft-shadow)] transition duration-300 hover:-translate-y-1.5 hover:border-[color:var(--accent)]/55 hover:shadow-[var(--deep-shadow)]"
                  >
                    <div className="relative h-40 overflow-hidden rounded-xl">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                    </div>
                    <div className="mt-3 flex items-start justify-between gap-3">
                      <h4 className="text-base font-semibold text-[color:var(--text-strong)]">
                        {item.name}
                      </h4>
                      <p className="shrink-0 text-sm font-semibold text-[color:var(--accent)]">{item.price}</p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[color:var(--text-soft)]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
