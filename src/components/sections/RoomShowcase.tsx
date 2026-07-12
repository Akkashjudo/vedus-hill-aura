import Image from "next/image";
import { BedDouble, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function RoomShowcase() {
  return (
    <section id="rooms" className="py-24 sm:py-32 bg-bg-page">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <Reveal>
            <p className="kicker">Room Showcase</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
              Inside the 3BHK Villa
            </h2>
          </Reveal>
        </div>

        <div className="mt-10 grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-3">
            <div className="img-zoom relative rounded-3xl overflow-hidden aspect-[16/11] shadow-lift">
              <Image
                src="/images/villa-bedroom-luxury-linen-kodaikanal.jpg"
                alt="Master bedroom with premium black linen and folded towel art in the Kodaikanal villa"
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-300/25 px-3 py-1.5 text-xs font-semibold text-gold-600">
              <BedDouble size={13} /> Sleeps 2
            </span>
            <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-pine-950">
              The Master Suite
            </h3>
            <p className="mt-3 text-ink-600 leading-relaxed">
              King-size comfort with premium linen, curated wall art, and a private view — the
              quietest corner of the villa.
            </p>

            <div className="mt-8 flex items-center gap-2.5 rounded-2xl border border-border-soft bg-stone-50 px-4 py-3.5">
              <Users size={17} className="text-pine-700" />
              <p className="text-sm text-ink-700">
                Full villa comfortably sleeps <strong>6 adults</strong>, expandable to{" "}
                <strong>10 adults</strong> maximum.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
