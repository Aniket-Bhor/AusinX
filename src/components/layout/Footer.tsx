import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/content";
import CurrentYear from "@/components/layout/CurrentYear";
import Logo, { BRAND_LOGO_SIZE_CLASS } from "@/components/ui/Logo";

interface ServiceNavItem {
  slug: string;
  navTitle: string;
}

export default function Footer({
  services,
  siteSettings,
  logoUrl,
}: {
  services: ServiceNavItem[];
  siteSettings: SiteSettings;
  logoUrl?: string;
}) {
  return (
    <footer className="border-t border-slate-200 bg-surface-subtle text-slate-600">
      <div className="mx-auto grid md:max-w-[1200px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4 lg:col-span-2">
          <Link href="/" aria-label="AusinX home" className="inline-flex items-center">
            <Logo src={logoUrl} className={BRAND_LOGO_SIZE_CLASS} />
          </Link>
          <p className="max-w-md text-sm leading-7 text-slate-600">Specialist engineering partner delivering complete lifecycle solutions, precision calibration, and responsive maintenance for medical and industrial equipment.</p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold text-brand-primary">Services</h2>
          <ul className="space-y-3 text-sm">
            {services.map(({ slug, navTitle }) => <li key={slug}><Link href={`/services/${slug}`} className="transition-colors hover:text-brand-accent">{navTitle}</Link></li>)}
            <li><Link href="/services" className="font-medium text-brand-accent hover:underline">All services</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold text-brand-primary">Contact Us</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent" /><span>{siteSettings.address.formatted}</span></li>
            <li><a href={`mailto:${siteSettings.publicEmail}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-accent"><Mail className="h-4 w-4 text-brand-accent" />{siteSettings.publicEmail}</a></li>
            {(siteSettings.phones || []).filter((p) => p.display?.trim()).slice(0, 2).map((phone) => (
              <li key={phone.raw || phone.display}>
                <a href={`tel:${phone.raw || phone.display}`} className="inline-flex items-center gap-2.5 transition-colors hover:text-brand-accent">
                  <Phone className="h-4 w-4 text-brand-accent" />
                  {phone.display}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex md:max-w-[1200px] flex-col gap-3 px-4 py-5 text-xs text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between">
          <span>
            © <CurrentYear /> AusinX – All rights reserved | Designed By{" "}
            <a
              href="https://thefifthelements.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-slate-700 hover:text-brand-accent transition-colors"
            >
              thefifthelements.com
            </a>
          </span>
          <div className="flex gap-5"><Link href="/about" className="hover:text-brand-accent">About</Link><Link href="/contact" className="hover:text-brand-accent">Contact</Link><Link href="/privacy" className="hover:text-brand-accent">Privacy policy</Link></div>
        </div>
      </div>
    </footer>
  );
}
