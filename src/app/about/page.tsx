import React from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { getAboutCopy, getSiteImages } from "@/lib/content";
import { FONT_PRESETS } from "@/lib/fonts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import { PAGE_CONTAINER_CLASS } from "@/components/ui/PageContainer";
import AboutValueCards from "@/components/about/AboutValueCards";
import AboutPillarBadges from "@/components/about/AboutPillarBadges";
import { Cpu, Headset, Activity, PackageCheck } from "lucide-react";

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
  const headingStyle = aboutData.heroStyle?.heading;
  const introStyle = aboutData.heroStyle?.intro;

  const headingInlineStyle: React.CSSProperties = {
    ...(headingStyle && headingStyle.size !== 100
      ? ({ "--about-h-scale": headingStyle.size / 100 } as React.CSSProperties)
      : {}),
    ...(headingStyle && headingStyle.font !== "default" && FONT_PRESETS[headingStyle.font]
      ? { fontFamily: `${FONT_PRESETS[headingStyle.font].headingVariable}, system-ui, sans-serif` }
      : {}),
    ...(headingStyle && headingStyle.weight !== "default"
      ? { fontWeight: Number(headingStyle.weight) }
      : {}),
    ...(headingStyle && headingStyle.color ? { color: headingStyle.color } : {}),
  };

  const introInlineStyle: React.CSSProperties = {
    ...(introStyle && introStyle.size !== 100
      ? ({ "--about-p-scale": introStyle.size / 100 } as React.CSSProperties)
      : {}),
    ...(introStyle && introStyle.font !== "default" && FONT_PRESETS[introStyle.font]
      ? { fontFamily: `${FONT_PRESETS[introStyle.font].bodyVariable}, system-ui, sans-serif` }
      : {}),
    ...(introStyle && introStyle.weight !== "default"
      ? { fontWeight: Number(introStyle.weight) }
      : {}),
    ...(introStyle && introStyle.color ? { color: introStyle.color } : {}),
  };

  return (
    <div className="bg-white">
      <section className="relative overflow-hidden border-b border-slate-200 bg-surface-subtle py-[clamp(56px,calc(38px+2.9167vw),108px)]">
        <div className="pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full bg-brand-accent-light blur-3xl" />
        <div className={`${PAGE_CONTAINER_CLASS} relative grid items-center gap-[clamp(32px,4vw,96px)] lg:grid-cols-2`}>
          {/* Hero Header */}
          {(heroHeading.trim() || heroIntro.trim()) && (
            <div className="w-full">
              {heroHeading.trim() && (
                <h1
                  style={headingInlineStyle}
                  className="text-[calc(clamp(24px,calc(18.05px+1.3854vw),51.3px)*var(--about-h-scale,1))] font-extrabold text-brand-primary tracking-tight leading-[1.15] font-heading"
                >
                  {heroHeading}
                </h1>
              )}
              {heroIntro.trim() && (
                <p
                  style={introInlineStyle}
                  className={`${heroHeading.trim() ? "mt-5 " : ""}max-w-[70ch] text-[calc(clamp(16px,calc(8.55px+0.65625vw),24.3px)*var(--about-p-scale,1))] text-slate-600 leading-relaxed`}
                >
                  {heroIntro}
                </p>
              )}
            </div>
          )}
          <div className="relative w-full">
            <div className="relative aspect-[1.25/1] max-h-[85vh] w-full overflow-hidden rounded-[2rem] border border-white shadow-[0_24px_75px_rgba(11,41,66,.14)]">
              <Image src={siteImages.aboutImage} alt="Biomedical and industrial engineering workshop" fill unoptimized className="object-cover transition-transform duration-700 hover:scale-[1.03] motion-image-enter" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      </section>
      <div className={`${PAGE_CONTAINER_CLASS} py-12 sm:py-16`}>
        {/* Animated Theme-Matched Pillar Badges */}
        <AboutPillarBadges cards={aboutData.highlightCards} />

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

      {/* Our Approach */}
      {(() => {
        const approach = aboutData.ourApproach;
        const approachIcons = [Cpu, Headset, Activity, PackageCheck];
        const visibleCards = (approach?.cards ?? [])
          .map((card, idx) => ({ ...card, idx }))
          .filter((card) => card.title.trim() !== "" || card.text.trim() !== "");

        if (!approach || approach.enabled === false || visibleCards.length === 0) {
          return null;
        }

        return (
          <section className="py-12 sm:py-16 bg-white">
            <div className={PAGE_CONTAINER_CLASS}>
              <div className="rounded-3xl bg-brand-accent-light border border-slate-200/80 p-6 sm:p-10 lg:p-12">
                {approach.label.trim() !== "" && (
                  <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-brand-accent mb-3">
                    {approach.label}
                  </p>
                )}
                {approach.heading.trim() !== "" && (
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-primary mb-4">
                    {approach.heading}
                  </h2>
                )}
                {approach.intro.trim() !== "" && (
                  <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[70ch] mb-8 sm:mb-10">
                    {approach.intro}
                  </p>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {visibleCards.map((card) => {
                    const IconComponent = approachIcons[card.idx] ?? Cpu;
                    return (
                      <div
                        key={card.idx}
                        className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-7 flex flex-col items-start"
                      >
                        <div className="w-11 h-11 rounded-xl bg-brand-primary text-brand-accent-on-dark flex items-center justify-center mb-5 shrink-0">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        {card.title.trim() !== "" && (
                          <h3 className="text-lg font-extrabold text-brand-primary mb-2">
                            {card.title}
                          </h3>
                        )}
                        {card.text.trim() !== "" && (
                          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                            {card.text}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        );
      })()}

      {/* Why Businesses & Clinics Trust AusinX */}
      <WhyChooseUs />
    </div>
  );
}

