"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { PAGE_CONTAINER_CLASS } from "@/components/ui/PageContainer";
import {
  defaultHomeContent,
  defaultSiteImages,
  type HomeContentConfig,
  type SiteImages,
} from "@/lib/site-images";

const getModalities = (siteImages: SiteImages, homeContent: HomeContentConfig) => {
  const cards = homeContent.capabilityCards ?? defaultHomeContent.capabilityCards;
  const resolveCard = (idx: number, defBadge: string, defTitle: string) => ({
    category: typeof cards[idx]?.badge === "string" ? cards[idx].badge : defBadge,
    title: typeof cards[idx]?.title === "string" ? cards[idx].title : defTitle,
  });

  return [
    {
      ...resolveCard(0, "Diagnostic Imaging", "Computed Tomography (CT) Systems"),
      slug: "service-maintenance",
      description:
        "Full-scope preventive maintenance, mechanical gantry overhauls, detector calibration, and imaging precision verification.",
      image: siteImages.bentoCt,
      imageAlt: "Modern CT Diagnostic Suite maintained by AusinX",
      pills: [
        { label: "OEM Calibrated", type: "neutral" },
        { label: "Emergency Breakdown", type: "accent" },
        { label: "Precision Imaging QA", type: "neutral" },
      ],
    },
    {
      ...resolveCard(1, "Surgical & Fluoroscopy", "C-Arm & Mobile X-Ray"),
      slug: "installation-commissioning",
      description:
        "High-uptime operating theatre readiness, image intensifier calibration, and mechanical articulation testing.",
      image: siteImages.bentoCArm,
      imageAlt: "Mobile C-Arm surgical imaging system",
      pills: [
        { label: "Theatre Ready QA", type: "neutral" },
        { label: "Dose Calibration", type: "accent" },
        { label: "Interventional Suites", type: "neutral" },
      ],
    },
    {
      ...resolveCard(2, "Telemetry & ICU", "Patient Monitors & Ventilators"),
      slug: "calibration",
      description:
        "Multiparameter telemetry systems, ICU ventilators, vital sign monitors, and clinical alert accuracy testing.",
      image: siteImages.bentoMonitor,
      imageAlt: "Patient monitoring and diagnostic telemetry",
      pills: [
        { label: "AS/NZS 3551 Safety", type: "neutral" },
        { label: "Sensor Calibration", type: "accent" },
        { label: "Critical Care Uptime", type: "neutral" },
      ],
    },
    {
      ...resolveCard(3, "Point of Care", "Ultrasound and Sonography"),
      slug: "parts-logistics",
      description:
        "Transducer acoustic lens inspection, probe phantom validation, and diagnostic console electronic servicing.",
      image: siteImages.bentoUltrasound,
      imageAlt: "Clinical ultrasound care and transducer testing",
      pills: [
        { label: "Acoustic Testing", type: "neutral" },
        { label: "Phantom QA Validation", type: "accent" },
        { label: "Multi-Probe Support", type: "neutral" },
      ],
    },
  ];
};

export default function InteractiveBento({
  siteImages = defaultSiteImages,
  homeContent = defaultHomeContent,
}: {
  siteImages?: SiteImages;
  homeContent?: HomeContentConfig;
}) {
  const modalities = getModalities(siteImages, homeContent);
  const rawLink =
    typeof homeContent.capabilityCardsLink === "string"
      ? homeContent.capabilityCardsLink.trim()
      : defaultHomeContent.capabilityCardsLink;
  const cardHref =
    rawLink === ""
      ? ""
      : rawLink.startsWith("/") || rawLink.startsWith("https://")
        ? rawLink
        : defaultHomeContent.capabilityCardsLink;
  const cardClassName =
    "group relative h-full overflow-hidden rounded-3xl bg-white border border-slate-200/80 shadow-[0_10px_30px_rgba(15,41,57,0.05)] hover:glow-md hover:border-brand-accent/40 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02] flex flex-col justify-between block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2";
  return (
    <section className="py-20 sm:py-24 bg-surface-subtle">
      <div className={PAGE_CONTAINER_CLASS}>

        {/* Section Header */}
        <div className="max-w-3xl space-y-3 mb-14 text-center mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-accent-light border border-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Multi-Modality Engineering Excellence</span>
          </div>
          {homeContent.capabilitiesHeading.trim() && (
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-primary tracking-tight font-heading">
              {homeContent.capabilitiesHeading}
            </h2>
          )}
          {homeContent.capabilitiesSubtext.trim() && (
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              {homeContent.capabilitiesSubtext}
            </p>
          )}
        </div>

        {/* Equalized 2x2 Grid (2 per row on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {modalities.map((item, index) => {
            const cardInner = (
              <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  unoptimized
                  loading="lazy"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {item.title.trim() !== "" && (
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/90 via-brand-primary/30 to-transparent" />
                )}

                {/* Category Badge */}
                {item.category.trim() !== "" && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-brand-primary text-xs font-bold uppercase tracking-wider shadow-sm transition-transform duration-300 group-hover:scale-105 inline-block">
                      {item.category}
                    </span>
                  </div>
                )}

                {/* Bottom Overlay Title */}
                {item.title.trim() !== "" && (
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <h3 className="text-xl sm:text-2xl font-bold font-heading">
                      {item.title}
                    </h3>
                  </div>
                )}
              </div>
            );

            return (
              <Reveal key={item.slug} delay={index * 80} direction="scale">
                {cardHref ? (
                  <Link
                    href={cardHref}
                    aria-label={item.title.trim() || item.imageAlt}
                    className={cardClassName}
                  >
                    {cardInner}
                  </Link>
                ) : (
                  <div className={cardClassName}>{cardInner}</div>
                )}
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
