import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryImages } from "@/lib/site-data";

export function GallerySection() {
  return (
    <section id="gallery" className="section-shell section-gap">
      <Reveal>
        <SectionHeading
          eyebrow="Gallery"
          title="A visual diary of texture, light, and coffee craft."
          description="Swipe on mobile, explore details on desktop. Every frame reflects the Veloura atmosphere."
        />
      </Reveal>

      <Reveal delay={0.08} className="mt-8 md:hidden">
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2">
          {galleryImages.map((image) => (
            <div
              key={image.src}
              className="relative h-[420px] min-w-[82%] snap-center overflow-hidden rounded-3xl"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="80vw"
              />
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-8 hidden md:block">
        <div className="columns-2 gap-4 lg:columns-3">
          {galleryImages.map((image, index) => (
            <article
              key={image.src}
              className={`group mb-4 break-inside-avoid overflow-hidden rounded-3xl ${
                index % 3 === 0 ? "h-[360px]" : index % 3 === 1 ? "h-[290px]" : "h-[420px]"
              }`}
            >
              <div className="relative h-full overflow-hidden rounded-3xl border border-[color:var(--border)]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
