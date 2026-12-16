import { cacheTag } from "next/cache";
import { getAdminDb } from "@/lib/firebase-admin";
import { getLocalContentSection } from "@/lib/local-content-storage";
import { PALETTES, type ThemePalette } from "@/lib/themes";
import { FONT_PRESETS, type FontPreset } from "@/lib/fonts";
import {
  defaultContactContent,
  defaultHeroMetrics,
  defaultHomeContent,
  defaultSiteImages,
  defaultAboutHeroStyle,
  mergeContactContent,
  mergeHomeContent,
  sanitizeAboutHeroStyle,
  type AboutHeroStyleConfig,
  type ContactContentConfig,
  type HeroMetricItem,
  type HeroMetricsConfig,
  type HomeContentConfig,
  type SiteImages,
} from "@/lib/site-images";

export type { AboutHeroStyleConfig, ContactContentConfig, HeroMetricItem, HeroMetricsConfig, HomeContentConfig, SiteImages };
export { defaultAboutHeroStyle, defaultContactContent, defaultHeroMetrics, defaultHomeContent, defaultSiteImages };

export interface SiteThemeConfig {
  themeId: string;
}

export interface SiteFontConfig {
  fontId: string;
}

export interface SubService {
  title: string;
  description: string;
}

export interface ServiceDetail {
  slug: string;
  navTitle: string;
  contactValue: string;
  title: string;
  shortSummary: string;
  fullDescription: string;
  keyHighlights: string[];
  subServices: SubService[];
  image: string;
  pageImage?: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
}

export interface WhyChoosePoint {
  title: string;
  description: string;
}

export interface LifecycleStep {
  step: string;
  title: string;
  description: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  taglineReviewNote: string;
  heroSupportingText: string;
  address: {
    street: string;
    city: string;
    state: string;
    postcode: string;
    country: string;
    formatted: string;
  };
  phones: {
    display: string;
    raw: string;
  }[];
  publicEmail: string;
  businessHours: string;
  abnPlaceholder: string;
  mainButtonLabel?: string;
}

export const siteSettings: SiteSettings = {
  companyName: "AusinX Solutions Pty Ltd",
  // Option 2 selected as per instructions, marked TODO(client-review)
  tagline: "Keeping Essential Clinical & Industrial Systems Running.",
  taglineReviewNote: "TODO(client-review): Tagline Option 2 currently active. Client to confirm preference between Option 1, Option 2, or Option 3.",
  heroSupportingText: "TODO(client-review): AusinX provides a full range of services for medical equipment, healthcare products and industrial products across the entire lifecycle.",
  address: {
    street: "470 St Kilda Rd",
    city: "Melbourne",
    state: "VIC",
    postcode: "3004",
    country: "Australia",
    formatted: "470 St Kilda Rd, Melbourne VIC 3004, Australia",
  },
  phones: [],
  publicEmail: "support@ausinx.com.au",
  businessHours: "09:00 AM – 5:00 PM (Monday – Friday)",
  abnPlaceholder: "TODO(client-review): ABN pending client submission",
  mainButtonLabel: "Talk to our team",
};

