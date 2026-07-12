import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { bookingProcess } from "@/lib/content";

export function BookingProcess() {
  return (
    <section id="booking-process" className="py-24 sm:py-32 bg-stone-50">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <Reveal>
            <p className="kicker">Booking Process</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
              Booking Directly Takes Four Simple Steps
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {bookingProcess.map((step, i) => (
            <RevealItem key={step.step}>
              <div className="relative rounded-2xl bg-bg-panel border border-border-soft p-6 h-full">
                <span className="font-display text-4xl font-semibold text-gold-300/80" style={{ WebkitTextStroke: "1px #b3873c", color: "transparent" }}>
                  {step.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-pine-950">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{step.description}</p>
                {i < bookingProcess.length - 1 && (
                  <span className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-border-strong" />
                )}
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
