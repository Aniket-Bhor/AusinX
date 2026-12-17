"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import type { SiteImages } from "@/lib/site-images";

export interface SlideItem {
  number: string;
  src: string;
  alt: string;
  category: string;
  title: string;
}

export default function HeroWindowSlider({
  siteImages,
}: {
  siteImages?: Partial<SiteImages>;
}) {
  const resolveSlideSrc = (val: string | undefined, fallback: string) =>
    typeof val === "string" ? val.trim() : fallback;

  const firstSlideSrc =
    typeof siteImages?.heroSlide1 === "string"
      ? siteImages.heroSlide1.trim()
      : typeof siteImages?.heroImage === "string"
        ? siteImages.heroImage.trim()
        : "/review_image/01_mri_diagnostic_suite.webp";

  const slides: SlideItem[] = [
    {
      number: "01",
      src: firstSlideSrc,
      alt: "AusinX High-Field MRI Diagnostic Imaging Suite",
      category: "Diagnostic Imaging (MRI Suites)",
      title: "High-Field MRI Diagnostic Imaging Suite",
    },
    {
      number: "02",
      src: resolveSlideSrc(
        siteImages?.heroSlide2,
        "/review_image/02_oscilloscope_calibration_station_new.webp"
      ),
      alt: "Biomedical Calibration & Oscilloscope Testing",
      category: "AS/NZS 3551 Compliance & Safety",
      title: "Biomedical Calibration & Oscilloscope Testing",
    },
    {
      number: "03",
      src: resolveSlideSrc(
        siteImages?.heroSlide3,
        "/review_image/04_pcb_board_soldering_diagnostics.webp"
      ),
      alt: "Component-Level PCB Micro-Soldering & Diagnostics",
      category: "Industrial & Medical Electronics Repair",
      title: "Component-Level PCB Diagnostics & Micro-Soldering",
    },
    {
      number: "04",
      src: resolveSlideSrc(
        siteImages?.heroSlide4,
        "/review_image/06_cleanroom_precision_spares_new.webp"
      ),
      alt: "AusinX Medical Spares & Lifecycle Logistics",
      category: "OEM Parts Logistics & Storage",
      title: "AusinX Medical Spares & Lifecycle Logistics",
    },
  ].filter((slide) => slide.src.length > 0);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number>(Math.max(slides.length - 1, 0));
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
    setPrevIndex(Math.max(slides.length - 1, 0));
  }, [slides.length]);

  // Interval: Silky smooth progression every 1.9 seconds (only when 2+ slides)
  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (isPaused || slides.length <= 1) return;

    timerRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const current = prev < slides.length ? prev : 0;
        setPrevIndex(current);
        return (current + 1) % slides.length;
      });
    }, 1900);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPaused, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  const safeCurrentIndex = currentIndex < slides.length ? currentIndex : 0;
  const safePrevIndex = prevIndex < slides.length ? prevIndex : Math.max(slides.length - 1, 0);

  return (
    <div
      className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden rounded-[2.5rem] border border-white/20 bg-slate-950 shadow-[0_25px_60px_rgba(0,0,0,0.55)] group select-none"
      onMouseEnter={slides.length > 1 ? () => setIsPaused(true) : undefined}
      onMouseLeave={slides.length > 1 ? () => setIsPaused(false) : undefined}
      title={slides.length > 1 ? "Hover to pause slide animation" : undefined}
    >
      {/* Persistently Mounted Slides: Continuous Hardware-Accelerated Smooth Glide */}
      {slides.map((slide, idx) => {
        const isActive = idx === safeCurrentIndex;
        const isPrev = slides.length > 1 && idx === safePrevIndex;

        // Smooth cinematic glide from left with soft opacity blend
        let transformStyle = "-translate-x-12 scale-[0.98] opacity-0 pointer-events-none z-0";
        if (isActive) {
          transformStyle = "translate-x-0 scale-100 opacity-100 z-20";
        } else if (isPrev) {
          transformStyle = "translate-x-10 scale-[1.02] opacity-0 z-10";
        }

        return (
          <div
            key={slide.number + slide.src}
            className={`absolute inset-0 w-full h-full will-change-transform transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${transformStyle}`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              unoptimized
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover brightness-[0.93] contrast-[1.03]"
            />
          </div>
        );
      })}
    </div>
  );
}