export const aboutCopy = {
  heroHeading: "Specialist Industrial & Biomedical Engineering Solutions",
  heroIntro:
    "Supporting organisations across the entire equipment lifecycle, from the first planning conversation through to commissioning, ongoing maintenance, and safe disposal.",
  trustBadge: "Trust & Engineering Accountability",
  trustHeading: "Why Businesses & Clinics Trust AusinX",
  trustIntro:
    "Downtime in biomedical and industrial environments has direct consequences for operations and patient care. We eliminate risk with proactive engineering.",
  heroStyle: defaultAboutHeroStyle,
  highlightCards: [
    {
      title: "National coverage",
      text: "Coast-to-coast clinical logistics & rapid engineer response",
    },
    {
      title: "Equipment lifecycle",
      text: "Turnkey support from site planning to certified disposal",
    },
    {
      title: "Safety and compliance",
      text: "AS/NZS 3551 standard verification & full audit documentation",
    },
  ],
  flipCards: [
    {
      title: "National coverage",
      text: "AusinX is a proudly Australian-owned and operated company providing a full range of services for medical equipment, healthcare products and industrial products. We support organisations across the entire equipment lifecycle, from the first planning conversation through to safe, compliant disposal.",
    },
    {
      title: "Equipment lifecycle",
      text: "Our team delivers complete, end-to-end solutions: planning, decommissioning, disposal, installation and commissioning. Whether you are fitting out a new clinical space, upgrading ageing technology or retiring equipment at end of life, we manage the detail so your teams can stay focused on patient care.",
    },
    {
      title: "Safety and compliance",
      text: "We are committed to reliable parts supply, dependable logistics and exceptional service for the healthcare sector. We understand that downtime in a clinical and industrial environment has real consequences, so we work to keep your equipment available, accurate and performing as it should.",
    },
  ],
  ourApproach: {
    enabled: true,
    label: "OUR APPROACH",
    heading: "Engineering Expertise. Dependable Solutions.",
    intro:
      "Combining technical knowledge, practical experience and a customer-focused approach to deliver reliable engineering solutions across healthcare and industrial sectors.",
    cards: [
      {
        title: "Specialised Technical Expertise",
        text: "Practical engineering knowledge across radiotherapy, medical imaging, diagnostic and industrial equipment, supporting diverse technical requirements.",
      },
      {
        title: "Customer-Focused Service",
        text: "Flexible service solutions tailored to operational requirements, with clear communication, technical assistance and effective fault resolution.",
      },
      {
        title: "Proactive Engineering Approach",
        text: "Preventive maintenance, equipment performance analysis and early fault identification to enhance reliability and reduce unexpected failures.",
      },
      {
        title: "Dependable Parts & Logistics",
        text: "Strategic sourcing of critical components, equipment and spare parts, supported by coordinated logistics to meet operational demands.",
      },
    ],
  },
  intro: [
    "AusinX provides a comprehensive, full-lifecycle range of engineering services for medical equipment, healthcare technology, and industrial products. We support organisations across the entire equipment lifecycle, from the first planning conversation through to safe, compliant disposal.",
    "Our team delivers complete, end-to-end solutions: planning, decommissioning, disposal, installation and commissioning. Whether you are fitting out a new clinical space, upgrading ageing technology or retiring equipment at end of life, we manage the detail so your teams can stay focused on patient care.",
    "We are committed to reliable parts supply, dependable logistics and exceptional service for the healthcare sector. We understand that downtime in a clinical and industrial environment has real consequences, so we work to keep your equipment available, accurate and performing as it should.",
  ],
  whyChooseUs: [
    {
      title: "Australian owned and operated",
      description: "Local accountability and a team that understands the Australian healthcare environment.",
    },
    {
      title: "One partner across the lifecycle",
      description: "From planning through to decommissioning and disposal.",
    },
    {
      title: "Reliability you can plan around",
      description: "With a focus on dependable parts supply and delivery.",
    },
    {
      title: "A service-first approach",
      description: "Built on clear communication and attention to detail.",
    },
  ] as WhyChoosePoint[],
};

export const lifecycleSteps: LifecycleStep[] = [
  {
    step: "01",
    title: "Planning & Sourcing",
    description: "Collaborative consultation and technical evaluation to align equipment specifications with clinical workflows and facility standards.",
  },
  {
    step: "02",
    title: "Installation & Commissioning",
    description: "Expert engineering installation delivered on schedule, compliant with strict Australian healthcare standards and ready for clinical use.",
  },
  {
    step: "03",
    title: "Service & Maintenance",
    description: "Scheduled preventive maintenance, proactive equipment analysis, and rapid emergency repairs to maximize clinical uptime.",
  },
  {
    step: "04",
    title: "Parts & Calibration",
    description: "Reliable component logistics paired with documented precision calibration for high diagnostic and therapeutic accuracy.",
  },
  {
    step: "05",
    title: "Decommissioning & Disposal",
    description: "Safe, environmentally responsible, and regulatory-compliant retirement and disposal of ageing or obsolete medical technology.",
  },
];

