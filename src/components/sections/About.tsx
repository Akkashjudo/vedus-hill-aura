import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const points = [
  "Private 3BHK villa — not a shared floor, not a single room",
  "500 metres from Kodaikanal Lake, on Bear Shola Road",
  "Fully furnished: kitchen, hot water, Wi-Fi, and free parking",
  "Comfortable for 6 adults, expandable up to 10",
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 bg-bg-page overflow-hidden">
      <div className="container-luxe grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <Reveal>
          <div className="relative">
            <div className="img-zoom rounded-3xl overflow-hidden shadow-lift aspect-[4/5] max-w-md mx-auto lg:mx-0">
              <Image
                src="/images/villa-living-room-wooden-flooring-kodaikanal.jpg"
                alt="Warm wood-floored living room inside the 3BHK villa in Kodaikanal"
                width={800}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-8 -right-4 lg:-right-10 w-48 rounded-2xl overflow-hidden shadow-lift border-4 border-bg-page">
              <Image
                src="/images/villa-bathroom-hot-water-kodaikanal.jpg"
                alt="Clean modern bathroom with hot water shower at Vedu's Hill Aura villa"
                width={400}
                height={500}
                className="h-56 w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="kicker">The Property</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950 leading-tight">
              A 3BHK Holiday Home Built for Kodaikanal&rsquo;s Quiet Hours
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="rule-gold my-6" />
            <p className="text-ink-600 leading-relaxed text-base sm:text-lg">
              Vedu&rsquo;s Hill Aura is a premium holiday villa on Bear Shola Road, wrapped in
              pine and mountain mist, just 500 metres from Kodaikanal Lake. It was designed
              around one idea: your group deserves a whole villa to itself — not a room, not a
              shared hallway. Floor-to-ceiling glass, warm wood interiors, and a private terrace
              lounge make it feel less like a stay and more like a second home in the hills.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-8 space-y-3.5">
              {points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-ink-800">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-9">
              <Button href="#rooms" variant="forest">
                Explore the Villa
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
