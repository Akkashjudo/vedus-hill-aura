import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { amenities } from "@/lib/content";
import { Wifi, BedDouble, ChefHat, Droplets, Car, Trees, Users, UsersRound, Waves, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  wifi: Wifi,
  bed: BedDouble,
  kitchen: ChefHat,
  water: Droplets,
  parking: Car,
  nature: Trees,
  family: Users,
  group: UsersRound,
  lake: Waves,
};

export function Amenities() {
  return (
    <section id="amenities" className="py-24 sm:py-32 bg-canopy noise-overlay relative overflow-hidden">
      <div className="container-luxe relative">
        <div className="max-w-2xl">
          <Reveal>
            <p className="kicker kicker-light">Amenities</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-white">
              Everything a Luxury Stay in Kodaikanal Should Include
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-stone-300 leading-relaxed">
              No compromises on comfort — from reliable hot water on cold mountain mornings to a
              kitchen ready for a home-cooked family dinner.
            </p>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {amenities.map((a) => {
            const Icon = iconMap[a.icon];
            return (
              <RevealItem key={a.title}>
                <div className="glass-panel rounded-2xl p-6 h-full hover:bg-white/[0.09] transition-colors duration-300">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-gradient text-pine-950">
                    <Icon size={19} strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{a.title}</h3>
                  <p className="mt-1.5 text-sm text-stone-300 leading-relaxed">{a.description}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