export const servicesData: ServiceDetail[] = [
  {
    slug: "service-maintenance",
    navTitle: "Service & Maintenance",
    contactValue: "Service & Maintenance",
    title: "Service & Maintenance Support",
    shortSummary: "Responsive, skilled support that keeps essential equipment running and minimises disruption to clinical operations. Reduce downtime to hospital and clinical departments.",
    fullDescription: "Responsive, skilled support that keeps essential equipment running and minimises disruption to clinical operations. Reduce downtime to hospital and clinical departments. Service and maintenance support: preventive maintenance, proactive analysis of equipment, remote support for quick response.",
    keyHighlights: [
      "Preventive maintenance scheduling",
      "Proactive analysis of equipment",
      "Remote support for rapid emergency triage",
      "Reduced clinical and departmental downtime",
    ],
    subServices: [
      {
        title: "Preventive Maintenance",
        description: "Scheduled servicing designed to maximise the performance, reliability and lifespan of your equipment.",
      },
      {
        title: "Service and Repairs",
        description: "Fast, responsive support that minimises downtime and keeps your systems running, so you can treat more patients.",
      },
    ],
    image: "/images/client/biomedical-service.jpeg",
    imageAlt: "Biomedical engineer servicing clinical equipment",
    metaTitle: "Biomedical Service & Maintenance Support | AusinX Solutions",
    metaDescription: "Responsive biomedical equipment service and preventive maintenance support for Australian hospitals, clinical departments, and diagnostic facilities.",
  },
  {
    slug: "installation-commissioning",
    navTitle: "Installation & Commissioning",
    contactValue: "Installation & Commissioning",
    title: "Installation & Commissioning",
    shortSummary: "Careful planning, installation and commissioning, delivered to a high standard and handed over ready for use. Specialised in medical imaging equipment and industrial systems.",
    fullDescription: "Careful planning, installation and commissioning, delivered to a high standard and handed over ready for use. Specialised in medical imaging equipment and industrial systems.",
    keyHighlights: [
      "Specialised in Medical Imaging equipment",
      "Diagnostic equipment expertise (CT/MRI)",
      "Strict compliance with Australian standards",
      "Full lifecycle support from planning to disposal",
    ],
    subServices: [
      {
        title: "Installation and Commissioning",
        description: "Expert engineers are assigned to complete every installation on schedule and in line with industry standards and compliance requirements.",
      },
      {
        title: "Planning, Decommissioning and Disposal",
        description: "Support at both ends of the lifecycle, from the first plan to safe, compliant retirement of equipment.",
      },
    ],
    image: "/images/client/imaging-suite.webp",
    imageAlt: "Medical imaging suite installation and commissioning",
    metaTitle: "Installation & Commissioning | Medical Imaging & Industrial Specialists | AusinX Solutions",
    metaDescription: "Precision installation, commissioning, planning, and compliant decommissioning for medical imaging and industrial systems across Australia.",
  },
  {
    slug: "parts-logistics",
    navTitle: "Parts & Logistics",
    contactValue: "Parts & Logistics",
    title: "Parts Supply & Logistics",
    shortSummary: "Reliable parts supply and well-coordinated logistics, so the right components and equipment arrive when and where they are needed.",
    fullDescription: "Reliable parts supply and well-coordinated logistics, so the right components and equipment arrive when and where they are needed.",
    keyHighlights: [
      "Dependable sourcing for critical biomedical components",
      "Coordinated logistics ensuring on-time delivery",
      "Minimised delays for planned servicing and urgent repairs",
      "Dedicated supply chain support for healthcare facilities",
    ],
    subServices: [
      {
        title: "Parts and Logistics",
        description: "Reliable sourcing and supply of equipment and parts delivered when and where your healthcare team needs them.",
      },
    ],
    image: "/images/client/parts-logistics.webp",
    imageAlt: "AusinX medical spare parts warehouse and logistics facility",
    metaTitle: "Medical Equipment Parts Supply & Logistics | AusinX Solutions",
    metaDescription: "Reliable biomedical parts sourcing and coordinated healthcare logistics to ensure critical components arrive on schedule when and where needed.",
  },
  {
    slug: "calibration",
    navTitle: "Calibration",
    contactValue: "Calibration",
    title: "Precision Calibration Support",
    shortSummary: "Precise, documented calibration support with accuracy, safety and confidence in your equipment's performance.",
    fullDescription: "Precise, documented calibration support with accuracy, safety and confidence in your equipment's performance.",
    keyHighlights: [
      "Documented precision verification protocols",
      "Confidence in diagnostic and clinical measurement accuracy",
      "Alignment with Australian healthcare safety guidelines",
      "Traceable quality records for compliance audits",
    ],
    subServices: [
      {
        title: "Calibration",
        description: "Precise, documented calibration that supports the accuracy and safety of your equipment.",
      },
    ],
    image: "/images/client/calibration-lab.webp",
    imageAlt: "Precision calibration test bench and electronic diagnostic instrumentation",
    metaTitle: "Biomedical Precision Calibration Services | AusinX Solutions",
    metaDescription: "Documented precision calibration support for medical and industrial electronics equipment, ensuring high clinical accuracy and safety compliance.",
  },
];

