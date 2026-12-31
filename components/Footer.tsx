import Link from "next/link";
import { Github, Twitter, Mail } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";
import { sanityFetch } from "@/sanity/lib/live";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";
import SponsoredLinks from "@/components/SponsoredLinks";

type FooterSettings = {
  siteName?: string;
  footerDescription?: string;
  newsletterTitle?: string;
  newsletterDescription?: string;
  contactEmail?: string;
  githubUrl?: string;
  xUrl?: string;
  sponsoredLinks?: Array<{ title?: string; sponsor?: string; description?: string; url?: string; image?: { asset?: unknown; alt?: string }; placement?: "homepage" | "article" | "footer"; active?: boolean }>;
};

export default async function Footer() {
  const { data } = await sanityFetch({ query: SITE_SETTINGS_QUERY, params: {} });
  const settings = (data || {}) as FooterSettings;
  const siteName = settings.siteName || "Fredsazy";
  const email = settings.contactEmail || "hello@fredsazy.com";

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <SponsoredLinks links={settings.sponsoredLinks} placement="footer" />
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="text-lg font-semibold tracking-tight text-slate-950">{siteName}</Link>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-600">
              {settings.footerDescription || "Thoughtful reporting and practical perspectives on technology, engineering, and the ideas shaping tomorrow."}
            </p>
            <div className="mt-6 flex gap-4">
              {settings.githubUrl && <a href={settings.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-700" aria-label="GitHub"><Github className="size-5" /></a>}
              {settings.xUrl && <a href={settings.xUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-slate-700" aria-label="X"><Twitter className="size-5" /></a>}
              <a href={`mailto:${email}`} className="text-slate-400 hover:text-slate-700" aria-label="Email"><Mail className="size-5" /></a>
            </div>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold text-slate-950">Explore</h2>
            <ul className="mt-4 space-y-3">
              <li><Link href="/" className="text-sm text-slate-600 hover:text-slate-950">Latest stories</Link></li>
              <li><Link href="/authors" className="text-sm text-slate-600 hover:text-slate-950">Authors</Link></li>
              <li><Link href="/about" className="text-sm text-slate-600 hover:text-slate-950">About</Link></li>
              <li><Link href="/contact" className="text-sm text-slate-600 hover:text-slate-950">Contact</Link></li>
            </ul>
          </nav>
          <div>
            <NewsletterSignup
              title={settings.newsletterTitle || "Get the best stories"}
              description={settings.newsletterDescription || "A considered selection of new articles and ideas, delivered occasionally."}
            />
          </div>
        </div>
        <div className="mt-10 border-t border-slate-200 pt-6">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
            <Link href="/privacy" className="hover:text-slate-900">Privacy</Link>
            <Link href="/terms" className="hover:text-slate-900">Terms</Link>
            <Link href="/disclaimer" className="hover:text-slate-900">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
