import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { nearbyAttractions } from "@/lib/content";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Nearby() {
  return (
    <section id="nearby" className="py-24 sm:py-32 bg-stone-50">
      <div className="container-luxe">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="max-w-2xl">
            <Reveal>
              <p className="kicker">Nearby Attractions</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
                A Villa Near Kodaikanal Lake, With Everything Around It
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.14}>
            <a
              href={siteConfig.googleMaps.directionsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-pine-800 hover:text-gold-600 transition-colors shrink-0"
            >
              <MapPin size={16} /> Get Directions
            </a>
          </Reveal>
        </div>

        <RevealGroup className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {nearbyAttractions.map((place) => (
            <RevealItem key={place.name}>
              <div className="rounded-2xl bg-bg-panel border border-border-soft p-6 h-full shadow-soft hover:shadow-lift transition-shadow duration-300">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold text-pine-950">
                    {place.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-gold-300/25 px-2.5 py-1 text-xs font-semibold text-gold-600">
                    {place.distance}
                  </span>
                </div>
                <p className="mt-2.5 text-sm text-ink-600 leading-relaxed">{place.description}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
