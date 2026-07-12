import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

const moments = [
  {
    time: "Morning",
    title: "Mist Over the Pines",
    description:
      "Wake up to hill fog drifting past the glass, coffee from your own kitchen, and a walk to Kodaikanal Lake before the town wakes up.",
    image: "/images/villa-bedroom-glass-door-view-kodaikanal.jpg",
    alt: "Bedroom sliding glass door opening to the private balcony at the villa",
  },
  {
    time: "Afternoon",
    title: "Space to Spread Out",
    description:
      "Three bedrooms, an open living room, and a kitchen big enough for everyone to help cook — no waiting for a table, no shared common areas.",
    image: "/images/villa-living-room-grey-sofa-tv-kodaikanal.jpg",
    alt: "Living room lounge with grey sofa and television at the Kodaikanal holiday villa",
  },
  {
    time: "Evening",
    title: "The Villa, Lit Up",
    description:
      "String lights, warm glass reflections, and the hill air turning cold — this is what Vedu’s Hill Aura looks like after dark, and why nobody wants to leave the terrace.",
    image: "/images/villa-exterior-night-glass-facade-kodaikanal.jpg",
    alt: "Vedu's Hill Aura villa exterior lit up in the evening, warm lighting through the glass facade",
  },
];

export function GuestExperience() {
  return (
    <section id="experience" className="py-24 sm:py-32 bg-bg-page">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <Reveal>
            <p className="kicker">Guest Experience</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
              A Day at Vedu&rsquo;s Hill Aura
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 space-y-16 sm:space-y-24">
          {moments.map((m, i) => (
            <div
              key={m.title}
              className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <div className="img-zoom rounded-3xl overflow-hidden shadow-lift aspect-[4/3]">
                  <Image
                    src={m.image}
                    alt={m.alt}
                    width={900}
                    height={675}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="kicker">{m.time}</p>
                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-pine-950">
                  {m.title}
                </h3>
                <p className="mt-4 text-ink-600 leading-relaxed text-base sm:text-lg max-w-lg">
                  {m.description}
                </p>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
