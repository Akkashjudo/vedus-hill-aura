import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Lock, Trees, MapPinned, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Lock,
    title: "Complete Privacy",
    description: "The entire 3BHK villa is yours — gated, private, and never shared with strangers.",
  },
  {
    icon: MapPinned,
    title: "Unbeatable Location",
    description: "500m from Kodaikanal Lake and Bear Shola Falls, minutes from the town centre.",
  },
  {
    icon: Trees,
    title: "Nature-Wrapped Setting",
    description: "Pine trees, hill mist, and birdsong replace traffic and crowds.",
  },
  {
    icon: Sparkles,
    title: "Thoughtful Interiors",
    description: "Warm wood, curated art, and glass architecture — designed, not just furnished.",
  },
];

export function Highlights() {
  return (
    <section className="py-24 sm:py-32 bg-stone-50">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <Reveal>
            <p className="kicker">Villa Highlights</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
              What Makes This the Best Villa in Kodaikanal for Your Group
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-5">
          <Reveal className="lg:col-span-3" delay={0.1}>
            <div className="relative rounded-3xl overflow-hidden h-full min-h-[360px] shadow-soft img-zoom">
              <Image
                src="/images/villa-exterior-day-facade-kodaikanal.jpg"
                alt="Exterior of Vedu's Hill Aura villa in daylight, Bear Shola Road Kodaikanal"
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-pine-950/85 via-pine-950/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                  Your Own Private Villa
                </h3>
                <p className="mt-2 text-stone-200 max-w-sm leading-relaxed">
                  No shared corridors, no adjoining rooms — just your group, the villa, and the
                  hills of Kodaikanal.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-2 grid sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {highlights.map((h, i) => (
              <Reveal key={h.title} delay={0.14 + i * 0.06}>
                <div className="rounded-2xl bg-bg-panel border border-border-soft p-6 h-full shadow-soft">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-pine-900/5 text-pine-800">
                    <h.icon size={20} strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-pine-950">
                    {h.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{h.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
