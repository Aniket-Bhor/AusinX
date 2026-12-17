"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import type { SiteImages } from "@/lib/site-images";

export interface WhyChooseSlideItem {
  id: string;
  src: string;
  alt: string;
  badge: string;
  title: string;
  desc: string;
}

export default function WhyChooseUsSlider({
  siteImages,
}: {
  siteImages?: Partial<SiteImages>;
}) {
  const resolveSlideSrc = (val: string | undefined, fallback: string) =>
    typeof val === "string" ? val.trim() : fallback;

  const slides: WhyChooseSlideItem[] = [
    {
      id: "01",
      src: resolveSlideSrc(
        siteImages?.whyChooseUsImage,
        "/images/client/precision-calibration.jpeg"
      ),
      alt: "Senior AusinX biomedical service engineer conducting clinical equipment inspection",
      badge: "01 / Precision Calibration",
      title: "Direct Senior Engineer Accountability",
      desc: "No offshore call centres. Immediate direct access to specialist field engineers.",
    },
    {
      id: "02",
      src: resolveSlideSrc(
        siteImages?.whyChooseUsSlide2,
        "/images/client/why-choose-1.webp"
      ),
      alt: "Biomedical engineer calibrating clinical diagnostic equipment with precision oscilloscope",
      badge: "02 / Electrical Safety QA",
      title: "AS/NZS 3551 Compliance & Safety",
      desc: "NATA-traceable calibration and electrical safety verification for hospital compliance audits.",
    },
    {
      id: "03",
      src: resolveSlideSrc(
        siteImages?.whyChooseUsSlide3,
        "/images/client/why-choose-2.webp"
      ),
      alt: "Biomedical engineer inspecting medical electronic hardware and circuit assemblies",
      badge: "03 / Micro-Diagnostics",
      title: "Component-Level PCB Repair",
      desc: "Specialized electronic inspection and board-level repair to avoid costly module replacements.",
    },
    {
      id: "04",
      src: resolveSlideSrc(
        siteImages?.whyChooseUsSlide4,
        "/images/client/why-choose-3.webp"
      ),
      alt: "Specialist engineer testing medical telemetry sensors on calibration test bench",
      badge: "04 / Proactive Telemetry",
      title: "Zero Compromise Uptime",
      desc: "Real-time telemetry and waveform testing to eliminate clinical machinery failures.",
    },
  ].filter((slide) => slide.src.length > 0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(Math.max(slides.length - 1, 0));
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
    setPrevIndex(Math.max(slides.length - 1, 0));
  }, [slides.length]);

  // Continuous slider on hover only when there are 2+ slides
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (!isHovered || slides.length <= 1) {
      return;
    }

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const current = prev < slides.length ? prev : 0;
        setPrevIndex(current);
        return (current + 1) % slides.length;
      });
    }, 1800);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isHovered, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const safeCurrentIndex = currentIndex < slides.length ? currentIndex : 0;
  const safePrevIndex = prevIndex < slides.length ? prevIndex : Math.max(slides.length - 1, 0);

  return (
    <div
      className={`relative h-72 sm:h-80 lg:h-[350px] w-full rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xl group select-none transition-all duration-500 hover:shadow-2xl hover:border-brand-accent/50 ${
        slides.length > 1 ? "cursor-pointer" : "cursor-default"
      }`}
      onMouseEnter={slides.length > 1 ? () => setIsHovered(true) : undefined}
      onMouseLeave={slides.length > 1 ? () => setIsHovered(false) : undefined}
    >
      {/* Sliding Images Stack */}
      {slides.map((slide, idx) => {
        const isActive = idx === safeCurrentIndex;
        const isPrev = slides.length > 1 && idx === safePrevIndex;

        let transformStyle = "-translate-x-10 scale-[0.98] opacity-0 pointer-events-none z-0";
        if (isActive) {
          transformStyle = "translate-x-0 scale-100 opacity-100 z-10";
        } else if (isPrev) {
          transformStyle = "translate-x-10 scale-[1.03] opacity-0 z-0";
        }

        return (
          <div
            key={slide.id + slide.src}
            className={`absolute inset-0 w-full h-full will-change-transform transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${transformStyle}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              unoptimized
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        );
      })}

      {/* Slide Progress Dots (only when 2+ slides) */}
      {slides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 backdrop-blur-sm">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === safeCurrentIndex
                  ? "w-8 bg-brand-accent"
                  : "w-2 bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
