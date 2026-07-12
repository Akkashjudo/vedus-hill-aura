import { Check, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { siteConfig, whatsappHref, defaultWhatsappMessage } from "@/lib/site-config";

const inclusions = [
  "Entire 3BHK private villa",
  "Comfortably sleeps 6 adults",
  "High-speed Wi-Fi & free parking",
  "Fully equipped kitchen access",
  "Hot water, all bathrooms",
  "500m walk to Kodaikanal Lake",
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32 bg-bg-page">
      <div className="container-luxe">
        <div className="max-w-2xl mx-auto text-center">
          <Reveal>
            <p className="kicker justify-center flex">Booking Offer</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
              Simple, Honest Direct-Booking Pricing
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-ink-600 leading-relaxed">
              One transparent rate, no OTA commission hidden inside it. Best price guaranteed
              when you book directly with us.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-lift border border-border-soft grid md:grid-cols-5">
            <div className="md:col-span-3 bg-bg-panel p-8 sm:p-10">
              <span className="inline-flex items-center rounded-full bg-gold-300/25 px-3 py-1.5 text-xs font-semibold text-gold-600">
                Special Offer &middot; Direct Booking
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold text-pine-950">
                One Night Stay — 3BHK Villa
              </h3>
              <ul className="mt-6 space-y-3">
                {inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <Check size={16} className="mt-0.5 shrink-0 text-pine-700" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center gap-2.5 rounded-xl bg-stone-50 border border-border-soft px-4 py-3">
                <Users size={16} className="text-pine-700 shrink-0" />
                <p className="text-xs text-ink-600">
                  Extra adult beyond 6: <strong>₹{siteConfig.pricing.extraAdult.toLocaleString("en-IN")}</strong> per
                  person &middot; maximum {siteConfig.pricing.maxOccupancy} adults
                </p>
              </div>
            </div>

            <div className="md:col-span-2 bg-canopy noise-overlay p-8 sm:p-10 flex flex-col justify-center items-center text-center">
              <p className="kicker kicker-light">Starting From</p>
              <p className="mt-3 font-display text-5xl sm:text-6xl font-bold text-white leading-none">
                ₹{siteConfig.pricing.oneNight.toLocaleString("en-IN")}
              </p>
              <p className="mt-2 text-stone-300 text-sm">per night, up to 6 adults</p>
              <div className="mt-8 w-full flex flex-col gap-3" id="booking">
                <Button href={whatsappHref(defaultWhatsappMessage)} variant="gold" className="w-full">
                  Book on WhatsApp
                </Button>
                <Button href={`tel:${siteConfig.contact.phone}`} variant="ghost-light" className="w-full">
                  Call {siteConfig.contact.phoneDisplay}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
