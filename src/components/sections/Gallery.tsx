"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { galleryImages, type GalleryImage } from "@/lib/content";

const categories = ["All", "Exterior", "Living", "Bedroom", "Kitchen", "Bathroom", "Detail"] as const;

export function Gallery() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered: GalleryImage[] =
    filter === "All" ? galleryImages : galleryImages.filter((g) => g.category === filter);

  const openAt = (img: GalleryImage) => {
    setLightboxIndex(galleryImages.findIndex((g) => g.src === img.src));
  };

  const close = () => setLightboxIndex(null);
  const next = () =>
    setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryImages.length));
  const prev = () =>
    setLightboxIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length));

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-stone-50">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <Reveal>
            <p className="kicker">Gallery</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
              A Closer Look at the Villa
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.14}>
          <div className="mt-10 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 ${
                  filter === c ? "bg-pine-900 text-white" : "bg-white text-ink-600 hover:bg-stone-200 border border-border-soft"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 columns-2 md:columns-3 gap-4 [column-fill:_balance]">
          {filtered.map((img) => (
            <button
              key={img.src}
              onClick={() => openAt(img)}
              className="img-zoom mb-4 block w-full rounded-2xl overflow-hidden shadow-soft break-inside-avoid"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={600}
                height={750}
                loading="lazy"
                className="h-auto w-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-pine-950/95 flex items-center justify-center p-4 sm:p-10"
            onClick={close}
          >
            <button
              aria-label="Close gallery"
              onClick={close}
              className="absolute top-5 right-5 text-white/80 hover:text-white"
            >
              <X size={28} />
            </button>
            <button
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-3 sm:left-8 text-white/70 hover:text-white"
            >
              <ChevronLeft size={32} />
            </button>
            <button
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-3 sm:right-8 text-white/70 hover:text-white"
            >
              <ChevronRight size={32} />
            </button>

            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-4xl w-full aspect-[4/3]"
            >
              <Image
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                fill
                sizes="90vw"
                className="object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
