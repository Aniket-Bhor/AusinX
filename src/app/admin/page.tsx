"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Inbox,
  Wrench,
  Layers,
  LogOut,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Clock,
  Mail,
  Phone,
  Building,
  Trash2,
  Save,
  Loader2,
  RefreshCw,
  Plus,
  UploadCloud,
  X,
  ImageIcon,
  RotateCcw,
  Eye,
  EyeOff,
  ChevronDown,
  Sparkles,
  Palette,
  Type,
  FileText,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import { PALETTES, type ThemePalette } from "@/lib/themes";
import { FONT_PRESETS, type FontPreset } from "@/lib/fonts";
import {
  ABOUT_TEXT_SIZE_OPTIONS,
  ABOUT_TEXT_WEIGHT_OPTIONS,
  defaultAboutHeroStyle,
  defaultAboutTextStyle,
  defaultContactContent,
  defaultHeroMetrics,
  defaultHomeContent,
  defaultSiteImages,
  mergeContactContent,
  mergeHomeContent,
  sanitizeAboutHeroStyle,
  type AboutTextStyle,
  type ContactContentConfig,
  type HeroMetricsConfig,
  type HomeContentConfig,
  type SiteImages,
} from "@/lib/site-images";

const PRESET_IMAGE_OPTIONS = [
  { label: "Choose from existing library...", value: "" },
  { label: "Home Hero Slide 1: MRI Diagnostic Suite", value: "/review_image/01_mri_diagnostic_suite.webp" },
  { label: "Home Hero Slide 2: Oscilloscope Calibration Station", value: "/review_image/02_oscilloscope_calibration_station_new.webp" },
  { label: "Home Hero Slide 3: PCB Diagnostics & Micro-Soldering", value: "/review_image/04_pcb_board_soldering_diagnostics.webp" },
  { label: "Home Hero Slide 4: Cleanroom & Spares Logistics", value: "/review_image/06_cleanroom_precision_spares_new.webp" },
  { label: "About Us 01: National Coverage", value: "/extra/1about_us.png" },
  { label: "About Us 02: Equipment Lifecycle", value: "/extra/2about_us.png" },
  { label: "About Us 03: Safety and Compliance", value: "/extra/3about_us.png" },
  { label: "CT Diagnostic Systems", value: "/images/client/ct-suite.jpeg" },
  { label: "C-Arm Mobile X-Ray", value: "/images/client/c-arm.jpeg" },
  { label: "Patient Monitors & Ventilators", value: "/images/client/patient-monitor.jpeg" },
  { label: "Ultrasound Transducers", value: "/images/client/ultrasound-care.jpeg" },
  { label: "Biomedical Service Workbench", value: "/images/client/service-maintenance-new.webp" },
  { label: "Engineering Workshop", value: "/images/client/engineering-workshop.webp" },
  { label: "Parts Logistics Warehouse", value: "/images/client/parts-logistics.webp" },
  { label: "Precision Calibration Lab", value: "/images/client/calibration-lab.webp" },
  { label: "Diagnostic Imaging Suite", value: "/images/client/imaging-suite.webp" },
  { label: "Precision Calibration Bench", value: "/images/client/precision-calibration.jpeg" },
  { label: "Contact Support Desk", value: "/images/client/contact-support.webp" },
  { label: "Why Choose Us 1: Precision Calibration", value: "/images/client/precision-calibration.jpeg" },
  { label: "Why Choose Us 2: Calibration Workbench", value: "/images/client/why-choose-1.webp" },
  { label: "Why Choose Us 3: PCB Hardware Inspection", value: "/images/client/why-choose-2.webp" },
  { label: "Why Choose Us 4: Telemetry & Sensors", value: "/images/client/why-choose-3.webp" },
];

interface AdminUser {
  email: string;
  name: string;
  role: string;
}

