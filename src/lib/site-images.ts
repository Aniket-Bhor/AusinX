import { z } from "zod";
import { FONT_PRESETS } from "@/lib/fonts";

export interface SiteImages {
  headerLogo: string;
  tabIcon?: string;
  heroImage: string;
  heroSlide1?: string;
  heroSlide2?: string;
  heroSlide3?: string;
  heroSlide4?: string;
  aboutNationalCoverage?: string;
  aboutEquipmentLifecycle?: string;
  aboutSafetyCompliance?: string;
  bentoCt: string;
  bentoCArm: string;
  bentoMonitor: string;
  bentoUltrasound: string;
  whyChooseUsImage: string;
  whyChooseUsSlide2?: string;
  whyChooseUsSlide3?: string;
  whyChooseUsSlide4?: string;
  aboutImage: string;
  contactImage: string;
  servicesPageImage?: string;
}

export const defaultSiteImages: SiteImages = {
  headerLogo: "/images/client/ausinx-logo-new.png",
  tabIcon: "",
  heroImage: "/review_image/01_mri_diagnostic_suite.webp",
  heroSlide1: "/review_image/01_mri_diagnostic_suite.webp",
  heroSlide2: "/review_image/02_oscilloscope_calibration_station_new.webp",
  heroSlide3: "/review_image/04_pcb_board_soldering_diagnostics.webp",
  heroSlide4: "/review_image/06_cleanroom_precision_spares_new.webp",
  aboutNationalCoverage: "/extra/1about_us.png",
  aboutEquipmentLifecycle: "/extra/2about_us.png",
  aboutSafetyCompliance: "/extra/3about_us.png",
  bentoCt: "/images/client/ct-suite.jpeg",
  bentoCArm: "/images/client/c-arm.jpeg",
  bentoMonitor: "/images/client/patient-monitor.jpeg",
  bentoUltrasound: "/images/client/ultrasound-care.jpeg",
  whyChooseUsImage: "/images/client/precision-calibration.jpeg",
  whyChooseUsSlide2: "/images/client/why-choose-1.webp",
  whyChooseUsSlide3: "/images/client/why-choose-2.webp",
  whyChooseUsSlide4: "/images/client/why-choose-3.webp",
  aboutImage: "/images/client/engineering-workshop.webp",
  contactImage: "/images/client/contact-support.webp",
  servicesPageImage: "",
};

export interface HeroMetricItem {
  id: string;
  stat: string;
  label: string;
  desc: string;
  color: "red" | "emerald" | "amber";
  visible: boolean;
}

export interface HeroMetricsConfig {
  enabled: boolean;
  items: HeroMetricItem[];
}

export const defaultHeroMetrics: HeroMetricsConfig = {
  enabled: true,
  items: [
    {
      id: "callout",
      stat: "24/7",
      label: "On-Call Engineering Support",
      desc: "Melbourne & National",
      color: "red",
      visible: true,
    },
    {
      id: "uptime",
      stat: "99.8%",
      label: "Clinical Equipment Uptime",
      desc: "Proactive Preventive Care",
      color: "emerald",
      visible: true,
    },
    {
      id: "experience",
      stat: "15+ Yrs",
      label: "Specialist Engineering",
      desc: "CT, Imaging & Biomedical",
      color: "amber",
      visible: true,
    },
    {
      id: "ownership",
      stat: "100%",
      label: "Australian Owned",
      desc: "Local Leadership & Spares",
      color: "emerald",
      visible: true,
    },
  ],
};

export const homeContentSchema = z.object({
  heroLine1: z.string().optional(),
  heroLine2: z.string().optional(),
  heroLine3: z.string().optional(),
  heroSubheading: z.string().optional(),
  capabilitiesHeading: z.string().optional(),
  capabilitiesSubtext: z.string().optional(),
  capabilityCards: z
    .array(
      z.object({
        badge: z.string().optional(),
        title: z.string().optional(),
      })
    )
    .optional(),
  capabilityCardsLink: z.string().optional(),
  lifecycleHeading: z.string().optional(),
  lifecycleSubtext: z.string().optional(),
});

export interface HomeContentConfig {
  heroLine1: string;
  heroLine2: string;
  heroLine3: string;
  heroSubheading: string;
  capabilitiesHeading: string;
  capabilitiesSubtext: string;
  capabilityCards: Array<{ badge: string; title: string }>;
  capabilityCardsLink: string;
  lifecycleHeading: string;
  lifecycleSubtext: string;
}

export const defaultHomeContent: HomeContentConfig = {
  heroLine1: "High-Performance",
  heroLine2: "Biomedical & Industrial",
  heroLine3: "Engineering",
  heroSubheading:
    "Keeping diagnostic imaging, medical equipment, and critical healthcare systems operating with zero compromise.",
  capabilitiesHeading: "Built for High-Consequence Healthcare",
  capabilitiesSubtext:
    "Specialist engineering capabilities across Australia's most demanding diagnostic, medical, and industrial environments.",
  capabilityCards: [
    {
      badge: "Diagnostic Imaging",
      title: "Computed Tomography (CT) Systems",
    },
    {
      badge: "Surgical & Fluoroscopy",
      title: "C-Arm & Mobile X-Ray",
    },
    {
      badge: "Telemetry & ICU",
      title: "Patient Monitors & Ventilators",
    },
    {
      badge: "Point of Care",
      title: "Ultrasound and Sonography",
    },
  ],
  capabilityCardsLink: "/services/service-maintenance",
  lifecycleHeading: "One Single Partner Through Every Phase",
  lifecycleSubtext:
    "From initial equipment planning to certified retirement, AusinX delivers end-to-end technical continuity.",
};

