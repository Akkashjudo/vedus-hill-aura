import { MapPin, Navigation } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export function MapEmbed() {
  return (
    <section className="pb-24 sm:pb-32 bg-bg-page">
      <div className="container-luxe">
        <Reveal>
          <div className="rounded-3xl overflow-hidden border border-border-soft shadow-soft grid lg:grid-cols-5">
            <div className="lg:col-span-2 bg-canopy noise-overlay p-8 sm:p-10 flex flex-col justify-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-gradient text-pine-950">
                <MapPin size={19} />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                Find Us on Bear Shola Road
              </h3>
              <p className="mt-3 text-stone-300 leading-relaxed text-sm">
                {siteConfig.address.full}
              </p>
              <p className="mt-1 text-gold-300 text-sm font-medium">
                {siteConfig.address.landmark}
              </p>
              <div className="mt-7">
                <Button href={siteConfig.googleMaps.directionsLink} variant="gold" icon={<Navigation size={16} />}>
                  Get Directions
                </Button>
              </div>
            </div>
            <div className="lg:col-span-3 min-h-[320px]">
              <iframe
                src={siteConfig.googleMaps.embedSrc}
                title="Vedu's Hill Aura location on Google Maps — Bear Shola Road, Kodaikanal"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 320, display: "block" }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
