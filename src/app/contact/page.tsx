import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { getContactContent, getServices, getSiteImages, getSiteSettings } from "@/lib/content";
import ContactForm from "@/components/contact/ContactForm";
import { PAGE_CONTAINER_CLASS } from "@/components/ui/PageContainer";

export const metadata: Metadata = {
  title: "Contact Us | Biomedical & Industrial Engineering Enquiries",
  description:
    "Contact AusinX Solutions Pty Ltd in Melbourne for medical equipment servicing, installation & commissioning, parts supply, and precision calibration.",
  openGraph: {
    title: "Contact Us | AusinX Solutions Pty Ltd",
    description:
      "Get in touch with our Australian biomedical engineering team or submit an enquiry online.",
    url: "https://www.ausinx.com.au/contact",
  },
};

export default async function ContactPage() {
  const [services, siteSettings, siteImages, contactContent] = await Promise.all([
    getServices(),
    getSiteSettings(),
    getSiteImages(),
    getContactContent(),
  ]);
  return (
    <div className="py-[clamp(48px,calc(38px+2.9167vw),108px)] bg-bg-tint">
      <div className={PAGE_CONTAINER_CLASS}>
        {/* Header */}
        {(contactContent.topBadge.trim() || contactContent.heading.trim() || contactContent.intro.trim()) && (
          <div className="mb-12">
            {contactContent.topBadge.trim() && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface text-brand-primary text-xs font-bold uppercase tracking-wider mb-3 border border-slate-200">
                <ShieldCheck className="w-4 h-4 text-brand-accent" />
                <span>{contactContent.topBadge}</span>
              </div>
            )}
            {contactContent.heading.trim() && (
              <h1 className="text-[clamp(30px,calc(22.8px+1.75vw),64.8px)] font-extrabold text-brand-primary tracking-tight font-heading">
                {contactContent.heading}
              </h1>
            )}
            {contactContent.intro.trim() && (
              <p className={`${contactContent.heading.trim() ? "mt-3 " : ""}max-w-[70ch] text-[clamp(16px,calc(8.55px+0.65625vw),24.3px)] text-slate-600 leading-relaxed`}>
                {contactContent.intro}
              </p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Contact Form with Suspense for URL query params */}
          <div id="support" className="scroll-mt-28 lg:col-span-7">
            <Suspense
              fallback={
                <div className="bg-surface rounded-3xl p-10 border border-slate-200 text-center text-slate-500 text-sm">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm
                services={services.map(({ slug, navTitle, contactValue }) => ({
                  slug,
                  navTitle,
                  contactValue: contactValue || navTitle,
                }))}
                contactContent={contactContent}
              />
            </Suspense>
          </div>

          {/* Right Column: Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-surface text-brand-primary shadow-sm">
              <div className="relative h-44 sm:h-52">
                <Image src={siteImages.contactImage} alt="AusinX engineering technical support desk and telemetry operations" fill unoptimized className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" />
              </div>
              <div className="space-y-6 p-6 sm:p-8">
                {contactContent.cardHeading.trim() && (
                  <div className="border-b border-slate-200 pb-3">
                    <h2 className="text-xl font-bold font-heading">
                      {contactContent.cardHeading}
                    </h2>
                  </div>
                )}

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-accent-bright shrink-0 mt-0.5" />
                    <div>
                      {contactContent.addressLabel.trim() && (
                        <strong className="block text-brand-primary">{contactContent.addressLabel}</strong>
                      )}
                      <span className="text-slate-600">
                        {siteSettings.address.formatted}
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-brand-accent-bright shrink-0 mt-0.5" />
                    <div>
                      {contactContent.emailLabel.trim() && (
                        <strong className="block text-brand-primary">{contactContent.emailLabel}</strong>
                      )}
                      <a
                        href={`mailto:${siteSettings.publicEmail}`}
                        className="text-slate-600 hover:text-brand-accent-hover transition-colors font-medium"
                      >
                        {siteSettings.publicEmail}
                      </a>
                    </div>
                  </li>

                  {(siteSettings.phones || []).some((p) => p.display?.trim()) && (
                    <li className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-brand-accent-bright shrink-0 mt-0.5" />
                      <div>
                        {contactContent.phoneLabel.trim() && (
                          <strong className="block text-brand-primary">{contactContent.phoneLabel}</strong>
                        )}
                        <div className="space-y-1.5 mt-1 font-medium">
                          {(siteSettings.phones || [])
                            .filter((p) => p.display?.trim())
                            .map((p) => (
                              <a
                                key={p.raw || p.display}
                                href={`tel:${p.raw || p.display}`}
                                className="block text-slate-600 hover:text-brand-accent-hover transition-colors"
                              >
                                {p.display}
                              </a>
                            ))}
                        </div>
                      </div>
                    </li>
                  )}

                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-brand-accent-bright shrink-0 mt-0.5" />
                    <div>
                      {contactContent.hoursLabel.trim() && (
                        <strong className="block text-brand-primary">{contactContent.hoursLabel}</strong>
                      )}
                      <span className="text-slate-600">
                        {siteSettings.businessHours}
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
