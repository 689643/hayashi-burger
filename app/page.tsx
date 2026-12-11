import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import {
  ContactCta,
  CraftSection,
  GallerySection,
  NewsSection,
  PhilosophySection,
  QualitySection,
  ShopSection,
  SignatureSection,
} from "@/components/sections/HomeSections";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | ${site.nameJa} — ${site.tagline}` },
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <PhilosophySection />
      <SignatureSection />
      <QualitySection />
      <CraftSection />
      <GallerySection />
      <NewsSection />
      <ShopSection />
      <ContactCta />
    </>
  );
}
