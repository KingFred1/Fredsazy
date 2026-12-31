import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";

type SponsoredLink = {
  title?: string | null;
  sponsor?: string | null;
  description?: string | null;
  url?: string | null;
  image?: { asset?: unknown; alt?: string | null } | null;
  placement?: "homepage" | "article" | "footer" | null;
  active?: boolean | null;
};

type ValidSponsoredLink = SponsoredLink & { title: string; url: string };

export default function SponsoredLinks({
  links,
  placement,
}: {
  links?: Array<SponsoredLink | null> | null;
  placement: NonNullable<SponsoredLink["placement"]>;
}) {
  const visibleLinks = (links || []).filter(
    (link): link is ValidSponsoredLink => Boolean(link && link.active !== false && link.placement === placement && link.title && link.url),
  );

  if (!visibleLinks.length) return null;

  return (
    <section className="mx-auto my-5 w-full max-w-7xl px-4 md:px-6" aria-label="Sponsored links">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Sponsored</h2>
        <span className="text-xs text-slate-400">Paid promotion</span>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visibleLinks.map((link, index) => {
          const imageUrl = link.image?.asset ? urlFor(link.image as never).width(600).height(360).fit("crop").url() : null;
          return (
            <li key={`${link.url}-${index}`}>
              <a
                href={link.url}
                target="_blank"
                rel="sponsored nofollow noopener noreferrer"
                className="group flex h-full gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-md"
              >
                {imageUrl && (
                  <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <Image src={imageUrl} alt={link.image?.alt || ""} fill sizes="96px" className="object-cover" />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  {link.sponsor && <p className="text-xs font-medium text-slate-500">{link.sponsor}</p>}
                  <h3 className="mt-1 flex items-start justify-between gap-2 font-semibold leading-snug text-slate-900 group-hover:text-blue-700">
                    <span>{link.title}</span><ArrowUpRight size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                  </h3>
                  {link.description && <p className="mt-1 line-clamp-2 text-sm leading-5 text-slate-600">{link.description}</p>}
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
