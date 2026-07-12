import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { callHref, siteConfig, whatsappHref, defaultWhatsappMessage } from "@/lib/site-config";

const exploreLinks = [
  { label: "The Villa", href: "#about" },
  { label: "Amenities", href: "#amenities" },
  { label: "Room Showcase", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
];

const guestLinks = [
  { label: "Nearby Attractions", href: "#nearby" },
  { label: "Guest Experience", href: "#experience" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Booking Process", href: "#booking-process" },
];

export function Footer() {
  return (
    <footer className="bg-canopy noise-overlay text-stone-100">
      <div className="container-luxe py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Image
            src="/images/vedus-hill-aura-logo.jpg"
            alt="Vedu's Hill Aura"
            width={220}
            height={207}
            className="h-16 w-auto object-contain shadow-soft"
          />
          <p className="mt-5 text-sm leading-relaxed text-stone-300">
            A premium 3BHK holiday villa in Kodaikanal, 500 metres from Kodaikanal Lake. Built
            for families, friends, and travellers who want privacy, comfort, and the hills done
            properly.
          </p>
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors"
            aria-label="Vedu's Hill Aura on Instagram"
          >
            <InstagramIcon size={18} />
          </a>
        </div>

        <div>
          <h3 className="kicker kicker-light">Explore</h3>
          <ul className="mt-4 space-y-3">
            {exploreLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-stone-300 hover:text-gold-300 transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="kicker kicker-light">For Guests</h3>
          <ul className="mt-4 space-y-3">
            {guestLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-stone-300 hover:text-gold-300 transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="kicker kicker-light">Contact &amp; Location</h3>
          <ul className="mt-4 space-y-3 text-sm text-stone-300">
            <li className="flex gap-2.5">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold-300" />
              <span>{siteConfig.address.full}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={17} className="mt-0.5 shrink-0 text-gold-300" />
              <a href={callHref} className="hover:text-gold-300 transition-colors">
                {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Mail size={17} className="mt-0.5 shrink-0 text-gold-300" />
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-gold-300 transition-colors">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
          <a
            href={whatsappHref(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-gold-gradient px-5 py-2.5 text-sm font-semibold text-pine-950"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-luxe py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
          <p>&copy; {new Date().getFullYear()} Vedu&rsquo;s Hill Aura, Kodaikanal. All rights reserved.</p>
          <p>
            Luxury Villa in Kodaikanal &middot; 3BHK Holiday Home &middot; Bear Shola Road
          </p>
        </div>
      </div>
    </footer>
  );
}
