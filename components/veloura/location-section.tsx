import { Clock3, Mail, MapPin, PhoneCall } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactInfo, openingHours } from "@/lib/site-data";

export function LocationSection() {
  return (
    <section id="visit" className="section-shell section-gap">
      <Reveal>
        <SectionHeading
          eyebrow="Location and Hours"
          title="Find Veloura in central Berlin."
          description="Drop in for a morning espresso, a client meeting, or a slow weekend brunch."
        />
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <Reveal delay={0.08}>
          <div className="glass-card overflow-hidden rounded-3xl p-2 sm:p-3">
            <div className="overflow-hidden rounded-2xl border border-[color:var(--border)]">
              <iframe
                title="Veloura Coffee House Berlin map"
                src="https://www.google.com/maps?q=Rosenthaler+Strasse+37,+10178+Berlin&output=embed"
                className="h-[340px] w-full sm:h-[420px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="glass-card rounded-3xl p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[color:var(--accent)]" />
                <p className="text-sm text-[color:var(--text-soft)]">{contactInfo.address}</p>
              </div>
              <div className="flex items-start gap-3">
                <PhoneCall className="mt-0.5 h-4 w-4 text-[color:var(--accent)]" />
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="text-sm text-[color:var(--text-soft)] hover:text-[color:var(--text-strong)]"
                >
                  {contactInfo.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-[color:var(--accent)]" />
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="text-sm text-[color:var(--text-soft)] hover:text-[color:var(--text-strong)]"
                >
                  {contactInfo.email}
                </a>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
              <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-[color:var(--text-strong)]">
                <Clock3 className="h-4 w-4 text-[color:var(--accent)]" /> Opening Hours
              </p>
              <ul className="space-y-2">
                {openingHours.map((item) => (
                  <li key={item.day} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-[color:var(--text-soft)]">{item.day}</span>
                    <span className="font-medium text-[color:var(--text-strong)]">{item.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