export function mergeHomeContent(raw: unknown): HomeContentConfig {
  const obj = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  return {
    heroLine1: typeof obj.heroLine1 === "string" ? obj.heroLine1 : defaultHomeContent.heroLine1,
    heroLine2: typeof obj.heroLine2 === "string" ? obj.heroLine2 : defaultHomeContent.heroLine2,
    heroLine3: typeof obj.heroLine3 === "string" ? obj.heroLine3 : defaultHomeContent.heroLine3,
    heroSubheading: typeof obj.heroSubheading === "string" ? obj.heroSubheading : defaultHomeContent.heroSubheading,
    capabilitiesHeading:
      typeof obj.capabilitiesHeading === "string"
        ? obj.capabilitiesHeading
        : defaultHomeContent.capabilitiesHeading,
    capabilitiesSubtext:
      typeof obj.capabilitiesSubtext === "string"
        ? obj.capabilitiesSubtext
        : defaultHomeContent.capabilitiesSubtext,
    capabilityCards: defaultHomeContent.capabilityCards.map((def, idx) => {
      const savedCard = Array.isArray(obj.capabilityCards)
        ? (obj.capabilityCards[idx] as Record<string, unknown> | undefined)
        : undefined;
      return {
        badge: typeof savedCard?.badge === "string" ? savedCard.badge : def.badge,
        title: typeof savedCard?.title === "string" ? savedCard.title : def.title,
      };
    }),
    capabilityCardsLink: (() => {
      if (typeof obj.capabilityCardsLink !== "string") {
        return defaultHomeContent.capabilityCardsLink;
      }
      const trimmed = obj.capabilityCardsLink.trim();
      if (trimmed === "") return "";
      if (trimmed.startsWith("/") || trimmed.startsWith("https://")) {
        return trimmed;
      }
      return defaultHomeContent.capabilityCardsLink;
    })(),
    lifecycleHeading:
      typeof obj.lifecycleHeading === "string" ? obj.lifecycleHeading : defaultHomeContent.lifecycleHeading,
    lifecycleSubtext:
      typeof obj.lifecycleSubtext === "string" ? obj.lifecycleSubtext : defaultHomeContent.lifecycleSubtext,
  };
}

export const contactContentSchema = z.object({
  topBadge: z.string().optional(),
  heading: z.string().optional(),
  intro: z.string().optional(),
  cardHeading: z.string().optional(),
  addressLabel: z.string().optional(),
  emailLabel: z.string().optional(),
  phoneLabel: z.string().optional(),
  hoursLabel: z.string().optional(),
  formHeading: z.string().optional(),
  nameLabel: z.string().optional(),
  namePlaceholder: z.string().optional(),
  organisationLabel: z.string().optional(),
  organisationPlaceholder: z.string().optional(),
  emailLabelForm: z.string().optional(),
  emailPlaceholder: z.string().optional(),
  phoneLabelForm: z.string().optional(),
  phonePlaceholder: z.string().optional(),
  serviceLabel: z.string().optional(),
  messageLabel: z.string().optional(),
  messagePlaceholder: z.string().optional(),
  submitButtonText: z.string().optional(),
  successTitle: z.string().optional(),
  successMessage: z.string().optional(),
  errorMessage: z.string().optional(),
});

export interface ContactContentConfig {
  topBadge: string;
  heading: string;
  intro: string;
  cardHeading: string;
  addressLabel: string;
  emailLabel: string;
  phoneLabel: string;
  hoursLabel: string;
  formHeading: string;
  nameLabel: string;
  namePlaceholder: string;
  organisationLabel: string;
  organisationPlaceholder: string;
  emailLabelForm: string;
  emailPlaceholder: string;
  phoneLabelForm: string;
  phonePlaceholder: string;
  serviceLabel: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitButtonText: string;
  successTitle: string;
  successMessage: string;
  errorMessage: string;
}

