import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { IndianRupee, Home, ShieldCheck, Footprints } from "lucide-react";

const reasons = [
  {
    icon: IndianRupee,
    title: "Direct Booking, Real Savings",
    description:
      "No OTA commission baked into your rate. Book on WhatsApp or call, and pay our best direct price.",
  },
  {
    icon: Home,
    title: "A Villa, Not a Room",
    description:
      "Most Kodaikanal stays rent you a room in a shared property. Here, the entire 3BHK villa is exclusively yours.",
  },
  {
    icon: Footprints,
    title: "Walk to the Lake",
    description:
      "500 metres from Kodaikanal Lake means less time in traffic and more time actually on holiday.",
  },
  {
    icon: ShieldCheck,
    title: "Verified, Consistent Quality",
    description:
      "What you see in the photos is what you get — the same villa, the same standard, every stay.",
  },
];

export function WhyStay() {
  return (
    <section className="py-24 sm:py-32 bg-bg-page">
      <div className="container-luxe">
        <div className="max-w-2xl">
          <Reveal>
            <p className="kicker">Why Stay Here</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-balance mt-4 font-display text-3xl sm:text-4xl font-semibold text-pine-950">
              Why Families and Groups Choose Vedu&rsquo;s Hill Aura
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid sm:grid-cols-2 gap-5">
          {reasons.map((r) => (
            <RevealItem key={r.title}>
              <div className="flex gap-5 rounded-2xl border border-border-soft bg-bg-panel p-6 sm:p-7 h-full shadow-soft">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pine-900 text-gold-300">
                  <r.icon size={20} strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-pine-950">{r.title}</h3>
                  <p className="mt-1.5 text-sm text-ink-600 leading-relaxed">{r.description}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