interface Enquiry {
  id: string;
  fullName: string;
  organisation: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
  createdAt: string;
  status: "new" | "in_review" | "contacted" | "archived";
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "enquiries" | "home" | "about" | "contact" | "services" | "images" | "theme" | "settings"
  >("enquiries");
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Warn before leaving page with unsaved changes
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [hasUnsavedChanges]);

  const switchTab = (tab: "enquiries" | "home" | "about" | "contact" | "services" | "images" | "theme" | "settings") => {
    if (hasUnsavedChanges && activeTab !== tab) {
      const confirmLeave = window.confirm("You have unsaved changes. Are you sure you want to switch tabs without saving?");
      if (!confirmLeave) return;
      setHasUnsavedChanges(false);
    }
    setActiveTab(tab);
  };

  // Notifications / feedback
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [enquiryFilter, setEnquiryFilter] = useState<
    "all" | Enquiry["status"]
  >("all");

  // Site Settings state
  const [settingsData, setSettingsData] = useState<any>(null);
  const [savingSettings, setSavingSettings] = useState(false);

  // Services state
  const [servicesData, setServicesData] = useState<any[]>([]);
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  const [savingServices, setSavingServices] = useState(false);
  const [uploadingServiceImage, setUploadingServiceImage] = useState(false);
  const [showAdvancedService, setShowAdvancedService] = useState(false);

  // Home / About / Lifecycle / Hero Stats state
  const [aboutData, setAboutData] = useState<any>(null);
  const [lifecycleData, setLifecycleData] = useState<any[]>([]);
  const [heroMetricsData, setHeroMetricsData] =
    useState<HeroMetricsConfig>(defaultHeroMetrics);
  const [homeContentData, setHomeContentData] =
    useState<HomeContentConfig>(defaultHomeContent);
  const [contactContentData, setContactContentData] =
    useState<ContactContentConfig>(defaultContactContent);
  const [savingHome, setSavingHome] = useState(false);
  const [savingContact, setSavingContact] = useState(false);

  // Website Images state
  const [siteImagesData, setSiteImagesData] = useState<SiteImages>(defaultSiteImages);
  const [savingImages, setSavingImages] = useState(false);
  const [uploadingImageSlot, setUploadingImageSlot] = useState<string | null>(null);

  // Theme Switcher state
  const [selectedThemeId, setSelectedThemeId] = useState<string>("default");
  const [activeThemeId, setActiveThemeId] = useState<string>("default");
  const [savingTheme, setSavingTheme] = useState(false);

  // Font Switcher state
  const [selectedFontId, setSelectedFontId] = useState<string>("default");
  const [activeFontId, setActiveFontId] = useState<string>("default");
  const [savingFont, setSavingFont] = useState(false);

  const showFeedback = (type: "success" | "error", message: string) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 4000);
  };

  // Load Enquiries
  const loadEnquiries = async () => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch("/api/admin/enquiries");
      const data = await res.json();
      if (res.ok && data.enquiries) {
        setEnquiries(data.enquiries);
      } else if (!res.ok) {
        showFeedback("error", data.error || "Failed to load enquiries from database.");
      }
    } catch (e) {
      console.error(e);
      showFeedback("error", "Network error loading enquiries.");
    } finally {
      setLoadingEnquiries(false);
    }
  };

  // Load Content from RTDB
  const loadContent = async () => {
    try {
      const [resSettings, resServices, resAbout, resLifecycle, resImages, resMetrics, resHomeContent, resContactContent, resTheme, resFont] =
        await Promise.all([
          fetch("/api/admin/content?section=siteSettings"),
          fetch("/api/admin/content?section=services"),
          fetch("/api/admin/content?section=about"),
          fetch("/api/admin/content?section=lifecycle"),
          fetch("/api/admin/content?section=siteImages"),
          fetch("/api/admin/content?section=heroMetrics"),
          fetch("/api/admin/content?section=homeContent"),
          fetch("/api/admin/content?section=contactContent"),
          fetch("/api/admin/content?section=theme"),
          fetch("/api/admin/content?section=font"),
        ]);

      const sData = await resSettings.json();
      const srvData = await resServices.json();
      const aData = await resAbout.json();
      const lData = await resLifecycle.json();
      const iData = await resImages.json();
      const mData = await resMetrics.json();
      const hcData = await resHomeContent.json();
      const ccData = await resContactContent.json();
      const tData = await resTheme.json();
      const fData = await resFont.json();

      if (sData.data) setSettingsData(sData.data);
      if (srvData.data) {
        const list = Array.isArray(srvData.data)
          ? srvData.data
          : Object.values(srvData.data);
        setServicesData(list);
      }
      if (aData.data) {
        const defaultFlipCards = [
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
        ];
        const defaultHighlightCards = [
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
        ];
        const defaultOurApproach = {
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
        };
        setAboutData({
          ...aData.data,
          heroHeading:
            typeof aData.data.heroHeading === "string"
              ? aData.data.heroHeading
              : "Specialist Industrial & Biomedical Engineering Solutions",
          heroIntro:
            typeof aData.data.heroIntro === "string"
              ? aData.data.heroIntro
              : Array.isArray(aData.data.intro) &&
                  typeof aData.data.intro[0] === "string" &&
                  aData.data.intro[0].trim() &&
                  !aData.data.intro[0].startsWith("AusinX provides a comprehensive, full-lifecycle range")
                ? aData.data.intro[0]
                : "Supporting organisations across the entire equipment lifecycle, from the first planning conversation through to commissioning, ongoing maintenance, and safe disposal.",
          trustBadge:
            typeof aData.data.trustBadge === "string"
              ? aData.data.trustBadge
              : "Trust & Engineering Accountability",
          trustHeading:
            typeof aData.data.trustHeading === "string"
              ? aData.data.trustHeading
              : "Why Businesses & Clinics Trust AusinX",
          trustIntro:
            typeof aData.data.trustIntro === "string"
              ? aData.data.trustIntro
              : "Downtime in biomedical and industrial environments has direct consequences for operations and patient care. We eliminate risk with proactive engineering.",
          heroStyle: sanitizeAboutHeroStyle(aData.data.heroStyle),
          highlightCards: defaultHighlightCards.map((def, idx) => ({
            title:
              typeof aData.data.highlightCards?.[idx]?.title === "string"
                ? aData.data.highlightCards[idx].title
                : def.title,
            text:
              typeof aData.data.highlightCards?.[idx]?.text === "string"
                ? aData.data.highlightCards[idx].text
                : def.text,
          })),
          flipCards: defaultFlipCards.map((def, idx) => ({
            title:
              typeof aData.data.flipCards?.[idx]?.title === "string"
                ? aData.data.flipCards[idx].title
                : def.title,
            text:
              typeof aData.data.flipCards?.[idx]?.text === "string"
                ? aData.data.flipCards[idx].text
                : def.text,
          })),
          ourApproach: {
            enabled:
              typeof aData.data.ourApproach?.enabled === "boolean"
                ? aData.data.ourApproach.enabled
                : defaultOurApproach.enabled,
            label:
              typeof aData.data.ourApproach?.label === "string"
                ? aData.data.ourApproach.label
                : defaultOurApproach.label,
            heading:
              typeof aData.data.ourApproach?.heading === "string"
                ? aData.data.ourApproach.heading
                : defaultOurApproach.heading,
            intro:
              typeof aData.data.ourApproach?.intro === "string"
                ? aData.data.ourApproach.intro
                : defaultOurApproach.intro,
            cards: defaultOurApproach.cards.map((def, idx) => ({
              title:
                typeof aData.data.ourApproach?.cards?.[idx]?.title === "string"
                  ? aData.data.ourApproach.cards[idx].title
                  : def.title,
              text:
                typeof aData.data.ourApproach?.cards?.[idx]?.text === "string"
                  ? aData.data.ourApproach.cards[idx].text
                  : def.text,
            })),
          },
        });
      }
      if (lData.data) {
        const lList = Array.isArray(lData.data)
          ? lData.data
          : Object.values(lData.data);
        setLifecycleData(lList);
      }
      if (iData.data && typeof iData.data === "object") {
        setSiteImagesData({ ...defaultSiteImages, ...iData.data });
      }
      if (mData.data && typeof mData.data === "object" && Array.isArray(mData.data.items)) {
        setHeroMetricsData({
          enabled: typeof mData.data.enabled === "boolean" ? mData.data.enabled : true,
          items: mData.data.items,
        });
      }
      if (hcData.data && typeof hcData.data === "object") {
        setHomeContentData(mergeHomeContent(hcData.data));
      }
      if (ccData.data && typeof ccData.data === "object") {
        setContactContentData(mergeContactContent(ccData.data));
      }
      if (tData.data && typeof tData.data === "object" && typeof tData.data.themeId === "string") {
        setSelectedThemeId(tData.data.themeId);
        setActiveThemeId(tData.data.themeId);
      }
      if (fData.data && typeof fData.data === "object" && typeof fData.data.fontId === "string") {
        setSelectedFontId(fData.data.fontId);
        setActiveFontId(fData.data.fontId);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Check Auth Session
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/session");
        const data = await res.json();
        if (!res.ok || !data.authenticated) {
          router.push("/admin/login");
        } else {
          setUser(data.user);
          loadEnquiries();
          loadContent();
        }
      } catch {
        router.push("/admin/login");
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  // Handle Logout
  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
  };

  // Update Enquiry Status
  const handleStatusChange = async (
    id: string,
    status: Enquiry["status"]
  ) => {
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((e) => (e.id === id ? { ...e, status } : e))
        );
        showFeedback("success", "Enquiry status updated.");
      }
    } catch {
      showFeedback("error", "Failed to update enquiry status.");
    }
  };

  // Delete Enquiry
  const handleDeleteEnquiry = async (id: string) => {
    if (!confirm("Are you sure you want to delete this enquiry?")) return;
    try {
      const res = await fetch(`/api/admin/enquiries?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setEnquiries((prev) => prev.filter((e) => e.id !== id));
        showFeedback("success", "Enquiry removed.");
      }
    } catch {
      showFeedback("error", "Failed to delete enquiry.");
    }
  };

  // Save Settings & Logo
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const [resSettings, resImages] = await Promise.all([
        fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            section: "siteSettings",
            data: settingsData,
          }),
        }),
        fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            section: "siteImages",
            data: siteImagesData,
          }),
        }),
      ]);

      if (resSettings.ok && resImages.ok) {
        setHasUnsavedChanges(false);
        showFeedback("success", "Business info and logo saved successfully. The website has been updated.");
      } else {
        showFeedback("error", "Failed to save business info. Please try again.");
      }
    } catch {
      showFeedback("error", "Network error saving site settings.");
    } finally {
      setSavingSettings(false);
    }
  };

  // Save Theme Palette
  const handleSaveTheme = async (themeIdToApply?: string) => {
    const targetThemeId = themeIdToApply || selectedThemeId;
    setSavingTheme(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "theme",
          data: { themeId: targetThemeId },
        }),
      });

      if (res.ok) {
        setSelectedThemeId(targetThemeId);
        setActiveThemeId(targetThemeId);
        setHasUnsavedChanges(false);
        showFeedback("success", `Color theme "${PALETTES[targetThemeId]?.name || targetThemeId}" is now active on your website.`);
      } else {
        const result = await res.json().catch(() => null);
        showFeedback("error", result?.error || "Failed to save theme palette.");
      }
    } catch {
      showFeedback("error", "Network error saving theme palette.");
    } finally {
      setSavingTheme(false);
    }
  };

  // Save Font Preset
  const handleSaveFont = async (fontIdToApply?: string) => {
    const targetFontId = fontIdToApply || selectedFontId;
    setSavingFont(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "font",
          data: { fontId: targetFontId },
        }),
      });

      if (res.ok) {
        setSelectedFontId(targetFontId);
        setActiveFontId(targetFontId);
        setHasUnsavedChanges(false);
        showFeedback("success", `Font style "${FONT_PRESETS[targetFontId]?.name || targetFontId}" is now active on your website.`);
      } else {
        const result = await res.json().catch(() => null);
        showFeedback("error", result?.error || "Failed to save font style.");
      }
    } catch {
      showFeedback("error", "Network error saving font style.");
    } finally {
      setSavingFont(false);
    }
  };

  // Save Services
  const handleSaveServices = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingServices(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          section: "services",
          data: servicesData,
        }),
      });
      if (res.ok) {
        setHasUnsavedChanges(false);
        showFeedback("success", "Services updated successfully. They are live on your website.");
      } else {
        const result = await res.json().catch(() => null);
        showFeedback("error", result?.error || "Failed to save services.");
      }
    } catch {
      showFeedback("error", "Network error saving services.");
    } finally {
      setSavingServices(false);
    }
  };

  const handleAddService = () => {
    let suffix = servicesData.length + 1;
    let slug = `new-service-${suffix}`;
    while (servicesData.some((service) => service.slug === slug)) {
      suffix += 1;
      slug = `new-service-${suffix}`;
    }

    const service = {
      slug,
      navTitle: "New Service",
      contactValue: "New Service",
      title: "New Service",
      shortSummary: "",
      fullDescription: "",
      keyHighlights: [],
      subServices: [],
      image: "/images/client/imaging-suite.webp",
      imageAlt: "New service image",
      metaTitle: "New Service | AusinX Solutions",
      metaDescription: "",
    };

    setServicesData((current) => [...current, service]);
    setSelectedServiceIndex(servicesData.length);
    showFeedback("success", "New service added. Complete its details and save to publish it.");
  };

  const compressImageIfNeeded = async (file: File): Promise<File> => {
    const VERCEL_SAFE_BYTES = 3.5 * 1024 * 1024;
    if (file.type === "image/svg+xml" || file.size <= VERCEL_SAFE_BYTES) {
      return file;
    }

    return new Promise((resolve) => {
      const img = document.createElement("img");
      const objectUrl = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(objectUrl);
        const maxDim = 1600;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const scale = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * scale);
          height = Math.round(height * scale);
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(file);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob || blob.size >= file.size) {
              resolve(file);
              return;
            }
            const baseName = file.name.replace(/\.[^.]+$/, "") || "upload";
            resolve(new File([blob], `${baseName}.webp`, { type: "image/webp" }));
          },
          "image/webp",
          0.85
        );
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(file);
      };
      img.src = objectUrl;
    });
  };

  const uploadAdminImage = async (
    file: File,
    field: { name: "slug" | "slot"; value: string }
  ): Promise<{ imageUrl?: string; error?: string }> => {
    const preparedFile = await compressImageIfNeeded(file);
    const formData = new FormData();
    formData.append("file", preparedFile);
    formData.append(field.name, field.value);

    const response = await fetch("/api/admin/service-image", {
      method: "POST",
      body: formData,
    });

    const rawText = await response.text();
    let parsed: { imageUrl?: string; error?: string } = {};
    try {
      parsed = rawText ? JSON.parse(rawText) : {};
    } catch {
      if (response.status === 413) {
        return { error: "Image is too large for the server (max 4.5 MB). Please use a smaller file." };
      }
      return { error: `Upload failed (HTTP ${response.status}).` };
    }

    if (!response.ok || !parsed.imageUrl) {
      return { error: parsed.error || `Image upload failed (HTTP ${response.status}).` };
    }
    return { imageUrl: parsed.imageUrl };
  };

  const handleServiceImageUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    const service = servicesData[selectedServiceIndex];
    if (!file || !service) return;

    setUploadingServiceImage(true);

    try {
      const result = await uploadAdminImage(file, { name: "slug", value: service.slug });
      if (!result.imageUrl) {
        showFeedback("error", result.error || "Image upload failed.");
        return;
      }

      setServicesData((current) =>
        current.map((item, index) =>
          index === selectedServiceIndex
            ? { ...item, image: result.imageUrl! }
            : item
        )
      );
      showFeedback("success", "Image uploaded. Save the service to publish the change.");
    } catch {
      showFeedback("error", "Network error while uploading the image.");
    } finally {
      setUploadingServiceImage(false);
    }
  };

  const handleServicePageImageUpload = async (
    serviceIndex: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    const service = servicesData[serviceIndex];
    if (!file || !service) return;

    const slotKey = `service-page-${service.slug}`;
    setUploadingImageSlot(slotKey);

    try {
      const result = await uploadAdminImage(file, { name: "slug", value: service.slug });
      if (!result.imageUrl) {
        showFeedback("error", result.error || "Image upload failed.");
        return;
      }

      setServicesData((current) =>
        current.map((item, index) =>
          index === serviceIndex
            ? { ...item, pageImage: result.imageUrl! }
            : item
        )
      );
      setHasUnsavedChanges(true);
      showFeedback("success", "Page image uploaded. Click 'Save changes' to publish.");
    } catch {
      showFeedback("error", "Network error while uploading the image.");
    } finally {
      setUploadingImageSlot(null);
    }
  };

  // Save Home / About
  const handleSaveHome = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingHome(true);
    try {
      const responses = await Promise.all([
        fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section: "about", data: aboutData }),
        }),
        fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section: "lifecycle", data: lifecycleData }),
        }),
        fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section: "heroMetrics", data: heroMetricsData }),
        }),
        fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section: "homeContent", data: homeContentData }),
        }),
        fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ section: "siteImages", data: siteImagesData }),
        }),
      ]);
      const failed = responses.find((r) => !r.ok);
      if (failed) {
        const errBody = await failed.json().catch(() => ({}));
        showFeedback("error", errBody.error || "Error saving home sections.");
        return;
      }
      showFeedback("success", "Home page settings, stats, and workflow steps saved successfully.");
      setHasUnsavedChanges(false);
    } catch {
      showFeedback("error", "Error saving home sections.");
    } finally {
      setSavingHome(false);
    }
  };

  const handleSaveContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingContact(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section: "contactContent", data: contactContentData }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        showFeedback("error", errBody.error || "Error saving contact page.");
        return;
      }
      showFeedback("success", "Contact page saved successfully.");
      setHasUnsavedChanges(false);
    } catch {
      showFeedback("error", "Error saving contact page.");
    } finally {
      setSavingContact(false);
    }
  };

  // Upload Website Image for a specific slot
  const handleSiteImageUpload = async (
    slot: keyof SiteImages,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploadingImageSlot(slot);

    try {
      const result = await uploadAdminImage(file, { name: "slot", value: slot });
      if (!result.imageUrl) {
        showFeedback("error", result.error || "Image upload failed.");
        return;
      }

      setSiteImagesData((prev) => {
        const next = { ...prev, [slot]: result.imageUrl! };
        if (slot === "heroImage") next.heroSlide1 = result.imageUrl!;
        if (slot === "heroSlide1") next.heroImage = result.imageUrl!;
        return next;
      });
      showFeedback("success", "Image uploaded. Click 'Save changes' to publish.");
    } catch {
      showFeedback("error", "Network error while uploading image.");
    } finally {
      setUploadingImageSlot(null);
    }
  };

  // Save Website Images
  const handleSaveSiteImages = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingImages(true);
    try {
      const requests: Promise<Response>[] = [
        fetch("/api/admin/content", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            section: "siteImages",
            data: siteImagesData,
          }),
        }),
      ];
      if (servicesData.length > 0) {
        requests.push(
          fetch("/api/admin/content", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              section: "services",
              data: servicesData,
            }),
          })
        );
      }
      const responses = await Promise.all(requests);
      const failed = responses.find((r) => !r.ok);
      if (!failed) {
        setHasUnsavedChanges(false);
        showFeedback("success", "All website images saved successfully.");
      } else {
        const result = await failed.json().catch(() => null);
        showFeedback("error", result?.error || "Failed to save website images.");
      }
    } catch {
      showFeedback("error", "Network error saving website images.");
    } finally {
      setSavingImages(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-primary flex items-center justify-center text-white">
        <div className="flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-brand-accent" />
          <span>Verifying AusinX staff credentials...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-tint text-brand-primary flex flex-col">
      {/* Top Navbar */}
      <header className="bg-brand-primary text-white border-b border-slate-700 sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
              <Image
                src="/images/client/ausinx-logo-cropped.png"
                alt="AusinX Solutions"
                width={32}
                height={32}
                style={{ width: "auto", height: "auto" }}
                className="object-contain max-h-full max-w-full"
              />

            </div>
            <div>
              <span className="font-extrabold text-sm sm:text-base tracking-tight font-heading block">
                AusinX Admin Console
              </span>
              <span className="text-[10px] text-brand-accent-on-dark font-semibold block">
                Firebase Realtime Database Connected
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-bold text-white">
                {user?.name}
              </span>
              <span className="text-[10px] text-slate-300">
                {user?.role}
              </span>
            </div>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 text-slate-200 text-xs font-semibold hover:bg-white/15 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden md:inline">View Public Site</span>
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-300 text-xs font-bold hover:bg-red-500/30 transition-colors border border-red-500/30"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Mobile Top Navigation */}
        <div className="lg:hidden max-w-7xl mx-auto px-4 flex space-x-1 border-t border-slate-800 text-xs font-bold tracking-wider overflow-x-auto">
          {[
            { id: "enquiries", label: "Enquiries", icon: Inbox, badge: enquiries.filter((e) => e.status === "new").length },
            { id: "home", label: "Home Page", icon: Layers },
            { id: "about", label: "About Us Page", icon: FileText },
            { id: "contact", label: "Contact Page", icon: Mail },
            { id: "services", label: "Services", icon: Wrench },
            { id: "images", label: "Images", icon: ImageIcon },
            { id: "theme", label: "Colors & Theme", icon: Palette },
            { id: "settings", label: "Business Info", icon: Building },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => switchTab(item.id as any)}
                className={`py-3 px-3 border-b-2 flex items-center gap-1.5 transition-colors whitespace-nowrap text-xs font-semibold ${isActive
                    ? "border-brand-accent text-brand-accent-on-dark"
                    : "border-transparent text-slate-400 hover:text-white"
                  }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge ? (
                  <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-[#EF4444] text-white text-[10px] font-black">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </header>

      {/* Floating Feedback Notification */}
      {feedback && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 p-4 rounded-2xl shadow-2xl border text-sm font-semibold flex items-center gap-2.5 transition-all ${feedback.type === "success"
              ? "bg-brand-primary-light text-brand-accent-light border-brand-accent-hover"
              : "bg-red-900 text-red-100 border-red-700"
            }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="w-5 h-5 text-brand-accent-on-dark" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-400" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 w-full flex flex-col lg:flex-row gap-8 items-start">
        {/* Left Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white rounded-3xl p-4 border border-slate-200/90 shadow-sm sticky top-24 space-y-6">
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-3 block mb-2">
              Website Management
            </span>
            {[
              { id: "enquiries", label: "Enquiries", icon: Inbox, desc: "Customer messages", badge: enquiries.filter((e) => e.status === "new").length },
              { id: "home", label: "Home Page", icon: Layers, desc: "Hero, stats & steps" },
              { id: "about", label: "About Us Page", icon: FileText, desc: "Hero, intro & key pillars" },
              { id: "contact", label: "Contact Page", icon: Mail, desc: "Form, headings & labels" },
              { id: "services", label: "Services", icon: Wrench, desc: "Capabilities & scope" },
              { id: "images", label: "Images", icon: ImageIcon, desc: "Photos & banners" },
              { id: "theme", label: "Colors & Theme", icon: Palette, desc: "12 live palettes" },
              { id: "settings", label: "Business Info", icon: Building, desc: "Contact, hours & logo" },
            ].map((nav) => {
              const Icon = nav.icon;
              const isActive = activeTab === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => switchTab(nav.id as any)}
                  className={`w-full text-left p-3 rounded-2xl flex items-center justify-between transition-all ${isActive
                      ? "bg-brand-primary text-white shadow-md font-bold"
                      : "text-slate-700 hover:bg-slate-100 hover:text-brand-primary font-medium"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${isActive ? "bg-brand-accent text-white" : "bg-surface-subtle text-slate-600"
                      }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm leading-tight">{nav.label}</div>
                      <div className={`text-[11px] leading-tight ${isActive ? "text-slate-300" : "text-slate-400"}`}>
                        {nav.desc}
                      </div>
                    </div>
                  </div>
                  {nav.badge ? (
                    <span className="px-2 py-0.5 rounded-full bg-[#EF4444] text-white text-[11px] font-black">
                      {nav.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="p-3.5 rounded-2xl bg-brand-accent-light border border-brand-accent/20 text-xs text-brand-accent-hover space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
              <span>Client Helper</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Edit any section, click <strong>Save changes</strong>, and your website updates immediately.
            </p>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 w-full min-w-0 space-y-6">
          {/* Welcome / Help strip on Dashboard */}
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-accent-light text-brand-accent flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-brand-primary">
                  Tip: Edit a section, press Save changes, and your website updates immediately.
                </p>
                <p className="text-[11px] text-slate-500">
                  {hasUnsavedChanges ? (
                    <span className="text-[#EF4444] font-bold">● You have unsaved changes in this tab</span>
                  ) : (
                    "All changes are saved and live on your public site"
                  )}
                </p>
              </div>
            </div>

            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-200 bg-surface-subtle hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors shadow-2xs self-start sm:self-auto"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              <span>Preview Live Site</span>
            </Link>
          </div>
          {/* Quick Overview Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => {
                switchTab("enquiries");
                setEnquiryFilter("new");
              }}
              className="text-left rounded-2xl bg-white border border-slate-200 p-4 shadow-sm hover:border-brand-accent transition-all"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                New Enquiries
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-[#EF4444]">
                  {enquiries.filter((e) => e.status === "new").length}
                </span>
                <span className="text-[11px] font-semibold text-slate-400">
                  of {enquiries.length} total
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => switchTab("home")}
              className="text-left rounded-2xl bg-white border border-slate-200 p-4 shadow-sm hover:border-brand-accent transition-all"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Hero Stats Bar
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span
                  className={`text-sm font-extrabold px-2.5 py-0.5 rounded-full ${heroMetricsData.enabled
                      ? "bg-brand-accent-light text-brand-accent-hover"
                      : "bg-slate-100 text-slate-600"
                    }`}
                >
                  {heroMetricsData.enabled ? "Visible on Site" : "Hidden"}
                </span>
                <span className="text-[11px] font-semibold text-brand-accent">
                  Edit →
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => switchTab("services")}
              className="text-left rounded-2xl bg-white border border-slate-200 p-4 shadow-sm hover:border-brand-accent transition-all"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Active Services
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-brand-primary">
                  {servicesData.length}
                </span>
                <span className="text-[11px] font-semibold text-brand-accent">
                  Manage →
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => switchTab("images")}
              className="text-left rounded-2xl bg-white border border-slate-200 p-4 shadow-sm hover:border-brand-accent transition-all"
            >
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Website Photos
              </div>
              <div className="mt-1 flex items-baseline justify-between">
                <span className="text-2xl font-extrabold text-[#F59E0B]">9</span>
                <span className="text-[11px] font-semibold text-brand-accent">
                  Upload →
                </span>
              </div>
            </button>
          </div>

          {/* TAB 1: ENQUIRIES INBOX */}
          {activeTab === "enquiries" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold text-brand-primary font-heading">
                    Customer Enquiries
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Every contact form submission is saved here until you delete it.
                  </p>
                </div>
                <button
                  onClick={loadEnquiries}
                  disabled={loadingEnquiries}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm self-start"
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${loadingEnquiries ? "animate-spin" : ""
                      }`}
                  />
                  <span>Refresh</span>
                </button>
              </div>

              {enquiries.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "all", label: `All (${enquiries.length})` },
                      {
                        id: "new",
                        label: `New (${enquiries.filter((e) => e.status === "new").length})`,
                      },
                      {
                        id: "in_review",
                        label: `In Review (${enquiries.filter((e) => e.status === "in_review").length})`,
                      },
                      {
                        id: "contacted",
                        label: `Contacted (${enquiries.filter((e) => e.status === "contacted").length})`,
                      },
                      {
                        id: "archived",
                        label: `Archived (${enquiries.filter((e) => e.status === "archived").length})`,
                      },
                    ] as const
                  ).map((pill) => (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setEnquiryFilter(pill.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${enquiryFilter === pill.id
                          ? "bg-brand-primary text-white"
                          : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                        }`}
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              )}

              {enquiries.filter((e) =>
                enquiryFilter === "all" ? true : e.status === enquiryFilter
              ).length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/90 shadow-sm space-y-3">
                  <Inbox className="w-12 h-12 text-slate-300 mx-auto" />
                  <h3 className="text-lg font-bold text-brand-primary">
                    {enquiries.length === 0
                      ? "No Enquiries Yet"
                      : "No Enquiries in This Filter"}
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    {enquiries.length === 0
                      ? "When healthcare facilities submit service requests on the contact form, they will appear here."
                      : "Try switching the filter above to view other enquiries."}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries
                    .filter((e) =>
                      enquiryFilter === "all" ? true : e.status === enquiryFilter
                    )
                    .map((enq) => (
                      <div
                        key={enq.id}
                        className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                          <div className="flex items-center gap-3">
                            <span
                              className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${enq.status === "new"
                                  ? "bg-brand-accent-light text-brand-accent-hover border border-brand-accent/30"
                                  : enq.status === "in_review"
                                    ? "bg-blue-100 text-blue-800 border border-blue-300"
                                    : enq.status === "contacted"
                                      ? "bg-brand-accent-light text-brand-accent-hover border border-brand-accent/30"
                                      : "bg-slate-100 text-slate-600 border border-slate-300"
                                }`}
                            >
                              {enq.status.replace("_", " ")}
                            </span>
                            <h3 className="text-base font-bold text-brand-primary">
                              {enq.fullName}
                            </h3>
                            <span className="text-xs text-slate-500">
                              ({enq.organisation})
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-xs text-slate-400 flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" />
                              <span>
                                {enq.createdAt
                                  ? new Date(enq.createdAt).toLocaleString("en-AU")
                                  : "Recent"}
                              </span>
                            </span>
                            <select
                              value={enq.status}
                              onChange={(e) =>
                                handleStatusChange(
                                  enq.id,
                                  e.target.value as Enquiry["status"]
                                )
                              }
                              className="text-xs font-semibold px-2 py-1 rounded-lg border border-slate-300 bg-white"
                            >
                              <option value="new">Mark as New</option>
                              <option value="in_review">In Review</option>
                              <option value="contacted">Contacted</option>
                              <option value="archived">Archived</option>
                            </select>
                            <button
                              onClick={() => handleDeleteEnquiry(enq.id)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                              title="Delete enquiry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                          <div className="flex items-center gap-2 text-slate-600">
                            <Mail className="w-4 h-4 text-brand-accent shrink-0" />
                            <a
                              href={`mailto:${enq.email}`}
                              className="hover:underline font-medium text-slate-800"
                            >
                              {enq.email}
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-slate-600">
                            <Phone className="w-4 h-4 text-brand-accent shrink-0" />
                            <a
                              href={`tel:${enq.phone}`}
                              className="hover:underline font-medium text-slate-800"
                            >
                              {enq.phone}
                            </a>
                          </div>
                          <div className="flex items-center gap-2 text-slate-600">
                            <Building className="w-4 h-4 text-brand-accent shrink-0" />
                            <span>
                              Service: <strong>{enq.serviceInterest}</strong>
                            </span>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-surface-subtle border border-slate-100 text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                          {enq.message}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: SERVICES EDITOR */}
          {activeTab === "services" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold text-brand-primary font-heading">
                    Services Content Editor
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Create and update services, descriptions, and images shown across the customer website.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAddService}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-accent-hover"
                >
                  <Plus className="h-4 w-4" /> Add service
                </button>
              </div>

              {servicesData.length > 0 ? (
                <>
                  <div className="flex items-center gap-2 overflow-x-auto pb-2">
                    {servicesData.map((s, idx) => (
                      <button
                        type="button"
                        key={s.slug}
                        onClick={() => setSelectedServiceIndex(idx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors whitespace-nowrap ${selectedServiceIndex === idx
                            ? "bg-brand-primary text-white shadow"
                            : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-50"
                          }`}
                      >
                        {s.navTitle}
                      </button>
                    ))}
                  </div>

                  <form
                    onSubmit={handleSaveServices}
                    className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Service URL Slug
                        </label>
                        <input
                          type="text"
                          required
                          pattern="[a-z0-9]+(-[a-z0-9]+)*"
                          value={servicesData[selectedServiceIndex]?.slug || ""}
                          onChange={(e) => {
                            const updated = [...servicesData];
                            updated[selectedServiceIndex].slug = e.target.value
                              .toLowerCase()
                              .trim()
                              .replace(/[^a-z0-9]+/g, "-")
                              .replace(/^-|-$/g, "");
                            setServicesData(updated);
                          }}
                          placeholder="example-service"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                        />
                        <span className="mt-1 block text-[11px] text-slate-500">Customer page: /services/{servicesData[selectedServiceIndex]?.slug || "service-name"}</span>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Enquiry Form Service Name
                        </label>
                        <input
                          type="text"
                          value={servicesData[selectedServiceIndex]?.contactValue || ""}
                          onChange={(e) => {
                            const updated = [...servicesData];
                            updated[selectedServiceIndex].contactValue = e.target.value;
                            setServicesData(updated);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Display Navigation Title
                        </label>
                        <input
                          type="text"
                          value={servicesData[selectedServiceIndex]?.navTitle || ""}
                          onChange={(e) => {
                            const updated = [...servicesData];
                            updated[selectedServiceIndex].navTitle = e.target.value;
                            setServicesData(updated);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Service Title
                        </label>
                        <input
                          type="text"
                          value={servicesData[selectedServiceIndex]?.title || ""}
                          onChange={(e) => {
                            const updated = [...servicesData];
                            updated[selectedServiceIndex].title = e.target.value;
                            setServicesData(updated);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-[minmax(0,1fr)_minmax(220px,0.8fr)] sm:items-center">
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Service Image
                          </label>
                          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-brand-accent hover:text-brand-accent-hover">
                            {uploadingServiceImage ? <Loader2 className="h-4 w-4 animate-spin" /> : <UploadCloud className="h-4 w-4" />}
                            {uploadingServiceImage ? "Uploading imageâ€¦" : "Choose image"}
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              onChange={handleServiceImageUpload}
                              disabled={uploadingServiceImage}
                              className="sr-only"
                            />
                          </label>
                          <p className="mt-1.5 text-xs text-slate-500">JPG, PNG, or WebP Â· up to 8 MB. The website automatically crops and sizes it for each screen.</p>
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Image Description (Accessibility)
                          </label>
                          <input
                            type="text"
                            value={servicesData[selectedServiceIndex]?.imageAlt || ""}
                            onChange={(e) => {
                              const updated = [...servicesData];
                              updated[selectedServiceIndex].imageAlt = e.target.value;
                              setServicesData(updated);
                            }}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm outline-none focus:border-brand-accent"
                          />
                        </div>
                        <div className="pt-2 border-t border-slate-200">
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                            Page image (/services/[slug] Hero)
                          </label>
                          <div className="flex flex-wrap items-center gap-2">
                            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-accent hover:text-brand-accent-hover">
                              {uploadingImageSlot === `service-page-${servicesData[selectedServiceIndex]?.slug}` ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <UploadCloud className="h-3.5 w-3.5" />
                              )}
                              <span>
                                {uploadingImageSlot === `service-page-${servicesData[selectedServiceIndex]?.slug}`
                                  ? "Uploading..."
                                  : "Choose page image"}
                              </span>
                              <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={(e) => handleServicePageImageUpload(selectedServiceIndex, e)}
                                disabled={uploadingImageSlot === `service-page-${servicesData[selectedServiceIndex]?.slug}`}
                                className="sr-only"
                              />
                            </label>
                            {servicesData[selectedServiceIndex]?.pageImage && (
                              <button
                                type="button"
                                onClick={() => {
                                  const updated = [...servicesData];
                                  updated[selectedServiceIndex].pageImage = "";
                                  setServicesData(updated);
                                }}
                                className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                          <p className="mt-1 text-[11px] text-slate-500">
                            {servicesData[selectedServiceIndex]?.pageImage
                              ? "Custom hero image set for this service page."
                              : "Leave empty to use the Service Image above."}
                          </p>
                        </div>
                      </div>
                      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-white">
                        {servicesData[selectedServiceIndex]?.image ? (
                          <Image
                            src={servicesData[selectedServiceIndex].image}
                            alt={servicesData[selectedServiceIndex].imageAlt || "Service image preview"}
                            fill
                            sizes="(max-width: 640px) 100vw, 40vw"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-xs text-slate-400">Image preview appears here</div>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Short Summary (Home & Cards)
                      </label>
                      <textarea
                        rows={2}
                        value={servicesData[selectedServiceIndex]?.shortSummary || ""}
                        onChange={(e) => {
                          const updated = [...servicesData];
                          updated[selectedServiceIndex].shortSummary = e.target.value;
                          setServicesData(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Full Detailed Description (Services Page & Detail View)
                      </label>
                      <textarea
                        rows={3}
                        value={servicesData[selectedServiceIndex]?.fullDescription || ""}
                        onChange={(e) => {
                          const updated = [...servicesData];
                          updated[selectedServiceIndex].fullDescription = e.target.value;
                          setServicesData(updated);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>

                    <div className="space-y-3">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Operational Commitments (leave any box blank to hide)
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {[0, 1, 2, 3].map((slotIdx) => {
                          const currentList = servicesData[selectedServiceIndex]?.keyHighlights || [];
                          return (
                            <div key={slotIdx}>
                              <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                                Commitment {slotIdx + 1}
                              </label>
                              <input
                                type="text"
                                value={currentList[slotIdx] ?? ""}
                                onChange={(e) => {
                                  const updated = [...servicesData];
                                  const existing = [...(updated[selectedServiceIndex]?.keyHighlights || [])];
                                  while (existing.length < 4) existing.push("");
                                  existing[slotIdx] = e.target.value;
                                  updated[selectedServiceIndex].keyHighlights = existing;
                                  setServicesData(updated);
                                }}
                                placeholder={`Commitment ${slotIdx + 1}`}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAdvancedService((prev) => !prev)}
                        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-brand-primary px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${showAdvancedService ? "rotate-180" : ""
                            }`}
                        />
                        <span>
                          {showAdvancedService
                            ? "Hide Advanced SEO & Sub-Services"
                            : `Advanced SEO & Sub-Services (${servicesData[selectedServiceIndex]?.subServices?.length || 0
                            })`}
                        </span>
                      </button>
                    </div>

                    {showAdvancedService && (
                      <div className="space-y-6 pt-2 border-t border-slate-100">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                              Search Title (SEO)
                            </label>
                            <input
                              type="text"
                              value={servicesData[selectedServiceIndex]?.metaTitle || ""}
                              onChange={(e) => {
                                const updated = [...servicesData];
                                updated[selectedServiceIndex].metaTitle = e.target.value;
                                setServicesData(updated);
                              }}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                              Search Description (SEO)
                            </label>
                            <input
                              type="text"
                              value={servicesData[selectedServiceIndex]?.metaDescription || ""}
                              onChange={(e) => {
                                const updated = [...servicesData];
                                updated[selectedServiceIndex].metaDescription = e.target.value;
                                setServicesData(updated);
                              }}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                            />
                          </div>
                        </div>

                        {/* Sub-services */}
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                              Sub-Services Breakdown
                            </label>
                            <button
                              type="button"
                              onClick={() => {
                                const updated = [...servicesData];
                                updated[selectedServiceIndex].subServices = [
                                  ...(updated[selectedServiceIndex].subServices || []),
                                  { title: "", description: "" },
                                ];
                                setServicesData(updated);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-brand-accent hover:text-brand-accent-hover"
                            >
                              <Plus className="h-3.5 w-3.5" /> Add detail
                            </button>
                          </div>
                          {servicesData[selectedServiceIndex]?.subServices?.map(
                            (sub: any, subIdx: number) => (
                              <div
                                key={subIdx}
                                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                              >
                                <div className="flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const updated = [...servicesData];
                                      updated[selectedServiceIndex].subServices = updated[
                                        selectedServiceIndex
                                      ].subServices.filter((_: any, index: number) => index !== subIdx);
                                      setServicesData(updated);
                                    }}
                                    aria-label="Remove sub-service"
                                    className="rounded-lg p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
                                  >
                                    <X className="h-4 w-4" />
                                  </button>
                                </div>
                                <input
                                  type="text"
                                  value={sub.title}
                                  placeholder="Sub-service title"
                                  onChange={(e) => {
                                    const updated = [...servicesData];
                                    updated[selectedServiceIndex].subServices[subIdx].title =
                                      e.target.value;
                                    setServicesData(updated);
                                  }}
                                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-bold"
                                />
                                <textarea
                                  rows={2}
                                  value={sub.description}
                                  placeholder="Sub-service description"
                                  onChange={(e) => {
                                    const updated = [...servicesData];
                                    updated[selectedServiceIndex].subServices[
                                      subIdx
                                    ].description = e.target.value;
                                    setServicesData(updated);
                                  }}
                                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                                />
                              </div>
                            )
                          )}
                        </div>
                      </div>
                    )}

                    <div className="pt-4 border-t border-slate-100 flex justify-end">
                      <button
                        type="submit"
                        disabled={savingServices}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-accent text-white font-bold text-sm hover:bg-brand-accent-hover transition-colors shadow-md disabled:opacity-50"
                      >
                        {savingServices ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Save className="w-4 h-4" />
                        )}
                        <span>Save changes</span>
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center">
                  <h2 className="text-lg font-bold text-brand-primary">No services have been added yet.</h2>
                  <p className="mt-2 text-sm text-slate-500">Start with a service name, description, and image. You can add sub-service details too.</p>
                  <button
                    type="button"
                    onClick={handleAddService}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-accent-hover"
                  >
                    <Plus className="h-4 w-4" /> Create the first service
                  </button>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SITE SETTINGS */}
          {activeTab === "settings" && settingsData && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold text-brand-primary font-heading">
                  Site Settings & Identity
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Edit company name, tagline, official contact email, and office address.
                </p>
              </div>

              <form
                onSubmit={handleSaveSettings}
                className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-6"
              >
                {/* Brand Logo & Wordmark Editor */}
                <div className="rounded-2xl border border-slate-200 bg-surface-subtle p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-accent-light text-brand-accent-hover text-[11px] font-bold border border-brand-accent/20">
                        <Sparkles className="w-3 h-3" />
                        <span>Company Logo</span>
                      </div>
                      <h2 className="text-base font-bold text-brand-primary mt-1.5">
                        Brand Logo &amp; Wordmark
                      </h2>
                      <p className="text-xs text-slate-500">
                        This logo appears in the top navigation header and footer across all pages.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setSiteImagesData((prev) => ({
                            ...prev,
                            headerLogo: "",
                          }))
                        }
                        title="Use the built-in precision vector SVG wordmark"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Use Vector SVG</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSiteImagesData((prev) => ({
                            ...prev,
                            headerLogo: defaultSiteImages.headerLogo,
                          }))
                        }
                        title="Reset to default brand image"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Image</span>
                      </button>
                    </div>
                  </div>

                  {/* Previews: Light (Navbar) and Dark (Footer/Hero) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col items-center justify-center space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Navbar Preview (Light Background)
                      </span>
                      <div className="h-16 w-full flex items-center justify-center">
                        <Logo
                          src={siteImagesData.headerLogo}
                          className="h-12 w-full max-w-[260px]"
                        />
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-800 bg-brand-primary p-4 flex flex-col items-center justify-center space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                        Dark Background Preview
                      </span>
                      <div className="h-16 w-full flex items-center justify-center">
                        <Logo
                          src={siteImagesData.headerLogo}
                          light={true}
                          className="h-12 w-full max-w-[260px]"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Upload & Path Controls */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
                    <div className="sm:col-span-8">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Logo Path or Image URL
                      </label>
                      <input
                        type="text"
                        value={siteImagesData.headerLogo || ""}
                        onChange={(e) =>
                          setSiteImagesData((prev) => ({
                            ...prev,
                            headerLogo: e.target.value,
                          }))
                        }
                        placeholder="Leave blank for Vector SVG, or enter /images/... or https://..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono text-slate-800 outline-none focus:border-brand-accent bg-white"
                      />
                      <p className="text-[11px] text-slate-500 mt-1">
                        {siteImagesData.headerLogo?.trim()
                          ? `Currently using custom image: ${siteImagesData.headerLogo}`
                          : "Currently using built-in vector SVG logo"}
                      </p>
                    </div>

                    <div className="sm:col-span-4 flex flex-col justify-end">
                      <label className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-primary text-white text-xs font-bold hover:bg-brand-primary-hover transition-colors cursor-pointer shadow-sm">
                        {uploadingImageSlot === "headerLogo" ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <UploadCloud className="w-4 h-4" />
                        )}
                        <span>
                          {uploadingImageSlot === "headerLogo"
                            ? "Uploading..."
                            : "Upload Logo File"}
                        </span>
                        <input
                          type="file"
                          accept=".svg,.png,.jpg,.jpeg,.webp,image/*"
                          className="hidden"
                          onChange={(e) => handleSiteImageUpload("headerLogo", e)}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Legal Company Name
                    </label>
                    <input
                      type="text"
                      value={settingsData.companyName || ""}
                      onChange={(e) =>
                        setSettingsData({
                          ...settingsData,
                          companyName: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Public Email Address
                    </label>
                    <input
                      type="email"
                      value={settingsData.publicEmail || ""}
                      onChange={(e) =>
                        setSettingsData({
                          ...settingsData,
                          publicEmail: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Company Tagline
                  </label>
                  <input
                    type="text"
                    value={settingsData.tagline || ""}
                    onChange={(e) =>
                      setSettingsData({
                        ...settingsData,
                        tagline: e.target.value,
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                  />
                </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Business Hours
                    </label>
                    <input
                      type="text"
                      value={settingsData.businessHours || ""}
                      onChange={(e) =>
                        setSettingsData({
                          ...settingsData,
                          businessHours: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Phone Number (Optional — leave blank to hide)
                    </label>
                    <input
                      type="tel"
                      value={settingsData.phones?.[0]?.display ?? ""}
                      placeholder="e.g. 0421 081 256"
                      onChange={(e) => {
                        const val = e.target.value;
                        const trimmed = val.trim();
                        setSettingsData({
                          ...settingsData,
                          phones: trimmed
                            ? [{ display: val, raw: trimmed.replace(/[^\d+]/g, "") || trimmed }]
                            : [],
                        });
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Main button label (leave blank to hide)
                    </label>
                    <input
                      type="text"
                      value={settingsData.mainButtonLabel ?? "Talk to our team"}
                      onChange={(e) =>
                        setSettingsData({
                          ...settingsData,
                          mainButtonLabel: e.target.value,
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                    />
                  </div>

                <div className="pt-2 border-t border-slate-100">
                  <h3 className="text-sm font-bold text-brand-primary mb-3">
                    Melbourne Office Address
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Street Address
                      </label>
                      <input
                        type="text"
                        value={settingsData.address?.street || ""}
                        onChange={(e) =>
                          setSettingsData({
                            ...settingsData,
                            address: {
                              ...settingsData.address,
                              street: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        City / State
                      </label>
                      <input
                        type="text"
                        value={`${settingsData.address?.city || ""}, ${settingsData.address?.state || ""
                          }`}
                        onChange={(e) => {
                          const [c, s] = e.target.value.split(",");
                          setSettingsData({
                            ...settingsData,
                            address: {
                              ...settingsData.address,
                              city: c?.trim() || "",
                              state: s?.trim() || "",
                            },
                          })
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                        Postcode
                      </label>
                      <input
                        type="text"
                        value={settingsData.address?.postcode || ""}
                        onChange={(e) =>
                          setSettingsData({
                            ...settingsData,
                            address: {
                              ...settingsData.address,
                              postcode: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                  <button
                    type="submit"
                    disabled={savingSettings}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-accent text-white font-bold text-sm hover:bg-brand-accent-hover transition-colors shadow-md disabled:opacity-50"
                  >
                    {savingSettings ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>Save changes</span>
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 4: HOME, HERO STATS & LIFECYCLE */}
          {activeTab === "home" && aboutData && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold text-brand-primary font-heading">
                    Home Page &amp; Hero Stats
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Turn the Hero Stats Bar on or off, edit the numbers/labels, or update your About &amp; Lifecycle copy.
                  </p>
                </div>
              </div>

              <form
                onSubmit={handleSaveHome}
                className="space-y-6"
              >
                {/* HERO TEXT & CAPABILITIES SECTION TEXT */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h2 className="text-lg font-extrabold text-brand-primary font-heading">
                      Hero &amp; Homepage Section Copy
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Edit the main hero headline, subheading, and capabilities section heading shown on the homepage.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Hero Heading &amp; Subheading
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Hero Heading — Line 1
                        </label>
                        <input
                          type="text"
                          value={homeContentData.heroLine1}
                          onChange={(e) => {
                            setHomeContentData({ ...homeContentData, heroLine1: e.target.value });
                            setHasUnsavedChanges(true);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Hero Heading — Line 2 (Highlighted Gradient)
                        </label>
                        <input
                          type="text"
                          value={homeContentData.heroLine2}
                          onChange={(e) => {
                            setHomeContentData({ ...homeContentData, heroLine2: e.target.value });
                            setHasUnsavedChanges(true);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Hero Heading — Line 3
                        </label>
                        <input
                          type="text"
                          value={homeContentData.heroLine3}
                          onChange={(e) => {
                            setHomeContentData({ ...homeContentData, heroLine3: e.target.value });
                            setHasUnsavedChanges(true);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Hero Subheading
                      </label>
                      <textarea
                        rows={2}
                        value={homeContentData.heroSubheading}
                        onChange={(e) => {
                          setHomeContentData({ ...homeContentData, heroSubheading: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-slate-100 pt-5">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Capabilities Section Heading &amp; Subtext
                    </h3>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Section Heading
                      </label>
                      <input
                        type="text"
                        value={homeContentData.capabilitiesHeading}
                        onChange={(e) => {
                          setHomeContentData({ ...homeContentData, capabilitiesHeading: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Section Subtext
                      </label>
                      <textarea
                        rows={2}
                        value={homeContentData.capabilitiesSubtext}
                        onChange={(e) => {
                          setHomeContentData({ ...homeContentData, capabilitiesSubtext: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-slate-100 pt-5">
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Home page - 4 image cards (text)
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Appears on: Home page, on the 4 photos under the section heading
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[0, 1, 2, 3].map((cardIdx) => {
                        const card =
                          homeContentData.capabilityCards?.[cardIdx] || {
                            badge: "",
                            title: "",
                          };
                        return (
                          <div
                            key={cardIdx}
                            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                          >
                            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                              Card {cardIdx + 1}
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">
                                Badge
                              </label>
                              <input
                                type="text"
                                value={card.badge ?? ""}
                                onChange={(e) => {
                                  const nextCards = [
                                    ...(homeContentData.capabilityCards ||
                                      defaultHomeContent.capabilityCards),
                                  ];
                                  nextCards[cardIdx] = {
                                    ...card,
                                    badge: e.target.value,
                                  };
                                  setHomeContentData({
                                    ...homeContentData,
                                    capabilityCards: nextCards,
                                  });
                                  setHasUnsavedChanges(true);
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">
                                Title
                              </label>
                              <input
                                type="text"
                                value={card.title ?? ""}
                                onChange={(e) => {
                                  const nextCards = [
                                    ...(homeContentData.capabilityCards ||
                                      defaultHomeContent.capabilityCards),
                                  ];
                                  nextCards[cardIdx] = {
                                    ...card,
                                    title: e.target.value,
                                  };
                                  setHomeContentData({
                                    ...homeContentData,
                                    capabilityCards: nextCards,
                                  });
                                  setHasUnsavedChanges(true);
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="pt-1">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Link for all 4 cards
                      </label>
                      <input
                        type="text"
                        value={homeContentData.capabilityCardsLink ?? ""}
                        onChange={(e) => {
                          setHomeContentData({
                            ...homeContentData,
                            capabilityCardsLink: e.target.value,
                          });
                          setHasUnsavedChanges(true);
                        }}
                        placeholder="/services/service-maintenance"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                      <p className="text-[11px] text-slate-500 mt-1">
                        Use a page address like /services/service-maintenance
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 border-t border-slate-100 pt-5">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Lifecycle Section
                    </h3>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Heading
                      </label>
                      <input
                        type="text"
                        value={homeContentData.lifecycleHeading}
                        onChange={(e) => {
                          setHomeContentData({ ...homeContentData, lifecycleHeading: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Subtext
                      </label>
                      <textarea
                        rows={2}
                        value={homeContentData.lifecycleSubtext}
                        onChange={(e) => {
                          setHomeContentData({ ...homeContentData, lifecycleSubtext: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* HOME HERO SHOWCASE - SLIDING IMAGES */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <h2 className="text-lg font-extrabold text-brand-primary font-heading">
                        Home Hero Showcase - Sliding Images
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Configure the 4 sliding showcase images featured in the top hero banner of the homepage.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(
                      [
                        {
                          key: "heroImage",
                          label: "Slide 1 (Main)",
                          sub: "Diagnostic Imaging (MRI Suite)",
                          defaultUrl: defaultSiteImages.heroImage,
                        },
                        {
                          key: "heroSlide2",
                          label: "Slide 2",
                          sub: "Biomedical Calibration & Safety",
                          defaultUrl: defaultSiteImages.heroSlide2,
                        },
                        {
                          key: "heroSlide3",
                          label: "Slide 3",
                          sub: "PCB Diagnostics & Soldering",
                          defaultUrl: defaultSiteImages.heroSlide3,
                        },
                        {
                          key: "heroSlide4",
                          label: "Slide 4",
                          sub: "Medical Spares & Logistics",
                          defaultUrl: defaultSiteImages.heroSlide4,
                        },
                      ] as { key: keyof SiteImages; label: string; sub: string; defaultUrl?: string }[]
                    ).map((slide) => {
                      const currentUrl = siteImagesData[slide.key] ?? slide.defaultUrl ?? "";
                      const isUploading = uploadingImageSlot === slide.key;

                      return (
                        <div
                          key={slide.key}
                          className="rounded-2xl border border-slate-200 bg-surface-subtle p-3.5 flex flex-col justify-between space-y-3"
                        >
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-1">
                              <div>
                                <h3 className="text-xs font-bold text-brand-primary">
                                  {slide.label}
                                </h3>
                                <p className="text-[10px] text-slate-500 leading-tight">
                                  {slide.sub}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  const resetVal = slide.defaultUrl || "";
                                  setSiteImagesData((prev) => {
                                    const next = { ...prev, [slide.key]: resetVal };
                                    if (slide.key === "heroImage") next.heroSlide1 = resetVal;
                                    return next;
                                  });
                                }}
                                title="Reset to default image"
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
                              >
                                <RotateCcw className="w-3 h-3" />
                              </button>
                            </div>

                            <div className="relative h-28 w-full rounded-xl overflow-hidden border border-slate-200 bg-white">
                              {currentUrl ? (
                                <Image
                                  src={currentUrl}
                                  alt={slide.label}
                                  fill
                                  unoptimized
                                  className="object-cover"
                                  sizes="(max-width: 768px) 100vw, 25vw"
                                />
                              ) : (
                                <div className="flex items-center justify-center h-full text-xs text-slate-400">
                                  No image set
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <select
                              value=""
                              onChange={(e) => {
                                if (e.target.value) {
                                  const val = e.target.value;
                                  setSiteImagesData((prev) => {
                                    const next = { ...prev, [slide.key]: val };
                                    if (slide.key === "heroImage") next.heroSlide1 = val;
                                    return next;
                                  });
                                }
                              }}
                              className="w-full px-2 py-1 rounded-lg border border-slate-300 bg-white text-[11px] font-medium text-slate-700"
                            >
                              <option value="">Choose preset...</option>
                              {PRESET_IMAGE_OPTIONS.filter((p) => p.value).map((opt, i) => (
                                <option key={i} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                            </select>

                            <input
                              type="text"
                              value={currentUrl}
                              onChange={(e) => {
                                const val = e.target.value;
                                setSiteImagesData((prev) => {
                                  const next = { ...prev, [slide.key]: val };
                                  if (slide.key === "heroImage") next.heroSlide1 = val;
                                  return next;
                                });
                              }}
                              placeholder="/review_image/... or URL"
                              className="w-full px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-[10px] font-mono text-slate-700"
                            />

                            <div className="flex items-center gap-2">
                              <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-primary text-white text-[11px] font-bold hover:bg-brand-primary-hover transition-colors cursor-pointer">
                                {isUploading ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <UploadCloud className="w-3 h-3 text-brand-accent-on-dark" />
                                )}
                                <span>{isUploading ? "Uploading..." : "Replace"}</span>
                                <input
                                  type="file"
                                  accept="image/jpeg,image/png,image/webp"
                                  className="hidden"
                                  disabled={isUploading}
                                  onChange={(e) => handleSiteImageUpload(slide.key, e)}
                                />
                              </label>
                              {currentUrl && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSiteImagesData((prev) => {
                                      const next = { ...prev, [slide.key]: "" };
                                      if (slide.key === "heroImage") next.heroSlide1 = "";
                                      return next;
                                    });
                                    setHasUnsavedChanges(true);
                                  }}
                                  className="px-2.5 py-1.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-[11px] font-bold hover:bg-rose-100 transition-colors"
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* HERO STATS BAR (OPTIONAL & EDITABLE) */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <h2 className="text-lg font-extrabold text-brand-primary font-heading">
                        Hero Stats Bar (Optional)
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        The 4-column metrics strip below the homepage hero banner (24/7, 99.8%, 15+ Yrs, 100%).
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setHeroMetricsData((prev) => ({
                            ...prev,
                            enabled: !prev.enabled,
                          }))
                        }
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-colors border ${heroMetricsData.enabled
                            ? "bg-brand-accent-light text-brand-accent-hover border-brand-accent/30"
                            : "bg-slate-100 text-slate-600 border-slate-300"
                          }`}
                      >
                        {heroMetricsData.enabled ? (
                          <Eye className="w-4 h-4 text-brand-accent" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-slate-500" />
                        )}
                        <span>
                          {heroMetricsData.enabled ? "Shown on Site" : "Hidden on Site"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setHeroMetricsData(defaultHeroMetrics)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setHeroMetricsData((prev) => ({
                            ...prev,
                            items: [
                              ...prev.items,
                              {
                                id: `stat-${Date.now()}`,
                                stat: "New",
                                label: "Metric Title",
                                desc: "Short subtitle",
                                color: "emerald",
                                visible: true,
                              },
                            ],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-white bg-brand-primary hover:bg-brand-accent-hover transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Stat</span>
                      </button>
                    </div>
                  </div>

                  {!heroMetricsData.enabled && (
                    <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs font-medium text-amber-900">
                      The Hero Stats Bar is currently hidden. Click <strong>Shown on Site</strong> above and save to display it again.
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {heroMetricsData.items.map((metric, idx) => (
                      <div
                        key={metric.id || idx}
                        className={`p-4 rounded-2xl border space-y-2.5 transition-opacity ${metric.visible
                            ? "bg-slate-50 border-slate-200"
                            : "bg-slate-100/60 border-dashed border-slate-300 opacity-65"
                          }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              const items = [...heroMetricsData.items];
                              items[idx] = { ...items[idx], visible: !items[idx].visible };
                              setHeroMetricsData({ ...heroMetricsData, items });
                            }}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-brand-primary"
                          >
                            {metric.visible ? (
                              <Eye className="w-3.5 h-3.5 text-brand-accent" />
                            ) : (
                              <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                            )}
                            <span>{metric.visible ? "Visible" : "Hidden"}</span>
                          </button>

                          <div className="flex items-center gap-1.5">
                            <select
                              value={metric.color}
                              onChange={(e) => {
                                const items = [...heroMetricsData.items];
                                items[idx] = {
                                  ...items[idx],
                                  color: e.target.value as "red" | "emerald" | "amber",
                                };
                                setHeroMetricsData({ ...heroMetricsData, items });
                              }}
                              className="text-[11px] font-bold px-2 py-0.5 rounded-lg border border-slate-300 bg-white"
                            >
                              <option value="red">Red</option>
                              <option value="emerald">Green</option>
                              <option value="amber">Amber</option>
                            </select>

                            {heroMetricsData.items.length > 1 && (
                              <button
                                type="button"
                                onClick={() => {
                                  const items = heroMetricsData.items.filter(
                                    (_, i) => i !== idx
                                  );
                                  setHeroMetricsData({ ...heroMetricsData, items });
                                }}
                                title="Remove stat"
                                className="p-1 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        <input
                          type="text"
                          value={metric.stat}
                          placeholder="e.g. 24/7"
                          onChange={(e) => {
                            const items = [...heroMetricsData.items];
                            items[idx] = { ...items[idx], stat: e.target.value };
                            setHeroMetricsData({ ...heroMetricsData, items });
                          }}
                          className="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-base font-extrabold text-brand-primary"
                        />

                        <input
                          type="text"
                          value={metric.label}
                          placeholder="Title"
                          onChange={(e) => {
                            const items = [...heroMetricsData.items];
                            items[idx] = { ...items[idx], label: e.target.value };
                            setHeroMetricsData({ ...heroMetricsData, items });
                          }}
                          className="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold"
                        />

                        <input
                          type="text"
                          value={metric.desc}
                          placeholder="Subtitle"
                          onChange={(e) => {
                            const items = [...heroMetricsData.items];
                            items[idx] = { ...items[idx], desc: e.target.value };
                            setHeroMetricsData({ ...heroMetricsData, items });
                          }}
                          className="w-full px-3 py-1.5 rounded-xl border border-slate-300 bg-white text-[11px] text-slate-600"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      5-Stage Lifecycle Integration Steps
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                      {lifecycleData.map((step: any, idx: number) => (
                        <div
                          key={idx}
                          className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs"
                        >
                          <span className="font-mono text-[10px] font-bold text-brand-accent block">
                            Step {step.step}
                          </span>
                          <input
                            type="text"
                            value={step.title}
                            onChange={(e) => {
                              const updated = [...lifecycleData];
                              updated[idx].title = e.target.value;
                              setLifecycleData(updated);
                            }}
                            className="w-full px-2 py-1 rounded border border-slate-300 text-xs font-bold"
                          />
                          <textarea
                            rows={3}
                            value={step.description}
                            onChange={(e) => {
                              const updated = [...lifecycleData];
                              updated[idx].description = e.target.value;
                              setLifecycleData(updated);
                            }}
                            className="w-full px-2 py-1 rounded border border-slate-300 text-[11px]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      type="submit"
                      disabled={savingHome}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-accent text-white font-bold text-sm hover:bg-brand-accent-hover transition-colors shadow-md disabled:opacity-50"
                    >
                      {savingHome ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>Save changes</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* TAB: ABOUT US PAGE */}
          {activeTab === "about" && aboutData && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-extrabold text-brand-primary font-heading">
                    About Us Page
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Edit the About Us top section, intro paragraphs, and 4 key pillars.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSaveHome} className="space-y-6">
                <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-6">
                  <div className="space-y-4 border-b border-slate-100 pb-6">
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        About page - top section
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Appears on: About Us page, top (leave blank to hide)
                      </p>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Heading
                      </label>
                      <input
                        type="text"
                        value={aboutData.heroHeading ?? ""}
                        onChange={(e) => {
                          setAboutData({ ...aboutData, heroHeading: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Intro paragraph
                      </label>
                      <textarea
                        rows={2}
                        value={aboutData.heroIntro ?? ""}
                        onChange={(e) => {
                          setAboutData({ ...aboutData, heroIntro: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                    </div>
                  </div>

                  {/* About hero - text style */}
                  {(() => {
                    const heroStyle = aboutData.heroStyle || defaultAboutHeroStyle;
                    const updateSubStyle = (
                      target: "heading" | "intro",
                      patch: Partial<AboutTextStyle>
                    ) => {
                      const nextStyle = {
                        ...heroStyle,
                        [target]: {
                          ...heroStyle[target],
                          ...patch,
                        },
                      };
                      setAboutData({ ...aboutData, heroStyle: nextStyle });
                      setHasUnsavedChanges(true);
                    };

                    const getPreviewStyle = (
                      target: "heading" | "intro",
                      st: AboutTextStyle
                    ): React.CSSProperties => ({
                      fontFamily:
                        st.font !== "default" && FONT_PRESETS[st.font]
                          ? `${target === "heading" ? FONT_PRESETS[st.font].headingVariable : FONT_PRESETS[st.font].bodyVariable}, system-ui, sans-serif`
                          : undefined,
                      fontSize:
                        target === "heading"
                          ? `${(24 * st.size) / 100}px`
                          : `${(16 * st.size) / 100}px`,
                      fontWeight: st.weight !== "default" ? Number(st.weight) : target === "heading" ? 800 : 400,
                      color: /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(st.color)
                        ? st.color
                        : target === "heading"
                          ? "#0F172A"
                          : "#475569",
                    });

                    return (
                      <div className="space-y-4 border-b border-slate-100 pb-6">
                        <div>
                          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                            About hero - text style
                          </h3>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            Appears on: About Us page, top section only (does not affect other pages)
                          </p>
                        </div>

                        {/* Live Preview */}
                        <div className="rounded-2xl border border-slate-200 bg-surface-subtle p-5 space-y-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                            Live Preview
                          </span>
                          <div style={getPreviewStyle("heading", heroStyle.heading)} className="leading-tight">
                            {aboutData.heroHeading || "Specialist Industrial & Biomedical Engineering Solutions"}
                          </div>
                          <p style={getPreviewStyle("intro", heroStyle.intro)} className="leading-relaxed">
                            {aboutData.heroIntro || "Supporting organisations across the entire equipment lifecycle..."}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                          {(
                            [
                              { key: "heading", title: "Heading", defaultHex: "#0F172A" },
                              { key: "intro", title: "Intro paragraph", defaultHex: "#475569" },
                            ] as const
                          ).map(({ key, title, defaultHex }) => {
                            const st: AboutTextStyle = heroStyle[key] || defaultAboutTextStyle;
                            const pickerVal = /^#[0-9a-fA-F]{6}$/.test(st.color)
                              ? st.color
                              : defaultHex;
                            return (
                              <div
                                key={key}
                                className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="text-xs font-extrabold text-brand-primary uppercase tracking-wider">
                                    {title}
                                  </h4>
                                  <button
                                    type="button"
                                    onClick={() => updateSubStyle(key, { ...defaultAboutTextStyle })}
                                    className="text-[11px] font-semibold text-slate-600 hover:text-brand-primary underline"
                                  >
                                    Reset all text styles
                                  </button>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                  <div>
                                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                      Font
                                    </label>
                                    <select
                                      value={st.font}
                                      onChange={(e) => updateSubStyle(key, { font: e.target.value })}
                                      className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-800 outline-none focus:border-brand-accent"
                                    >
                                      <option value="default">Site default</option>
                                      {Object.values(FONT_PRESETS).map((preset) => (
                                        <option key={preset.id} value={preset.id}>
                                          {preset.name} ({key === "heading" ? preset.headingName : preset.bodyName})
                                        </option>
                                      ))}
                                    </select>
                                  </div>

                                  <div>
                                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                      Size
                                    </label>
                                    <select
                                      value={st.size}
                                      onChange={(e) =>
                                        updateSubStyle(key, { size: Number(e.target.value) })
                                      }
                                      className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-800 outline-none focus:border-brand-accent"
                                    >
                                      {ABOUT_TEXT_SIZE_OPTIONS.map((pct) => (
                                        <option key={pct} value={pct}>
                                          {pct}%{pct === 100 ? " (Default)" : ""}
                                        </option>
                                      ))}
                                    </select>
                                  </div>

                                  <div>
                                    <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                      Weight
                                    </label>
                                    <select
                                      value={st.weight}
                                      onChange={(e) => updateSubStyle(key, { weight: e.target.value })}
                                      className="w-full px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-800 outline-none focus:border-brand-accent"
                                    >
                                      {ABOUT_TEXT_WEIGHT_OPTIONS.map((w) => (
                                        <option key={w.value} value={w.value}>
                                          {w.label}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-[11px] font-bold text-slate-600 mb-1">
                                    Colour
                                  </label>
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="color"
                                      value={pickerVal}
                                      onChange={(e) => updateSubStyle(key, { color: e.target.value })}
                                      className="h-9 w-11 rounded-lg border border-slate-300 bg-white p-0.5 cursor-pointer"
                                    />
                                    <input
                                      type="text"
                                      value={st.color}
                                      placeholder={`Default (${defaultHex})`}
                                      onChange={(e) => updateSubStyle(key, { color: e.target.value })}
                                      className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-mono text-slate-800 outline-none focus:border-brand-accent"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => updateSubStyle(key, { color: "" })}
                                      className="px-2.5 py-2 rounded-xl border border-slate-300 bg-white text-[11px] font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                                    >
                                      Reset to default
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}

                  <div className="space-y-4 border-b border-slate-100 pb-6">
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        About page - 3 highlight cards
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Appears on: About Us page, the 3 small cards under the top section
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[0, 1, 2].map((cardIdx) => {
                        const card = aboutData.highlightCards?.[cardIdx] || { title: "", text: "" };
                        return (
                          <div
                            key={cardIdx}
                            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                          >
                            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                              Card {cardIdx + 1}
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">
                                Title
                              </label>
                              <input
                                type="text"
                                value={card.title ?? ""}
                                onChange={(e) => {
                                  const nextCards = [...(aboutData.highlightCards || [])];
                                  nextCards[cardIdx] = { ...card, title: e.target.value };
                                  setAboutData({ ...aboutData, highlightCards: nextCards });
                                  setHasUnsavedChanges(true);
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">
                                Text
                              </label>
                              <textarea
                                rows={3}
                                value={card.text ?? ""}
                                onChange={(e) => {
                                  const nextCards = [...(aboutData.highlightCards || [])];
                                  nextCards[cardIdx] = { ...card, text: e.target.value };
                                  setAboutData({ ...aboutData, highlightCards: nextCards });
                                  setHasUnsavedChanges(true);
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-4 border-b border-slate-100 pb-6">
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        About page - 3 flip cards
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Appears on: About Us page, back of the image card (leave blank to hide)
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {[0, 1, 2].map((cardIdx) => {
                        const card = aboutData.flipCards?.[cardIdx] || { title: "", text: "" };
                        return (
                          <div
                            key={cardIdx}
                            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                          >
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">
                                Card {cardIdx + 1} title
                              </label>
                              <input
                                type="text"
                                value={card.title ?? ""}
                                onChange={(e) => {
                                  const nextCards = [...(aboutData.flipCards || [])];
                                  nextCards[cardIdx] = { ...card, title: e.target.value };
                                  setAboutData({ ...aboutData, flipCards: nextCards });
                                  setHasUnsavedChanges(true);
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">
                                Card {cardIdx + 1} text
                              </label>
                              <textarea
                                rows={4}
                                value={card.text ?? ""}
                                onChange={(e) => {
                                  const nextCards = [...(aboutData.flipCards || [])];
                                  nextCards[cardIdx] = { ...card, text: e.target.value };
                                  setAboutData({ ...aboutData, flipCards: nextCards });
                                  setHasUnsavedChanges(true);
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-5 border-b border-slate-100 pb-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                          Our Approach (section)
                        </h3>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Appears on: About Us page, below the 3 image cards
                        </p>
                      </div>
                      <label className="inline-flex items-center gap-2.5 cursor-pointer select-none px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200">
                        <input
                          type="checkbox"
                          checked={aboutData.ourApproach?.enabled !== false}
                          onChange={(e) => {
                            setAboutData({
                              ...aboutData,
                              ourApproach: {
                                ...(aboutData.ourApproach || {}),
                                enabled: e.target.checked,
                              },
                            });
                            setHasUnsavedChanges(true);
                          }}
                          className="h-4 w-4 rounded border-slate-300 text-brand-accent focus:ring-brand-accent"
                        />
                        <span className="text-xs font-bold text-slate-700">
                          Show this section
                        </span>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Section label
                        </label>
                        <input
                          type="text"
                          value={aboutData.ourApproach?.label ?? ""}
                          onChange={(e) => {
                            setAboutData({
                              ...aboutData,
                              ourApproach: {
                                ...(aboutData.ourApproach || {}),
                                label: e.target.value,
                              },
                            });
                            setHasUnsavedChanges(true);
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Section heading
                        </label>
                        <input
                          type="text"
                          value={aboutData.ourApproach?.heading ?? ""}
                          onChange={(e) => {
                            setAboutData({
                              ...aboutData,
                              ourApproach: {
                                ...(aboutData.ourApproach || {}),
                                heading: e.target.value,
                              },
                            });
                            setHasUnsavedChanges(true);
                          }}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Intro text
                      </label>
                      <textarea
                        rows={2}
                        value={aboutData.ourApproach?.intro ?? ""}
                        onChange={(e) => {
                          setAboutData({
                            ...aboutData,
                            ourApproach: {
                              ...(aboutData.ourApproach || {}),
                              intro: e.target.value,
                            },
                          });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[0, 1, 2, 3].map((cardIdx) => {
                        const card = aboutData.ourApproach?.cards?.[cardIdx] || {
                          title: "",
                          text: "",
                        };
                        return (
                          <div
                            key={cardIdx}
                            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
                          >
                            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                              Card {cardIdx + 1}
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">
                                Title
                              </label>
                              <input
                                type="text"
                                value={card.title ?? ""}
                                onChange={(e) => {
                                  const nextCards = [...(aboutData.ourApproach?.cards || [])];
                                  nextCards[cardIdx] = { ...card, title: e.target.value };
                                  setAboutData({
                                    ...aboutData,
                                    ourApproach: {
                                      ...(aboutData.ourApproach || {}),
                                      cards: nextCards,
                                    },
                                  });
                                  setHasUnsavedChanges(true);
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-slate-700 mb-1">
                                Text
                              </label>
                              <textarea
                                rows={3}
                                value={card.text ?? ""}
                                onChange={(e) => {
                                  const nextCards = [...(aboutData.ourApproach?.cards || [])];
                                  nextCards[cardIdx] = { ...card, text: e.target.value };
                                  setAboutData({
                                    ...aboutData,
                                    ourApproach: {
                                      ...(aboutData.ourApproach || {}),
                                      cards: nextCards,
                                    },
                                  });
                                  setHasUnsavedChanges(true);
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-5 border-t border-slate-100 pt-6">
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                        Why Businesses &amp; Clinics Trust AusinX (section)
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Appears on: About Us page (leave any field blank to hide it)
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Section badge
                        </label>
                        <input
                          type="text"
                          value={aboutData.trustBadge ?? ""}
                          onChange={(e) => {
                            setAboutData({ ...aboutData, trustBadge: e.target.value });
                            setHasUnsavedChanges(true);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">
                          Section heading
                        </label>
                        <input
                          type="text"
                          value={aboutData.trustHeading ?? ""}
                          onChange={(e) => {
                            setAboutData({ ...aboutData, trustHeading: e.target.value });
                            setHasUnsavedChanges(true);
                          }}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Intro text
                      </label>
                      <textarea
                        rows={2}
                        value={aboutData.trustIntro ?? ""}
                        onChange={(e) => {
                          setAboutData({ ...aboutData, trustIntro: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {aboutData.whyChooseUs?.map((item: any, idx: number) => (
                        <div
                          key={idx}
                          className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
                        >
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                              Card {idx + 1} title
                            </label>
                            <input
                              type="text"
                              value={item.title}
                              onChange={(e) => {
                                const updated = [...aboutData.whyChooseUs];
                                updated[idx].title = e.target.value;
                                setAboutData({ ...aboutData, whyChooseUs: updated });
                                setHasUnsavedChanges(true);
                              }}
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 mb-1">
                              Card {idx + 1} text
                            </label>
                            <textarea
                              rows={2}
                              value={item.description}
                              onChange={(e) => {
                                const updated = [...aboutData.whyChooseUs];
                                updated[idx].description = e.target.value;
                                setAboutData({ ...aboutData, whyChooseUs: updated });
                                setHasUnsavedChanges(true);
                              }}
                              className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                      {(
                        [
                          {
                            key: "whyChooseUsImage",
                            label: "Slide 1 image",
                            defaultUrl: defaultSiteImages.whyChooseUsImage,
                          },
                          {
                            key: "whyChooseUsSlide2",
                            label: "Slide 2 image",
                            defaultUrl: defaultSiteImages.whyChooseUsSlide2,
                          },
                          {
                            key: "whyChooseUsSlide3",
                            label: "Slide 3 image",
                            defaultUrl: defaultSiteImages.whyChooseUsSlide3,
                          },
                          {
                            key: "whyChooseUsSlide4",
                            label: "Slide 4 image",
                            defaultUrl: defaultSiteImages.whyChooseUsSlide4,
                          },
                        ] as { key: keyof SiteImages; label: string; defaultUrl?: string }[]
                      ).map((slide) => {
                        const currentUrl = siteImagesData[slide.key] ?? slide.defaultUrl ?? "";
                        const isUploading = uploadingImageSlot === slide.key;
                        return (
                          <div
                            key={slide.key}
                            className="rounded-2xl border border-slate-200 bg-surface-subtle p-3.5 flex flex-col justify-between space-y-3"
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between gap-1">
                                <span className="text-xs font-bold text-brand-primary">
                                  {slide.label}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const resetVal = slide.defaultUrl || "";
                                    setSiteImagesData((prev) => ({ ...prev, [slide.key]: resetVal }));
                                  }}
                                  title="Reset to default image"
                                  className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
                                >
                                  <RotateCcw className="w-3 h-3" />
                                </button>
                              </div>
                              <div className="relative h-28 w-full rounded-xl overflow-hidden border border-slate-200 bg-white">
                                {currentUrl ? (
                                  <Image
                                    src={currentUrl}
                                    alt={slide.label}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 25vw"
                                  />
                                ) : (
                                  <div className="flex items-center justify-center h-full text-xs text-slate-400">
                                    No image set
                                  </div>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-brand-primary text-white text-[11px] font-bold hover:bg-brand-primary-hover transition-colors cursor-pointer">
                                {isUploading ? (
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                ) : (
                                  <UploadCloud className="w-3 h-3 text-brand-accent-on-dark" />
                                )}
                                <span>{isUploading ? "Uploading..." : "Replace"}</span>
                                <input
                                  type="file"
                                  accept="image/jpeg,image/png,image/webp"
                                  className="hidden"
                                  disabled={isUploading}
                                  onChange={(e) => handleSiteImageUpload(slide.key, e)}
                                />
                              </label>
                              {currentUrl && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSiteImagesData((prev) => ({
                                      ...prev,
                                      [slide.key]: "",
                                    }));
                                    setHasUnsavedChanges(true);
                                  }}
                                  className="px-2.5 py-1.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-[11px] font-bold hover:bg-rose-100 transition-colors"
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      type="submit"
                      disabled={savingHome}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-accent text-white font-bold text-sm hover:bg-brand-accent-hover transition-colors shadow-md disabled:opacity-50"
                    >
                      {savingHome ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>Save changes</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* TAB: CONTACT PAGE */}
          {activeTab === "contact" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold text-brand-primary font-heading">
                  Contact Page
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Edit Contact page headings, contact card labels, and enquiry form text.
                </p>
              </div>

              <form onSubmit={handleSaveContact} className="space-y-6">
                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
                  <div>
                    <h2 className="text-base font-extrabold text-brand-primary font-heading">
                      Top Section
                    </h2>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Appears on: Contact page, top (leave blank to hide)
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Small badge
                      </label>
                      <input
                        type="text"
                        value={contactContentData.topBadge}
                        onChange={(e) => {
                          setContactContentData({ ...contactContentData, topBadge: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Main heading
                      </label>
                      <input
                        type="text"
                        value={contactContentData.heading}
                        onChange={(e) => {
                          setContactContentData({ ...contactContentData, heading: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Intro paragraph
                    </label>
                    <textarea
                      rows={2}
                      value={contactContentData.intro}
                      onChange={(e) => {
                        setContactContentData({ ...contactContentData, intro: e.target.value });
                        setHasUnsavedChanges(true);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                    />
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
                  <div>
                    <h2 className="text-base font-extrabold text-brand-primary font-heading">
                      Contact Card &amp; Details Labels
                    </h2>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Appears on: Contact page, right-hand card (leave blank to hide). Change the address, email, phone and hours in Business Info.
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Card heading
                    </label>
                    <input
                      type="text"
                      value={contactContentData.cardHeading}
                      onChange={(e) => {
                        setContactContentData({ ...contactContentData, cardHeading: e.target.value });
                        setHasUnsavedChanges(true);
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Address label
                      </label>
                      <input
                        type="text"
                        value={contactContentData.addressLabel}
                        onChange={(e) => {
                          setContactContentData({ ...contactContentData, addressLabel: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Email label
                      </label>
                      <input
                        type="text"
                        value={contactContentData.emailLabel}
                        onChange={(e) => {
                          setContactContentData({ ...contactContentData, emailLabel: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Phone label
                      </label>
                      <input
                        type="text"
                        value={contactContentData.phoneLabel}
                        onChange={(e) => {
                          setContactContentData({ ...contactContentData, phoneLabel: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Opening hours label
                      </label>
                      <input
                        type="text"
                        value={contactContentData.hoursLabel}
                        onChange={(e) => {
                          setContactContentData({ ...contactContentData, hoursLabel: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
                  <div>
                    <h2 className="text-base font-extrabold text-brand-primary font-heading">
                      Enquiry Form
                    </h2>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Appears on: Contact page, enquiry form (empty values fall back to default text)
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Form heading
                      </label>
                      <input
                        type="text"
                        value={contactContentData.formHeading}
                        onChange={(e) => {
                          setContactContentData({ ...contactContentData, formHeading: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5">
                        Submit button text
                      </label>
                      <input
                        type="text"
                        value={contactContentData.submitButtonText}
                        onChange={(e) => {
                          setContactContentData({ ...contactContentData, submitButtonText: e.target.value });
                          setHasUnsavedChanges(true);
                        }}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Name label</label>
                      <input type="text" value={contactContentData.nameLabel} onChange={(e) => { setContactContentData({ ...contactContentData, nameLabel: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Full Name placeholder</label>
                      <input type="text" value={contactContentData.namePlaceholder} onChange={(e) => { setContactContentData({ ...contactContentData, namePlaceholder: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Organisation label</label>
                      <input type="text" value={contactContentData.organisationLabel} onChange={(e) => { setContactContentData({ ...contactContentData, organisationLabel: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Organisation placeholder</label>
                      <input type="text" value={contactContentData.organisationPlaceholder} onChange={(e) => { setContactContentData({ ...contactContentData, organisationPlaceholder: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email field label</label>
                      <input type="text" value={contactContentData.emailLabelForm} onChange={(e) => { setContactContentData({ ...contactContentData, emailLabelForm: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Email field placeholder</label>
                      <input type="text" value={contactContentData.emailPlaceholder} onChange={(e) => { setContactContentData({ ...contactContentData, emailPlaceholder: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone field label</label>
                      <input type="text" value={contactContentData.phoneLabelForm} onChange={(e) => { setContactContentData({ ...contactContentData, phoneLabelForm: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Phone field placeholder</label>
                      <input type="text" value={contactContentData.phonePlaceholder} onChange={(e) => { setContactContentData({ ...contactContentData, phonePlaceholder: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Service dropdown label</label>
                      <input type="text" value={contactContentData.serviceLabel} onChange={(e) => { setContactContentData({ ...contactContentData, serviceLabel: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Message field label</label>
                      <input type="text" value={contactContentData.messageLabel} onChange={(e) => { setContactContentData({ ...contactContentData, messageLabel: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Message field placeholder</label>
                    <input type="text" value={contactContentData.messagePlaceholder} onChange={(e) => { setContactContentData({ ...contactContentData, messagePlaceholder: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Success heading</label>
                      <input type="text" value={contactContentData.successTitle} onChange={(e) => { setContactContentData({ ...contactContentData, successTitle: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Network error message</label>
                      <input type="text" value={contactContentData.errorMessage} onChange={(e) => { setContactContentData({ ...contactContentData, errorMessage: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Success message</label>
                    <textarea rows={2} value={contactContentData.successMessage} onChange={(e) => { setContactContentData({ ...contactContentData, successMessage: e.target.value }); setHasUnsavedChanges(true); }} className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-accent" />
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      type="submit"
                      disabled={savingContact}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-accent text-white font-bold text-sm hover:bg-brand-accent-hover transition-colors shadow-md disabled:opacity-50"
                    >
                      {savingContact ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      <span>Save changes</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}


          {/* TAB: COLORS & THEME */}
          {activeTab === "theme" && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold text-brand-primary font-heading">
                  Colors &amp; Theme
                </h1>
                <p className="text-xs text-slate-500 mt-1">
                  Choose an overarching color system for your website. Changing the palette instantly updates the headers, accents, buttons, and tints across the entire public site.
                </p>
              </div>

              {/* Color Palette Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-accent-light text-brand-accent-hover text-[11px] font-bold border border-brand-accent/20">
                      <Palette className="w-3 h-3" />
                      <span>Theme Customization</span>
                    </div>
                    <h2 className="text-xl font-bold text-brand-primary mt-1.5 font-heading">
                      Color Palette &amp; Theme
                    </h2>
                    <p className="text-xs text-slate-500">
                      Choose an overarching color system for the customer website. Changes update headers, accents, buttons, and tints instantly.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSaveTheme("default")}
                    disabled={savingTheme}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-surface-subtle hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors shadow-sm disabled:opacity-50"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                    <span>Reset to Original</span>
                  </button>
                </div>

                {/* Swatch Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {Object.values(PALETTES).map((palette: ThemePalette) => {
                    const isSelected = selectedThemeId === palette.id;
                    const isCurrentActive = activeThemeId === palette.id;

                    // 5 Main colors: primary, accent, hover, bright, light
                    const swatchColors = [
                      palette.tokens["brand-primary"],
                      palette.tokens["brand-accent"],
                      palette.tokens["brand-accent-hover"],
                      palette.tokens["brand-accent-bright"],
                      palette.tokens["brand-accent-light"],
                    ];

                    return (
                      <div
                        key={palette.id}
                        onClick={() => setSelectedThemeId(palette.id)}
                        className={`cursor-pointer rounded-2xl border p-5 transition-all text-left relative ${isSelected
                            ? "border-brand-accent ring-2 ring-brand-accent/20 bg-brand-accent-light/10 shadow-md"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                          }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-brand-primary">
                              {palette.name}
                            </h3>
                            {palette.id === "default" && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                                Locked
                              </span>
                            )}
                            {isCurrentActive && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-accent text-white shadow-xs">
                                Active Live
                              </span>
                            )}
                          </div>
                          <input
                            type="radio"
                            name="themeSelect"
                            checked={isSelected}
                            onChange={() => setSelectedThemeId(palette.id)}
                            className="h-4 w-4 text-brand-accent focus:ring-brand-accent border-slate-300"
                          />
                        </div>

                        {/* 5 Swatches preview */}
                        <div className="flex items-center gap-1.5 h-8 rounded-xl overflow-hidden p-1 bg-surface-subtle border border-slate-100">
                          {swatchColors.map((col, idx) => (
                            <div
                              key={idx}
                              title={col}
                              className="flex-1 h-full rounded-md shadow-xs border border-black/5"
                              style={{ backgroundColor: col }}
                            />
                          ))}
                        </div>

                        <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                          <span>{palette.tokens["brand-primary"]}</span>
                          <span>{palette.tokens["brand-accent"]}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Apply Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Selected palette: <strong className="text-brand-primary font-bold">{PALETTES[selectedThemeId]?.name || selectedThemeId}</strong>
                  </span>

                  <button
                    type="button"
                    onClick={() => handleSaveTheme()}
                    disabled={savingTheme || selectedThemeId === activeThemeId}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-accent text-white font-bold text-sm hover:bg-brand-accent-hover transition-colors shadow-md disabled:opacity-50 cursor-pointer"
                  >
                    {savingTheme ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>Apply Palette</span>
                  </button>
                </div>
              </div>

              {/* Fonts Card */}
              <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-accent-light text-brand-accent-hover text-[11px] font-bold border border-brand-accent/20">
                      <Type className="w-3 h-3" />
                      <span>Typography Style</span>
                    </div>
                    <h2 className="text-xl font-bold text-brand-primary mt-1.5 font-heading">
                      Website Font Pairings
                    </h2>
                    <p className="text-xs text-slate-500">
                      Currently active font: <strong className="text-brand-accent font-bold">{FONT_PRESETS[activeFontId]?.name || activeFontId}</strong> ({FONT_PRESETS[activeFontId]?.headingName} + {FONT_PRESETS[activeFontId]?.bodyName})
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSaveFont("default")}
                    disabled={savingFont}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-surface-subtle hover:bg-slate-100 text-xs font-bold text-slate-700 transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                    <span>Reset to Original</span>
                  </button>
                </div>

                {/* Font Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.values(FONT_PRESETS).map((fontPreset: FontPreset) => {
                    const isSelected = selectedFontId === fontPreset.id;
                    const isCurrentActive = activeFontId === fontPreset.id;

                    return (
                      <div
                        key={fontPreset.id}
                        onClick={() => setSelectedFontId(fontPreset.id)}
                        className={`cursor-pointer rounded-2xl border p-5 transition-all text-left relative flex flex-col justify-between space-y-3 ${isSelected
                            ? "border-brand-accent ring-2 ring-brand-accent/20 bg-brand-accent-light/10 shadow-md"
                            : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm"
                          }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm font-bold text-brand-primary">
                              {fontPreset.name}
                            </h3>
                            {fontPreset.id === "default" && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                                Locked
                              </span>
                            )}
                            {isCurrentActive && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-brand-accent text-white shadow-xs">
                                Active Live
                              </span>
                            )}
                          </div>
                          <input
                            type="radio"
                            name="fontSelect"
                            checked={isSelected}
                            onChange={() => setSelectedFontId(fontPreset.id)}
                            className="h-4 w-4 text-brand-accent focus:ring-brand-accent border-slate-300"
                          />
                        </div>

                        {/* Font Details & Sample Line */}
                        <div className="p-3.5 rounded-xl bg-surface-subtle border border-slate-100 space-y-2">
                          <div className="text-[11px] text-slate-500 flex items-center justify-between font-mono">
                            <span>{fontPreset.headingName}</span>
                            <span className="text-slate-400">+</span>
                            <span>{fontPreset.bodyName}</span>
                          </div>
                          <div
                            className="text-base font-bold text-brand-primary tracking-tight leading-snug"
                            style={{ fontFamily: fontPreset.headingVariable }}
                          >
                            Quality care you can trust
                          </div>
                          <div
                            className="text-xs text-slate-600 leading-relaxed"
                            style={{ fontFamily: fontPreset.bodyVariable }}
                          >
                            Precision medical equipment servicing, calibration &amp; supply.
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Apply Font Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Selected font: <strong className="text-brand-primary font-bold">{FONT_PRESETS[selectedFontId]?.name || selectedFontId}</strong>
                    {selectedFontId === activeFontId && " (currently active)"}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleSaveFont()}
                    disabled={savingFont || selectedFontId === activeFontId}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-accent text-white font-bold text-sm hover:bg-brand-accent-hover transition-colors shadow-md disabled:opacity-50 cursor-pointer"
                  >
                    {savingFont ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>Apply Font</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: WEBSITE IMAGES */}
          {activeTab === "images" && (
            <form onSubmit={handleSaveSiteImages} className="space-y-6">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <h2 className="text-xl font-extrabold text-brand-primary font-heading">
                      Website Images Manager
                    </h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Upload or update images for every section across the website. Service-specific images can also be uploaded in the{" "}
                      <button
                        type="button"
                        onClick={() => switchTab("services")}
                        className="text-brand-accent font-bold hover:underline"
                      >
                        Services Editor
                      </button>
                      .
                    </p>
                  </div>
                  <button
                    type="submit"
                    disabled={savingImages}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-accent text-brand-primary font-bold text-xs hover:bg-brand-accent-hover transition-colors shadow-md disabled:opacity-50"
                  >
                    {savingImages ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Save className="w-4 h-4" />
                    )}
                    <span>Save changes</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(
                    [
                      {
                        key: "headerLogo",
                        label: "Header & Footer Brand Logo",
                        location: "Top Navbar & Site Footer",
                      },
                      {
                        key: "tabIcon",
                        label: "Browser Tab Icon",
                        location: "Browser Tab & Bookmarks",
                        helper: "Square image, at least 256x256. Leave empty to use your header logo.",
                      },
                      {
                        key: "heroImage",
                        label: "Home Hero Showcase - Slide 1 (Main)",
                        location: "Homepage Top Banner - Slide 1 (MRI Suite)",
                      },
                      {
                        key: "heroSlide2",
                        label: "Home Hero Showcase - Slide 2",
                        location: "Homepage Top Banner - Slide 2 (Calibration)",
                      },
                      {
                        key: "heroSlide3",
                        label: "Home Hero Showcase - Slide 3",
                        location: "Homepage Top Banner - Slide 3 (PCB Diagnostics)",
                      },
                      {
                        key: "heroSlide4",
                        label: "Home Hero Showcase - Slide 4",
                        location: "Homepage Top Banner - Slide 4 (Spares Logistics)",
                      },
                      {
                        key: "aboutNationalCoverage",
                        label: 'About Us: "National coverage"',
                        location: "About Page - Pillar 01 Card & National Coverage badge",
                      },
                      {
                        key: "aboutEquipmentLifecycle",
                        label: 'About Us: "Equipment lifecycle"',
                        location: "About Page - Pillar 02 Card & Equipment Lifecycle badge",
                      },
                      {
                        key: "aboutSafetyCompliance",
                        label: 'About Us: "Safety and compliance"',
                        location: "About Page - Pillar 03 Card & Safety/Compliance badge",
                      },
                      {
                        key: "aboutImage",
                        label: "About Page Workshop Image",
                        location: "About Us Page Hero",
                      },
                      {
                        key: "bentoCt",
                        label: "Modality 1: CT Diagnostic Systems",
                        location: "Homepage Multi-Modality Grid",
                      },
                      {
                        key: "bentoCArm",
                        label: "Modality 2: C-Arm & Mobile X-Ray",
                        location: "Homepage Multi-Modality Grid",
                      },
                      {
                        key: "bentoMonitor",
                        label: "Modality 3: Patient Monitors & Ventilators",
                        location: "Homepage Multi-Modality Grid",
                      },
                      {
                        key: "bentoUltrasound",
                        label: "Modality 4: Ultrasound Transducers",
                        location: "Homepage Multi-Modality Grid",
                      },
                      {
                        key: "whyChooseUsImage",
                        label: "Why Choose Us - Slide 1 (Precision Calibration)",
                        location: "Homepage Why Choose Us Section - Slide 1",
                      },
                      {
                        key: "whyChooseUsSlide2",
                        label: "Why Choose Us - Slide 2 (Calibration Workbench)",
                        location: "Homepage Why Choose Us Section - Slide 2",
                      },
                      {
                        key: "whyChooseUsSlide3",
                        label: "Why Choose Us - Slide 3 (PCB Hardware Inspection)",
                        location: "Homepage Why Choose Us Section - Slide 3",
                      },
                      {
                        key: "whyChooseUsSlide4",
                        label: "Why Choose Us - Slide 4 (Telemetry & Sensors)",
                        location: "Homepage Why Choose Us Section - Slide 4",
                      },
                      {
                        key: "contactImage",
                        label: "Contact Page Support Desk",
                        location: "Contact Page Information Card",
                      },
                      {
                        key: "servicesPageImage",
                        label: "Services page image",
                        location: "/services Hero Right Image",
                        helper: "Leave empty to fall back to the first service image.",
                      },
                    ] as { key: keyof SiteImages; label: string; location: string; helper?: string }[]
                  ).map((slot) => {
                    const currentUrl = siteImagesData[slot.key] ?? defaultSiteImages[slot.key] ?? "";
                    const isUploading = uploadingImageSlot === slot.key;
                    const isTabIcon = slot.key === "tabIcon";
                    const previewUrl = isTabIcon && !currentUrl
                      ? siteImagesData.headerLogo || defaultSiteImages.headerLogo
                      : currentUrl;
                    return (
                      <div
                        key={slot.key}
                        className="rounded-2xl border border-slate-200 bg-surface-subtle p-4 flex flex-col justify-between space-y-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="text-sm font-bold text-brand-primary">
                                {slot.label}
                              </h3>
                              <p className="text-[11px] text-slate-500">
                                {slot.location}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                const resetVal = defaultSiteImages[slot.key] || "";
                                setSiteImagesData((prev) => {
                                  const next = { ...prev, [slot.key]: resetVal };
                                  if (slot.key === "heroImage") next.heroSlide1 = resetVal;
                                  if (slot.key === "heroSlide1") next.heroImage = resetVal;
                                  return next;
                                });
                              }}
                              title="Reset to default image"
                              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white border border-transparent hover:border-slate-200 transition-colors"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {slot.helper && (
                            <p className="text-[11px] text-slate-600 bg-white/70 p-2 rounded-lg border border-slate-200/60 leading-relaxed">
                              {slot.helper}
                            </p>
                          )}

                          <div className="relative h-40 w-full rounded-xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center p-3">
                            {slot.key === "headerLogo" ? (
                              <Logo src={currentUrl} className="h-16 w-full max-w-[260px]" />
                            ) : isTabIcon ? (
                              <div className="flex flex-col items-center justify-center gap-1.5 text-center">
                                {previewUrl ? (
                                  <img
                                    src={previewUrl}
                                    alt={slot.label}
                                    className="h-16 w-16 object-contain rounded-lg p-1 border border-slate-200 bg-slate-50"
                                  />
                                ) : (
                                  <div className="h-16 w-16 rounded-lg bg-slate-100 flex items-center justify-center text-xs text-slate-400 font-mono">
                                    Icon
                                  </div>
                                )}
                                {!currentUrl && (
                                  <span className="text-[10px] text-brand-accent font-semibold">
                                    (Auto using Header Logo)
                                  </span>
                                )}
                              </div>
                            ) : previewUrl ? (
                              <Image
                                src={previewUrl}
                                alt={slot.label}
                                fill
                                unoptimized
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 33vw"
                              />
                            ) : (
                              <span className="text-xs text-slate-400">No image set</span>
                            )}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <select
                            value=""
                            onChange={(e) => {
                              if (e.target.value) {
                                const val = e.target.value;
                                setSiteImagesData((prev) => {
                                  const next = { ...prev, [slot.key]: val };
                                  if (slot.key === "heroImage") next.heroSlide1 = val;
                                  if (slot.key === "heroSlide1") next.heroImage = val;
                                  return next;
                                });
                              }
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700"
                          >
                            <option value="">Choose preset image...</option>
                            {PRESET_IMAGE_OPTIONS.filter((p) => p.value).map((opt, i) => (
                              <option key={i} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>

                          <input
                            type="text"
                            value={currentUrl}
                            onChange={(e) => {
                              const val = e.target.value;
                              setSiteImagesData((prev) => {
                                const next = { ...prev, [slot.key]: val };
                                if (slot.key === "heroImage") next.heroSlide1 = val;
                                if (slot.key === "heroSlide1") next.heroImage = val;
                                return next;
                              });
                            }}
                            placeholder={
                              isTabIcon
                                ? "Leave empty to use header logo, or /images/..."
                                : slot.key === "headerLogo"
                                  ? "Leave blank for Vector SVG, or enter path/URL"
                                  : "/images/client/... or https://..."
                            }
                            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-[11px] font-mono text-slate-700"
                          />

                          <div className="flex items-center gap-2">
                            <label className="flex-1 inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-brand-primary text-white text-xs font-bold hover:bg-brand-primary-hover transition-colors cursor-pointer">
                              {isUploading ? (
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                              ) : (
                                <UploadCloud className="w-3.5 h-3.5 text-brand-accent-on-dark" />
                              )}
                              <span>
                                {isUploading ? "Uploading..." : "Replace image"}
                              </span>
                              <input
                                type="file"
                                accept={
                                  slot.key === "headerLogo" || isTabIcon
                                    ? ".svg,.png,.jpg,.jpeg,.webp,image/*"
                                    : "image/jpeg,image/png,image/webp"
                                }
                                className="hidden"
                                disabled={isUploading}
                                onChange={(e) => handleSiteImageUpload(slot.key, e)}
                              />
                            </label>
                            {currentUrl && (
                              <button
                                type="button"
                                onClick={() => {
                                  setSiteImagesData((prev) => {
                                    const next = { ...prev, [slot.key]: "" };
                                    if (slot.key === "heroImage") next.heroSlide1 = "";
                                    if (slot.key === "heroSlide1") next.heroImage = "";
                                    return next;
                                  });
                                }}
                                className="px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 transition-colors"
                              >
                                Remove
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {servicesData.length > 0 && (
                  <div className="border-t border-slate-100 pt-6 space-y-4">
                    <div>
                      <h3 className="text-base font-extrabold text-brand-primary font-heading">
                        Service Page Images (/services/[slug])
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Optional hero right-side image for each service detail page. Falls back to the service&apos;s card image if removed.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                      {servicesData.map((srv, idx) => {
                        const pageImg = srv.pageImage || "";
                        const previewSrc = pageImg || srv.image || "";
                        const slotKey = `service-page-${srv.slug}`;
                        const isUploading = uploadingImageSlot === slotKey;
                        return (
                          <div
                            key={srv.slug}
                            className="rounded-2xl border border-slate-200 bg-surface-subtle p-4 flex flex-col justify-between space-y-3"
                          >
                            <div className="space-y-2">
                              <div>
                                <h4 className="text-sm font-bold text-brand-primary">
                                  {srv.navTitle || srv.title}
                                </h4>
                                <p className="text-[11px] text-slate-500">
                                  Page image ({pageImg ? "Custom" : "Using card image"})
                                </p>
                              </div>
                              <div className="relative h-32 w-full rounded-xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
                                {previewSrc ? (
                                  <Image
                                    src={previewSrc}
                                    alt={srv.navTitle || srv.title}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 25vw"
                                  />
                                ) : (
                                  <span className="text-xs text-slate-400">No image set</span>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-brand-primary text-white text-xs font-bold hover:bg-brand-primary-hover transition-colors cursor-pointer">
                                {isUploading ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <UploadCloud className="w-3.5 h-3.5 text-brand-accent-on-dark" />
                                )}
                                <span>{isUploading ? "Uploading..." : "Replace"}</span>
                                <input
                                  type="file"
                                  accept="image/jpeg,image/png,image/webp"
                                  className="hidden"
                                  disabled={isUploading}
                                  onChange={(e) => handleServicePageImageUpload(idx, e)}
                                />
                              </label>
                              {pageImg && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setServicesData((current) =>
                                      current.map((item, i) =>
                                        i === idx ? { ...item, pageImage: "" } : item
                                      )
                                    );
                                  }}
                                  className="px-3 py-2 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100 transition-colors"
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}
