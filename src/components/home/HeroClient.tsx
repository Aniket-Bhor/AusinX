"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageSquare,
} from "lucide-react";
import CountUp from "@/components/ui/CountUp";
import { PAGE_CONTAINER_CLASS } from "@/components/ui/PageContainer";
import HeroWindowSlider from "./HeroWindowSlider";
import type { SiteImages } from "@/lib/content";
import {
  defaultHeroMetrics,
  defaultHomeContent,
  type HeroMetricsConfig,
  type HomeContentConfig,
} from "@/lib/site-images";

const metricColorMap = {
  red: "text-[#EF4444]",
  emerald: "text-brand-accent-bright",
  amber: "text-[#F59E0B]",
};

export default function HeroClient({
  siteSettings,
  siteImages,
  heroMetrics = defaultHeroMetrics,
  homeContent = defaultHomeContent,
}: {
  siteSettings?: { mainButtonLabel?: string };
  heroImage?: string;
  siteImages?: SiteImages;
  heroMetrics?: HeroMetricsConfig;
  homeContent?: HomeContentConfig;
}) {
  const ctaLabel =
    typeof siteSettings?.mainButtonLabel === "string"
      ? siteSettings.mainButtonLabel
      : "Talk to our team";
  const visibleMetrics = heroMetrics.enabled
    ? (heroMetrics.items || []).filter((item) => item.visible !== false && item.stat?.trim())
    : [];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-hero-from via-hero-via to-hero-to text-hero-text pt-[clamp(40px,calc(26.6px+2.0417vw),75.6px)] pb-[clamp(80px,calc(53.2px+4.0833vw),151.2px)]">
      {/* Glowing Background Radial Effects */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 h-[38rem] w-[38rem] rounded-full bg-brand-accent/20 blur-[130px] animate-orb"
        style={{ opacity: "var(--hero-fx)" }}
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-40 h-[35rem] w-[35rem] rounded-full bg-[#F59E0B]/15 blur-[140px] animate-orb-delayed"
        style={{ opacity: "var(--hero-fx)" }}
      />

      {/* Subtle grid pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px]"
        style={{ opacity: "calc(0.4 * var(--hero-fx))" }}
      />

      <div className={`${PAGE_CONTAINER_CLASS} relative`}>
        <div className="grid items-center gap-[clamp(32px,4vw,96px)] lg:grid-cols-2">

          {/* Left Column: Bold Copy & Direct 'Talk to our team' Action */}
          <div className="space-y-7 text-center lg:text-left">
            {/* Punchy Visual Heading */}
            {(homeContent.heroLine1.trim() ||
              homeContent.heroLine2.trim() ||
              homeContent.heroLine3.trim() ||
              homeContent.heroSubheading.trim()) && (
              <div className="space-y-4">
                {(homeContent.heroLine1.trim() ||
                  homeContent.heroLine2.trim() ||
                  homeContent.heroLine3.trim()) && (
                  <h1 className="motion-pop text-[clamp(36px,calc(28.5px+2.1875vw),81px)] font-extrabold tracking-tight leading-[1.08] font-heading">
                    {homeContent.heroLine1.trim() && (
                      <>
                        {homeContent.heroLine1}
                        {(homeContent.heroLine2.trim() || homeContent.heroLine3.trim()) && <br />}
                      </>
                    )}
                    {homeContent.heroLine2.trim() && (
                      <>
                        <span className="bg-gradient-to-r from-hero-grad-start via-hero-grad-mid to-hero-grad-end bg-clip-text text-transparent animate-gradient-text">
                          {homeContent.heroLine2}
                        </span>
                        {homeContent.heroLine3.trim() && " "}
                      </>
                    )}
                    {homeContent.heroLine3.trim() && homeContent.heroLine3}
                  </h1>
                )}

                {homeContent.heroSubheading.trim() && (
                  <p className="motion-pop motion-pop-delay-1 text-[clamp(16px,calc(8.55px+0.65625vw),24.3px)] text-hero-text-muted max-w-[70ch] mx-auto lg:mx-0 leading-relaxed font-normal">
                    {homeContent.heroSubheading}
                  </p>
                )}
              </div>
            )}

            {/* Action Buttons: 'Talk to our team' redirects to /contact */}
            <div className="motion-pop motion-pop-delay-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              {ctaLabel.trim() && (
                <Link
                  href="/contact"
                  className="btn-shine w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brand-accent to-brand-accent-hover hover:from-brand-accent-hover hover:to-brand-primary-muted px-7 py-4 text-base font-bold text-white glow-cta hover:glow-cta transition-all duration-300 hover:scale-105 active:scale-95 group"
                >
                  <MessageSquare className="h-5 w-5 text-brand-accent-light" />
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 text-brand-accent-light group-hover:translate-x-1 transition-transform" />
                </Link>
              )}

              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-hero-text/20 bg-[var(--hero-ghost-bg)] hover:bg-hero-text/10 px-6 py-4 text-base font-semibold text-hero-text backdrop-blur-sm transition-all duration-300 hover:border-hero-text/40 hover:-translate-y-0.5 group"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-4 w-4 text-hero-accent group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="motion-pop motion-pop-delay-3 flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-medium text-hero-text-muted">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-hero-accent" />
                <span>OEM-Trained Engineers</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#F59E0B]" />
                <span>Under 2-Hour Response</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Image Showcase with Sliding Window Animation */}
          <div className="motion-image relative w-full">
            <HeroWindowSlider siteImages={siteImages} />
          </div>

        </div>

        {/* Bottom High-Impact Metrics Ribbon (Optional & Editable in Admin) */}
        {visibleMetrics.length > 0 && (
          <div
            className={`mt-16 sm:mt-20 pt-8 border-t border-hero-text/10 grid gap-6 text-center ${visibleMetrics.length === 1
              ? "grid-cols-1 max-w-sm mx-auto"
              : visibleMetrics.length === 2
                ? "grid-cols-2 max-w-2xl mx-auto"
                : visibleMetrics.length === 3
                  ? "grid-cols-1 sm:grid-cols-3"
                  : "grid-cols-2 md:grid-cols-4"
              }`}
          >
            {visibleMetrics.map((metric) => (
              <div
                key={metric.id || metric.label}
                className="group p-4 rounded-2xl hover:bg-hero-text/5 transition-all duration-300 border border-transparent hover:border-hero-text/10"
              >
                <div
                  className={`text-3xl sm:text-4xl font-extrabold font-heading tracking-tight group-hover:scale-105 transition-transform ${metricColorMap[metric.color] || "text-brand-accent-bright"
                    }`}
                >
                  <CountUp value={metric.stat} />
                </div>
                <div className="text-sm font-semibold text-hero-text mt-1">
                  {metric.label}
                </div>
                <div className="text-xs text-hero-text-muted mt-0.5">
                  {metric.desc}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
