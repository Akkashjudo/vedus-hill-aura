import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { About } from "@/components/sections/About";
import { Highlights } from "@/components/sections/Highlights";
import { Amenities } from "@/components/sections/Amenities";
import { RoomShowcase } from "@/components/sections/RoomShowcase";
import { Nearby } from "@/components/sections/Nearby";
import { WhyStay } from "@/components/sections/WhyStay";
import { Gallery } from "@/components/sections/Gallery";
import { GuestExperience } from "@/components/sections/GuestExperience";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { BookingProcess } from "@/components/sections/BookingProcess";
import { FAQ } from "@/components/sections/FAQ";
import { Contact } from "@/components/sections/Contact";
import { MapEmbed } from "@/components/sections/MapEmbed";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Highlights />
      <Amenities />
      <RoomShowcase />
      <Nearby />
      <WhyStay />
      <Gallery />
      <GuestExperience />
      <Testimonials />
      <Pricing />
      <BookingProcess />
      <FAQ />
      <Contact />
      <MapEmbed />
    </>
  );
}