export const defaultContactContent: ContactContentConfig = {
  topBadge: "Contact & Support",
  heading: "Get in Touch with Our Engineering Team",
  intro:
    "Enquire about equipment servicing, installation, calibration, or urgent parts supply across Australia.",
  cardHeading: "Company Contact Information",
  addressLabel: "Office Address",
  emailLabel: "Email Enquiries",
  phoneLabel: "Direct Phone Lines",
  hoursLabel: "Operating Hours",
  formHeading: "Healthcare & Industrial Service Enquiry",
  nameLabel: "Full Name",
  namePlaceholder: "e.g. Dr. Jane Smith",
  organisationLabel: "Organisation / Hospital",
  organisationPlaceholder: "e.g. Melbourne Health Clinic",
  emailLabelForm: "Official Email Address",
  emailPlaceholder: "name@hospital.com.au",
  phoneLabelForm: "Contact Phone Number",
  phonePlaceholder: "04XX XXX XXX",
  serviceLabel: "Service of Interest",
  messageLabel: "Message / Equipment Details",
  messagePlaceholder:
    "Describe your equipment model, facility department, and support requirements...",
  submitButtonText: "Submit Service Enquiry",
  successTitle: "Enquiry Received Successfully",
  successMessage:
    "Thank you for contacting AusinX Solutions. An engineer will review your request and respond promptly during standard business hours.",
  errorMessage:
    "Network connection error. Please try again or email us for immediate assistance.",
};

export function mergeContactContent(raw: unknown): ContactContentConfig {
  const obj = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const strOrDefault = (k: keyof ContactContentConfig) =>
    typeof obj[k] === "string" ? (obj[k] as string) : defaultContactContent[k];
  const nonEmptyOrDefault = (k: keyof ContactContentConfig) =>
    typeof obj[k] === "string" && (obj[k] as string).trim()
      ? (obj[k] as string)
      : defaultContactContent[k];

  return {
    topBadge: strOrDefault("topBadge"),
    heading: strOrDefault("heading"),
    intro: strOrDefault("intro"),
    cardHeading: strOrDefault("cardHeading"),
    addressLabel: strOrDefault("addressLabel"),
    emailLabel: strOrDefault("emailLabel"),
    phoneLabel: strOrDefault("phoneLabel"),
    hoursLabel: strOrDefault("hoursLabel"),
    formHeading: nonEmptyOrDefault("formHeading"),
    nameLabel: nonEmptyOrDefault("nameLabel"),
    namePlaceholder: nonEmptyOrDefault("namePlaceholder"),
    organisationLabel: nonEmptyOrDefault("organisationLabel"),
    organisationPlaceholder: nonEmptyOrDefault("organisationPlaceholder"),
    emailLabelForm: nonEmptyOrDefault("emailLabelForm"),
    emailPlaceholder: nonEmptyOrDefault("emailPlaceholder"),
    phoneLabelForm: nonEmptyOrDefault("phoneLabelForm"),
    phonePlaceholder: nonEmptyOrDefault("phonePlaceholder"),
    serviceLabel: nonEmptyOrDefault("serviceLabel"),
    messageLabel: nonEmptyOrDefault("messageLabel"),
    messagePlaceholder: nonEmptyOrDefault("messagePlaceholder"),
    submitButtonText: nonEmptyOrDefault("submitButtonText"),
    successTitle: nonEmptyOrDefault("successTitle"),
    successMessage: nonEmptyOrDefault("successMessage"),
    errorMessage: nonEmptyOrDefault("errorMessage"),
  };
}

export const ABOUT_TEXT_SIZE_OPTIONS = [70, 80, 90, 100, 110, 120, 130] as const;
export const ABOUT_TEXT_WEIGHT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "300", label: "Light" },
  { value: "400", label: "Regular" },
  { value: "500", label: "Medium" },
  { value: "600", label: "Semibold" },
  { value: "700", label: "Bold" },
  { value: "800", label: "Extra bold" },
] as const;

export interface AboutTextStyle {
  font: string;
  size: number;
  weight: string;
  color: string;
}

export interface AboutHeroStyleConfig {
  heading: AboutTextStyle;
  intro: AboutTextStyle;
}

export const defaultAboutTextStyle: AboutTextStyle = {
  font: "default",
  size: 100,
  weight: "default",
  color: "",
};

export const defaultAboutHeroStyle: AboutHeroStyleConfig = {
  heading: { ...defaultAboutTextStyle },
  intro: { ...defaultAboutTextStyle },
};

const VALID_WEIGHTS = new Set(ABOUT_TEXT_WEIGHT_OPTIONS.map((w) => w.value));
const VALID_SIZES = new Set<number>(ABOUT_TEXT_SIZE_OPTIONS);
const HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function sanitizeAboutTextStyle(raw: unknown): AboutTextStyle {
  const obj = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const font =
    typeof obj.font === "string" && (obj.font === "default" || Boolean(FONT_PRESETS[obj.font]))
      ? obj.font
      : "default";
  const numSize = typeof obj.size === "number" ? obj.size : Number(obj.size);
  const size = VALID_SIZES.has(numSize) ? numSize : 100;
  const weight =
    typeof obj.weight === "string" && VALID_WEIGHTS.has(obj.weight as typeof ABOUT_TEXT_WEIGHT_OPTIONS[number]["value"])
      ? obj.weight
      : "default";
  const color =
    typeof obj.color === "string" && HEX_COLOR_RE.test(obj.color.trim())
      ? obj.color.trim()
      : "";
  return { font, size, weight, color };
}

export function sanitizeAboutHeroStyle(raw: unknown): AboutHeroStyleConfig {
  const obj = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  return {
    heading: sanitizeAboutTextStyle(obj.heading),
    intro: sanitizeAboutTextStyle(obj.intro),
  };
}

