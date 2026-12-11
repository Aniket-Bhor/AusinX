import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { getAboutCopy, getSiteImages } from "@/lib/content";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AboutValueCards from "@/components/about/AboutValueCards";
import AboutPillarBadges from "@/components/about/AboutPillarBadges";

export const metadata: Metadata = {
  title: "About Us | Industrial & Biomedical Engineering Solutions",
  description:
    "Learn about AusinX Solutions Pty Ltd, providing specialist lifecycle engineering solutions, maintenance, and calibration for medical equipment and industrial electronics.",
  openGraph: {
    title: "About Us | AusinX Solutions Pty Ltd",
    description:
      "Specialist engineering partner supporting organisations across the entire equipment lifecycle.",
    url: "https://www.ausinx.com.au/about",
  },
};

export default async function AboutPage() {
  const [siteImages, aboutData] = await Promise.all([
    getSiteImages(),
    getAboutCopy(),
  ]);
  const heroHeading = aboutData.heroHeading ?? "";
  const heroIntro = aboutData.heroIntro ?? "";
  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-slate-200 bg-surface-subtle py-14 sm:py-20">
        <div className="pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full bg-brand-accent-light blur-3xl" />
        <div className="relative mx-auto grid md:max-w-[1200px] items-center gap-8 lg:grid-cols-[9fr_11fr] lg:gap-12 px-4 sm:px-6">
          {/* Hero Header */}
          {(heroHeading.trim() || heroIntro.trim()) && (
            <div className="w-full">
              {heroHeading.trim() && (
                <h1 className="text-[24px] sm:text-[29px] lg:text-[38px] font-extrabold text-brand-primary tracking-tight leading-[1.15] font-heading">
                  {heroHeading}
                </h1>
              )}
              {heroIntro.trim() && (
                <p className={`${heroHeading.trim() ? "mt-5 " : ""}text-lg text-slate-600 leading-relaxed`}>
                  {heroIntro}
                </p>
              )}
            </div>
          )}
          <div className="relative w-full">
            <div className="relative aspect-[1.25/1] w-full overflow-hidden rounded-[2rem] border border-white shadow-[0_24px_75px_rgba(11,41,66,.14)]">
              <Image src={siteImages.aboutImage} alt="Biomedical and industrial engineering workshop" fill unoptimized className="object-cover transition-transform duration-700 hover:scale-[1.03] motion-image-enter" sizes="(max-width: 1024px) 100vw, 55vw" />
            </div>
          </div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Animated Theme-Matched Pillar Badges */}
        <AboutPillarBadges />

        {/* Dedicated Company Mission & Values with Interactive Flip Animation */}
        <AboutValueCards
          images={{
            nationalCoverage: siteImages.aboutNationalCoverage || "/extra/1about_us.png",
            equipmentLifecycle: siteImages.aboutEquipmentLifecycle || "/extra/2about_us.png",
            safetyCompliance: siteImages.aboutSafetyCompliance || "/extra/3about_us.png",
          }}
          cards={aboutData.flipCards}
        />
      </div>

      {/* Why Businesses & Clinics Trust AusinX */}
      <WhyChooseUs />
    </div>
  );
}

