import React from "react";
import {
  ShieldCheck,
  RefreshCw,
  Clock,
  MessageSquareCheck,
  Sparkles,
} from "lucide-react";
import { getAboutCopy, getSiteImages } from "@/lib/content";
import Reveal from "@/components/ui/Reveal";
import { PAGE_CONTAINER_CLASS } from "@/components/ui/PageContainer";
import WhyChooseUsSlider from "./WhyChooseUsSlider";

const icons = [ShieldCheck, RefreshCw, Clock, MessageSquareCheck];

export default async function WhyChooseUs() {
  const [aboutCopy, siteImages] = await Promise.all([
    getAboutCopy(),
    getSiteImages(),
  ]);
  const trustBadge = aboutCopy.trustBadge ?? "";
  const trustHeading = aboutCopy.trustHeading ?? "";
  const trustIntro = aboutCopy.trustIntro ?? "";
  const visibleCards = (aboutCopy.whyChooseUs || [])
    .map((point, index) => ({ point, Icon: icons[index] || ShieldCheck }))
    .filter(({ point }) => point.title?.trim() || point.description?.trim());

  return (
    <section className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className={PAGE_CONTAINER_CLASS}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Heading, Value Proposition & Expanded Interactive Slider */}
          <div className="lg:col-span-6 space-y-6 lg:space-y-7">
            {trustBadge.trim() && (
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent-light border border-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{trustBadge}</span>
              </div>
            )}

            {trustHeading.trim() && (
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight leading-[1.12] font-heading">
                {trustHeading}
              </h2>
            )}

            {trustIntro.trim() && (
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                {trustIntro}
              </p>
            )}

            {/* Expanded Visual Feature Card with Continuous Hover Slider */}
            <WhyChooseUsSlider siteImages={siteImages} />
          </div>

          {/* Right Column: Interactive Cards */}
          {visibleCards.length > 0 && (
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
              {visibleCards.map(({ point, Icon }, index) => (
                <Reveal key={`${index}-${point.title}`} delay={index * 80} direction="scale">
                  <div
                    className="group relative h-full p-5 sm:p-6 rounded-3xl bg-slate-50/80 border border-slate-200/90 hover:border-brand-accent/40 hover:bg-white hover:glow-sm hover:-translate-y-1.5 hover:scale-[1.02] transition-all duration-300 space-y-3 flex flex-col justify-between"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="w-12 h-12 shrink-0 rounded-2xl bg-brand-primary text-brand-accent-on-dark group-hover:bg-brand-accent group-hover:text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 flex items-center justify-center font-bold shadow-md">
                        <Icon className="w-6 h-6" />
                      </div>
                      {point.title?.trim() && (
                        <h3 className="text-base sm:text-lg font-bold text-brand-primary font-heading group-hover:text-brand-accent transition-colors leading-snug pt-0.5">
                          {point.title}
                        </h3>
                      )}
                    </div>

                    {point.description?.trim() && (
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                        {point.description}
                      </p>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
