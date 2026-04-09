import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function AboutSection() {
  return (
    <section id="about" className="section-shell section-gap">
      <div className="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
        <Reveal>
          <SectionHeading
            eyebrow="Our Story"
            title="Berlin energy, artisan precision, and a warm place to reset."
            description="Veloura Coffee House opened in 2019 in the heart of Mitte with one mission: create a coffee experience that feels intentional from the first sip to the final detail."
          />
          <p className="mt-5 text-sm leading-relaxed text-[color:var(--text-soft)] md:text-base">
            We roast in small weekly batches, collaborate with independent bakeries,
            and design every corner for deep focus and easy conversation.
            Whether you are shipping a project, sketching your next idea,
            or meeting friends after work, Veloura is built for crafted moments.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="glass-card group relative overflow-hidden rounded-3xl p-3">
            <div className="relative h-[360px] overflow-hidden rounded-2xl sm:h-[430px]">
              <Image
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1200&q=80"
                alt="Warm and cozy interior at Veloura Coffee House in Berlin"
                fill
                className="object-cover transition duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
