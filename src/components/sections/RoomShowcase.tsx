"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { BedDouble, Users } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const rooms = [
  {
    key: "bedroom-1",
    label: "Bedroom One",
    title: "The Master Suite",
    image: "/images/villa-bedroom-luxury-linen-kodaikanal.jpg",
    alt: "Master bedroom with premium black linen and folded towel art in the Kodaikanal villa",
    description:
      "King-size comfort with premium linen, curated wall art, and a private view — the quietest corner of the villa.",
    occupancy: "Sleeps 2",
  },
  {
    key: "bedroom-2",
    label: "Bedroom Two",
    title: "The Garden View Room",
    image: "/images/villa-bedroom-king-bed-kodaikanal.jpg",
    alt: "King-size bedroom with wooden headboard and reading lights at Vedu's Hill Aura",
    description:
      "A warm, wood-toned room with soft ambient lighting, built for restful nights after a day exploring the hills.",
    occupancy: "Sleeps 2",
  },
  {
    key: "bedroom-3",
    label: "Bedroom Three",
    title: "The Family Room",
    image: "/images/villa-bedroom-sage-wardrobe-kodaikanal.jpg",
    alt: "Bedroom with sage-green wardrobe and warm bedding in the 3BHK villa Kodaikanal",
    description:
      "Generous storage and a flexible layout make this room ideal for families travelling with children.",
    occupancy: "Sleeps 2",
  },
  {
    key: "living",
    label: "Living & Lounge",
    title: "The Glass Lounge",
    image: "/images/villa-glass-terrace-lounge-kodaikanal.jpg",
    alt: "Glass-enclosed terrace lounge seating at the Kodaikanal villa with string lights",
    description:
      "A floor-to-ceiling glass terrace strung with warm lights — where every stay ends up in the evening.",
    occupancy: "Shared space",
  },
  {
    key: "kitchen",
    label: "Kitchen",
    title: "The Full Kitchen",
    image: "/images/villa-fully-equipped-kitchen-kodaikanal.jpg",
    alt: "Fully equipped modern kitchen at Vedu's Hill Aura holiday home in Kodaikanal",
    description:
      "Cook a real family meal — hob, cookware, refrigerator, and counter space, fully equipped.",
    occupancy: "Shared space",
  },
];

export function RoomShowcase() {
  const [active, setActive] = useState(0);
  const room = rooms[active];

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

        <Reveal delay={0.14}>
          <div className="mt-10 flex flex-wrap gap-2">
            {rooms.map((r, i) => (
              <button
                key={r.key}
                onClick={() => setActive(i)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                  active === i
                    ? "bg-pine-900 text-white"
                    : "bg-stone-100 text-ink-600 hover:bg-stone-200"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid lg:grid-cols-5 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-3 relative rounded-3xl overflow-hidden aspect-[16/11] shadow-lift">
            <AnimatePresence mode="wait">
              <motion.div
                key={room.key}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={room.image}
                  alt={room.alt}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                  priority={active === 0}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={room.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-300/25 px-3 py-1.5 text-xs font-semibold text-gold-600">
                  <BedDouble size={13} /> {room.occupancy}
                </span>
                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-pine-950">
                  {room.title}
                </h3>
                <p className="mt-3 text-ink-600 leading-relaxed">{room.description}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center gap-2.5 rounded-2xl border border-border-soft bg-stone-50 px-4 py-3.5">
              <Users size={17} className="text-pine-700" />
              <p className="text-sm text-ink-700">
                Full villa comfortably sleeps <strong>6 adults</strong>, expandable to{" "}
                <strong>10 adults</strong> maximum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