const RTDB_BASE =
  process.env.FIREBASE_DATABASE_URL ||
  "https://ausinx-default-rtdb.firebaseio.com";

async function readSectionFromActiveStore(section: string): Promise<unknown | null> {
  const db = getAdminDb();
  if (db) {
    try {
      const snapshot = await db.ref(`content/${section}`).once("value");
      const val = snapshot.val();
      if (val !== null && val !== undefined) return val;
    } catch {
      // Fallback to local storage if RTDB read fails
    }
    return getLocalContentSection(section);
  }

  const local = getLocalContentSection(section);
  if (local !== null && local !== undefined) {
    return local;
  }

  try {
    const res = await fetch(`${RTDB_BASE}/content/${section}.json`, {
      signal: AbortSignal.timeout(2500),
    });
    if (res.ok) {
      const data = await res.json();
      if (data !== null && data !== undefined) return data;
    }
  } catch {
    // Fallback to static default
  }
  return null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("site-settings");

  const saved = await readSectionFromActiveStore("siteSettings");
  if (saved && typeof saved === "object" && "companyName" in saved) {
    const s = saved as SiteSettings;
    return {
      ...s,
      phones: Array.isArray(s.phones) ? s.phones.filter((p) => p?.display?.trim()) : [],
      mainButtonLabel:
        typeof s.mainButtonLabel === "string"
          ? s.mainButtonLabel
          : siteSettings.mainButtonLabel,
    };
  }
  return siteSettings;
}

