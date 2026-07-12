"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { faqItems } from "@/lib/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 sm:py-32 bg-stone-50">
      <div className="container-luxe grid lg:grid-cols-5 gap-12 lg:gap-16">
        <div className="lg:col-span-2">
          <Reveal>
            <p className="kicker">FAQ</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 text-ink-600 leading-relaxed">
              Can&rsquo;t find what you&rsquo;re looking for? Message us directly on WhatsApp and
              we&rsquo;ll reply within minutes.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-3">
          {faqItems.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.question} delay={0.04 * i}>
                <div className="border-b border-border-strong/60">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-pine-950">
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 flex h-8 w-8 items-center justify-center rounded-full bg-white border border-border-soft transition-transform duration-300 ${
                        isOpen ? "rotate-45 bg-pine-900 text-white border-pine-900" : "text-pine-800"
                      }`}
                    >
                      <Plus size={16} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-ink-600 leading-relaxed pr-10">{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
