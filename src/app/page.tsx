import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { SelectedWork } from "@/components/sections/selected-work";
import { Capabilities } from "@/components/sections/capabilities";
import { Experience } from "@/components/sections/experience";
import { Credentials } from "@/components/sections/credentials";
import { Testimonials } from "@/components/sections/testimonials";
import { ContactCTA } from "@/components/sections/contact-cta";

/**
 * Homepage.
 *
 * The order is an argument, not a menu:
 *   who I am → what I made → what I can do → where I did it →
 *   what I'm trained in → who vouches → what I want next.
 *
 * Reorder freely, but keep Selected Work above the fold-and-a-half. It's the
 * only section that survives a 30-second visit.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <SelectedWork />
      <Capabilities />
      <Experience />
      <Credentials />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