export async function getAboutCopy(): Promise<typeof aboutCopy> {
  "use cache";
  cacheTag("about-copy");

  const saved = await readSectionFromActiveStore("about");
  if (saved && typeof saved === "object" && "intro" in saved && "whyChooseUs" in saved) {
    const a = saved as typeof aboutCopy;
    return {
      ...a,
      heroHeading: typeof a.heroHeading === "string" ? a.heroHeading : aboutCopy.heroHeading,
      heroIntro:
        typeof a.heroIntro === "string"
          ? a.heroIntro
          : Array.isArray(a.intro) &&
              typeof a.intro[0] === "string" &&
              a.intro[0].trim() &&
              a.intro[0] !== aboutCopy.intro[0]
            ? a.intro[0]
            : aboutCopy.heroIntro,
      trustBadge: typeof a.trustBadge === "string" ? a.trustBadge : aboutCopy.trustBadge,
      trustHeading: typeof a.trustHeading === "string" ? a.trustHeading : aboutCopy.trustHeading,
      trustIntro: typeof a.trustIntro === "string" ? a.trustIntro : aboutCopy.trustIntro,
      heroStyle: sanitizeAboutHeroStyle(a.heroStyle),
      highlightCards: aboutCopy.highlightCards.map((def, idx) => ({
        title:
          typeof a.highlightCards?.[idx]?.title === "string"
            ? a.highlightCards[idx].title
            : def.title,
        text:
          typeof a.highlightCards?.[idx]?.text === "string"
            ? a.highlightCards[idx].text
            : def.text,
      })),
      flipCards: aboutCopy.flipCards.map((def, idx) => ({
        title: typeof a.flipCards?.[idx]?.title === "string" ? a.flipCards[idx].title : def.title,
        text: typeof a.flipCards?.[idx]?.text === "string" ? a.flipCards[idx].text : def.text,
      })),
      ourApproach: {
        enabled:
          typeof a.ourApproach?.enabled === "boolean"
            ? a.ourApproach.enabled
            : aboutCopy.ourApproach.enabled,
        label:
          typeof a.ourApproach?.label === "string"
            ? a.ourApproach.label
            : aboutCopy.ourApproach.label,
        heading:
          typeof a.ourApproach?.heading === "string"
            ? a.ourApproach.heading
            : aboutCopy.ourApproach.heading,
        intro:
          typeof a.ourApproach?.intro === "string"
            ? a.ourApproach.intro
            : aboutCopy.ourApproach.intro,
        cards: aboutCopy.ourApproach.cards.map((def, idx) => ({
          title:
            typeof a.ourApproach?.cards?.[idx]?.title === "string"
              ? a.ourApproach.cards[idx].title
              : def.title,
          text:
            typeof a.ourApproach?.cards?.[idx]?.text === "string"
              ? a.ourApproach.cards[idx].text
              : def.text,
        })),
      },
    };
  }
  return aboutCopy;
}

const clientServiceImages: Record<string, { image: string; imageAlt: string }> = {
  "service-maintenance": { image: "/images/client/service-maintenance-new.webp", imageAlt: "Biomedical engineering service workbench with diagnostic equipment" },
  "installation-commissioning": { image: "/images/client/imaging-suite.webp", imageAlt: "Medical imaging suite installation and commissioning" },
  "parts-logistics": { image: "/images/client/parts-no-faces.webp", imageAlt: "AusinX parts warehouse with organized shelving and components" },
  calibration: { image: "/images/client/calibration-new.webp", imageAlt: "Precision calibration laboratory with measurement instruments" },
};

function normalizeServiceImages(services: ServiceDetail[]): ServiceDetail[] {
  return services.map((service) => {
    const defaultImage = clientServiceImages[service.slug];
    const needsDefault =
      !service.image || service.image.startsWith("/images/placeholders/");

    return {
      ...service,
      ...(needsDefault && defaultImage ? defaultImage : {}),
      image: needsDefault
        ? defaultImage?.image || "/images/client/imaging-suite.webp"
        : service.image,
      pageImage: typeof service.pageImage === "string" ? service.pageImage : "",
      navTitle: service.navTitle ?? service.title ?? "Service",
      contactValue: service.contactValue ?? service.navTitle ?? service.title ?? "Service",
      imageAlt:
        service.imageAlt ??
        defaultImage?.imageAlt ??
        service.navTitle ??
        service.title ??
        "Service image",
      metaTitle: service.metaTitle ?? service.title ?? service.navTitle ?? "AusinX service",
      metaDescription: service.metaDescription ?? service.shortSummary ?? "Engineering service from AusinX Solutions.",
      keyHighlights: Array.isArray(service.keyHighlights)
        ? service.keyHighlights
        : [],
      subServices: Array.isArray(service.subServices) ? service.subServices : [],
    };
  });
}

