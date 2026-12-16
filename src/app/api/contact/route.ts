import { NextResponse } from "next/server";
import { z } from "zod";
import emailjs from "@emailjs/nodejs";
import { getAdminDb } from "@/lib/firebase-admin";
import { saveLocalEnquiry, type StoredEnquiry } from "@/lib/local-storage";
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
  EMAILJS_PRIVATE_KEY,
} from "@/lib/emailConfig";

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipSubmissionLog = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipSubmissionLog.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    ipSubmissionLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipSubmissionLog.set(ip, recent);
  return false;
}

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function formatAustralianEasternTime(date: Date): string {
  return new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Sydney",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZoneName: "short",
  }).format(date);
}

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(100, "Full name is too long"),
  organisation: z
    .string()
    .trim()
    .min(2, "Organisation must be at least 2 characters")
    .max(150, "Organisation name is too long"),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address")
    .max(150, "Email is too long"),
  phone: z
    .string()
    .trim()
    .min(6, "Please provide a valid contact phone number")
    .max(40, "Phone number is too long"),
  serviceInterest: z.string().trim().min(1, "Please select a service"),
  message: z
    .string()
    .trim()
    .min(5, "Message must be at least 5 characters")
    .max(3000, "Message cannot exceed 3,000 characters"),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must consent to being contacted regarding this enquiry.",
  }),
  websiteHoneypot: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const json = await request.json();

    // 1. Honeypot check (anti-spam)
    if (
      json &&
      typeof json.websiteHoneypot === "string" &&
      json.websiteHoneypot.trim().length > 0
    ) {
      return NextResponse.json({
        success: true,
        message: "Enquiry received successfully.",
      });
    }

    // 2. Per-IP rate limiting (max 5 submissions per hour)
    const clientIp = getClientIp(request);
    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          success: false,
          error:
            "You have reached the maximum number of enquiries for this hour. Please try again shortly.",
        },
        { status: 429 }
      );
    }

    // 3. Validate with Zod
    const validationResult = contactSchema.safeParse(json);
    if (!validationResult.success) {
      const firstIssue = validationResult.error.issues?.[0];
      const errorMessage = firstIssue?.message || "Invalid input data";
      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    const enquiryRecord: Omit<StoredEnquiry, "id"> = {
      fullName: data.fullName.trim(),
      organisation: data.organisation.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      serviceInterest: data.serviceInterest,
      message: data.message.trim(),
      createdAt: new Date().toISOString(),
      timestamp: Date.now(),
      status: "new",
    };

    // 3. Save to Firebase Realtime Database (or persistent local store if DB credentials not yet in environment)
    const db = getAdminDb();
    let savedToFirebase = false;

    if (db) {
      try {
        const enquiriesRef = db.ref("enquiries");
        const newRef = enquiriesRef.push();
        await newRef.set({
          id: newRef.key,
          ...enquiryRecord,
        });
        savedToFirebase = true;
      } catch (dbError) {
        console.error("[Contact API] Failed to write to Firebase RTDB, saving locally:", dbError);
        saveLocalEnquiry(enquiryRecord);
      }
    } else {
      saveLocalEnquiry(enquiryRecord);
    }

    // 4. Send EmailJS notification (after enquiry is saved)
    const emailJsValues = [
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      EMAILJS_PUBLIC_KEY,
      EMAILJS_PRIVATE_KEY,
    ];
    const isEmailJsConfigured = emailJsValues.every(
      (val) => typeof val === "string" && val.trim().length > 0 && !val.includes("PASTE_")
    );

    if (!isEmailJsConfigured) {
      console.warn("EmailJS not configured");
    } else {
      try {
        const templateParams: Record<string, string> = {
          name: stripLineBreaks(enquiryRecord.fullName) || "-",
          organisation: stripLineBreaks(enquiryRecord.organisation) || "-",
          email: stripLineBreaks(enquiryRecord.email) || "-",
          phone: stripLineBreaks(enquiryRecord.phone) || "-",
          service: stripLineBreaks(enquiryRecord.serviceInterest) || "-",
          message: enquiryRecord.message.trim() || "-",
          submitted_at: formatAustralianEasternTime(new Date()),
        };

        const paramLengths = Object.fromEntries(
          Object.entries(templateParams).map(([k, v]) => [k, v.length])
        );
        console.info("[Contact API] EmailJS templateParams lengths:", paramLengths);

        const emailResponse = await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams,
          {
            publicKey: EMAILJS_PUBLIC_KEY,
            privateKey: EMAILJS_PRIVATE_KEY,
          }
        );

        console.info("[Contact API] EmailJS response:", {
          status: emailResponse?.status,
          text: emailResponse?.text,
        });
      } catch (emailError) {
        const status =
          typeof emailError === "object" &&
          emailError !== null &&
          "status" in emailError
            ? (emailError as { status?: unknown }).status
            : "unknown";
        const reason =
          typeof emailError === "object" &&
          emailError !== null &&
          "text" in emailError
            ? String((emailError as { text?: unknown }).text).slice(0, 120)
            : "Email dispatch failed";
        console.warn("[Contact API] EmailJS send failed:", { status, reason });
      }
    }

    return NextResponse.json({
      success: true,
      savedToFirebase,
      message: "Enquiry received successfully. Our engineering team will be in touch shortly.",
    });
  } catch (error) {
    console.error("[Contact API] Error handling contact form submission:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred while processing your enquiry. Please try calling us directly.",
      },
      { status: 500 }
    );
  }
}
