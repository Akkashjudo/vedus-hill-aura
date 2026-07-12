import Image from "next/image";
import { MapPin, Users, ShieldCheck, Phone, Navigation } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { callHref, siteConfig, whatsappHref, defaultWhatsappMessage } from "@/lib/site-config";

const stats = [
  { icon: MapPin, value: "500m", label: "from Kodaikanal Lake" },
  { icon: Users, value: "Up to 10", label: "adults, 3BHK villa" },
  { icon: ShieldCheck, value: "Best Price", label: "guaranteed, direct" },
  { icon: null, value: `₹${siteConfig.pricing.oneNight.toLocaleString("en-IN")}`, label: "per night" },
];

function StatItem({ icon: Icon, value, label }: (typeof stats)[number]) {
  return (
    <div className="flex items-center gap-3 min-w-0">
      <span
        className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full text-sm font-display font-semibold ${
          Icon ? "bg-white/10 text-gold-300" : "bg-gold-gradient text-pine-950"
        }`}
      >
        {Icon ? <Icon size={16} className="sm:hidden" /> : "₹"}
        {Icon ? <Icon size={17} className="hidden sm:block" /> : null}
      </span>
      <div className="min-w-0">
        <p className="text-white text-sm font-semibold leading-tight truncate">{value}</p>
        <p className="text-stone-300 text-xs truncate">{label}</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative w-full bg-pine-950" style={{ minHeight: "max(100svh, 620px)" }}>
      {/* Background image + overlay, pinned to exactly one viewport tall (not the whole
          section, which can grow taller than 100svh when hero content wraps onto extra
          lines). This keeps the object-position crop math predictable on every screen
          size instead of drifting with content length. Mobile object-position is left
          untouched — only the tablet/desktop tiers are retuned to keep the roofline in
          frame on wide aspect ratios. */}
      <div className="absolute inset-x-0 top-0 h-[100svh] min-h-[620px] overflow-hidden">
        <Image
          src="/images/villa-exterior-day-facade-kodaikanal.jpg"
          alt="Vedu's Hill Aura luxury 3BHK villa exterior in daylight, Bear Shola Road, Kodaikanal"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_30%] sm:object-[50%_22%] lg:object-[50%_12%] xl:object-[50%_8%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(6,14,10,0.82) 0%, rgba(6,14,10,0.58) 38%, rgba(6,14,10,0.28) 75%, rgba(6,14,10,0.35) 100%), linear-gradient(0deg, rgba(6,14,10,0.92) 0%, rgba(6,14,10,0.15) 22%, rgba(6,14,10,0.08) 60%, rgba(6,14,10,0.42) 100%)",
          }}
        />
      </div>

      {/* Content — normal top-to-bottom flow, guaranteed clear of the fixed header via
          padding-top. Never bottom-anchored, so it can never scroll up behind the header
          and never depends on the section being exactly one viewport tall. */}
      <div className="relative z-10 container-luxe pt-[112px] sm:pt-[128px] pb-16 sm:pb-20">
        <Reveal>
          <p className="kicker kicker-light flex items-center gap-2 flex-wrap">
            <MapPin size={13} className="shrink-0" /> Bear Shola Road &middot; Kodaikanal, Tamil Nadu
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="text-balance mt-5 max-w-3xl font-display text-[2rem] leading-[1.15] sm:text-5xl sm:leading-[1.1] lg:text-[3.6rem] lg:leading-[1.06] font-semibold text-white">
            A Luxury Villa in Kodaikanal, <em className="italic text-gold-300 font-medium">500 Metres</em> from the Lake
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="text-balance mt-5 sm:mt-6 max-w-xl text-sm sm:text-lg text-stone-200 leading-relaxed">
            A premium 3BHK holiday villa on Bear Shola Road — private, fully furnished, and
            built for families and friends who want the hills done properly. Direct booking,
            best price, no OTA markup.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row gap-3 sm:items-center">
            <Button
              href={whatsappHref(defaultWhatsappMessage)}
              variant="gold"
              className="w-full sm:w-auto"
            >
              Check Availability on WhatsApp
            </Button>
            <Button href={callHref} variant="ghost-light" className="w-full sm:w-auto" icon={<Phone size={16} />}>
              Call Now
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.36}>
          <a
            href={siteConfig.googleMaps.directionsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-stone-200 hover:text-gold-300 transition-colors"
          >
            <Navigation size={15} />
            Get Directions
          </a>
        </Reveal>

        {/* Trust stats — always in normal document flow, directly beneath the CTAs.
            No absolute positioning, no negative margins, no overlap into the next
            section: the card can never be clipped and never leaves a compensating gap
            behind it. */}
        <Reveal delay={0.42}>
          <div className="mt-10 sm:mt-12 glass-panel rounded-2xl sm:rounded-3xl px-5 sm:px-8 py-5 sm:py-6 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 shadow-lift">
            {stats.map((s) => (
              <StatItem key={s.label} {...s} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