export async function getServices(): Promise<ServiceDetail[]> {
  "use cache";
  cacheTag("services");

  const saved = await readSectionFromActiveStore("services");
  if (Array.isArray(saved) && saved.length > 0) {
    return normalizeServiceImages(saved as ServiceDetail[]);
  }
  if (saved && typeof saved === "object" && !Array.isArray(saved)) {
    const vals = Object.values(saved) as ServiceDetail[];
    if (vals.length > 0) return normalizeServiceImages(vals);
  }
  return normalizeServiceImages(servicesData);
}

export async function getServiceBySlug(slug: string): Promise<ServiceDetail | undefined> {
  "use cache";
  cacheTag("services");
  const services = await getServices();
  return services.find((s) => s.slug === slug);
}

export async function getLifecycleSteps(): Promise<LifecycleStep[]> {
  "use cache";
  cacheTag("lifecycle-steps");

  const saved = await readSectionFromActiveStore("lifecycle");
  if (Array.isArray(saved) && saved.length > 0) {
    return saved as LifecycleStep[];
  }
  if (saved && typeof saved === "object" && !Array.isArray(saved)) {
    const vals = Object.values(saved) as LifecycleStep[];
    if (vals.length > 0) return vals;
  }
  return lifecycleSteps;
}

export async function getSiteImages(): Promise<SiteImages> {
  "use cache";
  cacheTag("site-images");

  const saved = await readSectionFromActiveStore("siteImages");
  if (saved && typeof saved === "object") {
    const data = saved as Partial<SiteImages>;
    const merged: SiteImages = { ...defaultSiteImages };
    (Object.keys(defaultSiteImages) as (keyof SiteImages)[]).forEach((key) => {
      const val = data[key];
      if (typeof val === "string") {
        merged[key] = val.trim();
      }
    });
    return merged;
  }
  return defaultSiteImages;
}

export async function getHeroMetrics(): Promise<HeroMetricsConfig> {
  "use cache";
  cacheTag("hero-metrics");

  const saved = (await readSectionFromActiveStore("heroMetrics")) as HeroMetricsConfig | null;
  if (saved && typeof saved === "object" && Array.isArray(saved.items)) {
    return {
      enabled: typeof saved.enabled === "boolean" ? saved.enabled : true,
      items: saved.items,
    };
  }
  return defaultHeroMetrics;
}

export async function getTheme(): Promise<ThemePalette> {
  "use cache";
  cacheTag("site-theme");

  const saved = (await readSectionFromActiveStore("theme")) as { themeId?: string } | null;
  if (saved && typeof saved === "object" && typeof saved.themeId === "string" && PALETTES[saved.themeId]) {
    return PALETTES[saved.themeId];
  }
  return PALETTES.default;
}

export async function getFont(): Promise<FontPreset> {
  "use cache";
  cacheTag("site-font");

  const saved = (await readSectionFromActiveStore("font")) as { fontId?: string } | null;
  if (saved && typeof saved === "object" && typeof saved.fontId === "string" && FONT_PRESETS[saved.fontId]) {
    return FONT_PRESETS[saved.fontId];
  }
  return FONT_PRESETS.default;
}

export async function getHomeContent(): Promise<HomeContentConfig> {
  "use cache";
  cacheTag("home-content");

  const saved = await readSectionFromActiveStore("homeContent");
  if (saved && typeof saved === "object") {
    return mergeHomeContent(saved);
  }
  return defaultHomeContent;
}

export async function getContactContent(): Promise<ContactContentConfig> {
  "use cache";
  cacheTag("contact-content");

  const saved = await readSectionFromActiveStore("contactContent");
  if (saved && typeof saved === "object") {
    return mergeContactContent(saved);
  }
  return defaultContactContent;
}


