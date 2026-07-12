import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { testimonials } from "@/lib/content";
import { Quote } from "lucide-react";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-canopy noise-overlay relative overflow-hidden">
      <div className="container-luxe relative">
        <div className="max-w-2xl">
          <Reveal>
            <p className="kicker kicker-light">Guest Stories</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-white">
              What Guests Say After Their Stay
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <RevealItem key={t.name}>
              <div className="glass-panel rounded-2xl p-7 h-full flex flex-col">
                <Quote size={26} className="text-gold-300" />
                <p className="mt-5 text-stone-100 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-6 pt-5 border-t border-white/15">
                  <p className="font-display text-base font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-stone-300 mt-0.5">
                    {t.origin} &middot; {t.stayType}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
