import { ShieldCheck, BadgeIndianRupee, MapPin, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const badges = [
  { icon: ShieldCheck, label: "Verified Direct-Booking Property" },
  { icon: BadgeIndianRupee, label: "Best Price Guarantee, No OTA Markup" },
  { icon: MapPin, label: "500m Walk to Kodaikanal Lake" },
  { icon: MessageCircle, label: "Instant Reply on WhatsApp" },
];

export function TrustBar() {
  return (
    <section className="border-b border-border-soft bg-bg-panel">
      <div className="container-luxe">
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 py-6 sm:py-7">
            {badges.map((b) => (
              <div key={b.label} className="flex items-center gap-2.5 text-ink-700">
                <b.icon size={18} className="text-pine-700 shrink-0" />
                <span className="text-xs sm:text-sm font-medium">{b.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
