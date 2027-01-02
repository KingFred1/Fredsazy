import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, Sparkles } from "lucide-react";
import AdSlot from "@/components/AdSlot";
import SearchForm from "@/components/SearchForm";
import StartupCard, { type StartupTypeCard } from "@/components/StartupCard";
import YouTubeCarousel from "@/components/YouTubeCarousel";
import SponsoredLinks from "@/components/SponsoredLinks";
import { formatDate } from "@/lib/utils";
import { urlFor } from "@/sanity/lib/image";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import { SITE_SETTINGS_QUERY, STARTUPS_QUERY, STARTUP_CATEGORIES_QUERY } from "@/sanity/lib/queries";

const defaultTitle = "Deep tech analysis, practical engineering insights, and product strategy.";
const defaultDescription = "Independent perspectives on software, engineering, AI, and the ideas shaping what comes next.";

type SiteSettings = {
  siteName?: string;
  seoTitle?: string;
  seoDescription?: string;
  homeEyebrow?: string;
  homeTitle?: string;
  homeDescription?: string;
  homepageYouTube?: { url?: string; title?: string; autoplay?: boolean; muted?: boolean; controls?: boolean };
  homepageYouTubeVideos?: Array<{ url?: string; title?: string; autoplay?: boolean; muted?: boolean; controls?: boolean }>;
  sponsoredLinks?: Array<{ title?: string; sponsor?: string; description?: string; url?: string; image?: { asset?: unknown; alt?: string }; placement?: "homepage" | "article" | "footer"; active?: boolean }>;
  adsEnabled?: boolean;
  adsensePublisherId?: string;
  homeTopAdSlot?: string;
  feedInlineAdSlot?: string;
  articleAdSlot?: string;
  additionalAdSlots?: Array<{ label?: string; slotId?: string; placement?: "homepage" | "article" }>;
};

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await sanityFetch({ query: SITE_SETTINGS_QUERY, params: {} });
  const settings = (data || {}) as SiteSettings;
  const title = settings.seoTitle || settings.homeTitle || defaultTitle;
  const description = settings.seoDescription || settings.homeDescription || defaultDescription;

  return {
    title,
    description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "https://fredsazy.com/",
      title,
      description,
      siteName: settings.siteName || "Fredsazy",
      images: [{
        url: "https://fredsazy.com/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Fredsazy — thoughtful perspectives on technology and engineering",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@fredsazy",
      site: "@fredsazy",
      images: [{
        url: "https://fredsazy.com/opengraph-image",
        alt: "Fredsazy — thoughtful perspectives on technology and engineering",
      }],
    },
  };
}

export default async function Home({ searchParams }: {
  searchParams: Promise<{ query?: string; category?: string }>;
}) {
  const { query, category } = await searchParams;
  const params = { search: query || null, category: category || null };
  const [postsResult, categoriesResult, settingsResult] = await Promise.all([
    sanityFetch({ query: STARTUPS_QUERY, params }),
    sanityFetch({ query: STARTUP_CATEGORIES_QUERY, params: {} }),
    sanityFetch({ query: SITE_SETTINGS_QUERY, params: {} }),
  ]);
  const posts = (postsResult.data || []) as StartupTypeCard[];
  const settings = (settingsResult.data || {}) as SiteSettings;
  const categories = Array.from(
    new Set(
      ((categoriesResult.data || []) as Array<{ category?: string }>)
        .map((item) => item.category)
        .filter((item): item is string => Boolean(item)),
    ),
  ).slice(0, 10);
  const featured = posts[0];

  return (
    <>
      <section className="editorial-hero">
        <div className="section_container editorial-hero-inner">
          <div className="editorial-intro">
            <p className="editorial-eyebrow"><Sparkles aria-hidden="true" size={15} /> {settings.homeEyebrow || "Ideas for people building what’s next"}</p>
            <h1 className="editorial-title">{settings.homeTitle || defaultTitle}</h1>
            <p className="editorial-description">{settings.homeDescription || defaultDescription}</p>
            <SearchForm query={query} category={category} />
            {categories.length > 0 && (
              <nav className="mt-7" aria-label="Browse by topic">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Explore topics</p>
                <div className="flex flex-wrap gap-2">
                  <Link href={query ? `/?query=${encodeURIComponent(query)}` : "/"} className={`category-chip ${!category ? "category-chip-active" : ""}`}>All topics</Link>
                  {categories.map((item) => (
                    <Link
                      key={item}
                      href={`/?category=${encodeURIComponent(item)}${query ? `&query=${encodeURIComponent(query)}` : ""}`}
                      className={`category-chip ${category === item ? "category-chip-active" : ""}`}
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </nav>
            )}
          </div>

          {featured ? (
            <article className="feature-story">
              <Link href={`/blog/${featured.slug?.current}`} className="feature-story-image-link" aria-label={`Read ${featured.title}`}>
                <Image
                  src={featured.mainImage ? urlFor(featured.mainImage).width(1100).height(760).fit("crop").url() : "/logo.png"}
                  alt={featured.mainImage?.alt || featured.title || "Featured article"}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="feature-story-image"
                />
                <span className="feature-story-label">Editor’s pick</span>
              </Link>
              <div className="feature-story-copy">
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500">
                  {featured.category && <span className="font-semibold text-blue-700">{featured.category}</span>}
                  <span>{formatDate(featured._createdAt)}</span>
                  <span className="inline-flex items-center gap-1"><Clock3 size={14} aria-hidden="true" /> Featured read</span>
                </div>
                <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl">
                  <Link href={`/blog/${featured.slug?.current}`} className="transition hover:text-blue-700">{featured.title}</Link>
                </h2>
                {featured.description && <p className="mt-3 line-clamp-3 leading-7 text-slate-600">{featured.description}</p>}
                <Link href={`/blog/${featured.slug?.current}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-950 hover:text-blue-700">
                  Read the story <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ) : (
            <div className="feature-story feature-story-empty">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">A publication for curious builders</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950">Fresh thinking, grounded in practice.</h2>
              <p className="mt-3 max-w-md leading-7 text-slate-600">New articles will appear here as soon as they are published.</p>
            </div>
          )}
        </div>
      </section>

      {settings.adsEnabled && settings.adsensePublisherId && settings.homeTopAdSlot && (
        <AdSlot publisherId={settings.adsensePublisherId} slotId={settings.homeTopAdSlot} />
      )}

      {settings.adsEnabled && settings.adsensePublisherId && settings.additionalAdSlots?.filter((ad) => ad.placement === "homepage" && ad.slotId).map((ad) => (
        <AdSlot key={ad.slotId} publisherId={settings.adsensePublisherId} slotId={ad.slotId} />
      ))}

      <YouTubeCarousel
        label="Featured videos"
        videos={[
          ...(settings.homepageYouTube ? [settings.homepageYouTube] : []),
          ...(settings.homepageYouTubeVideos || []),
        ]}
      />

      <SponsoredLinks links={settings.sponsoredLinks} placement="homepage" />

      <section className="section_container pt-8" aria-labelledby="latest-stories-title">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">The latest</p>
            <h2 id="latest-stories-title" className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              {query ? `Results for “${query}”` : category ? `${category} stories` : "Ideas worth your time"}
            </h2>
          </div>
          <p className="text-sm text-slate-500">{posts.length} {posts.length === 1 ? "story" : "stories"}</p>
        </div>
        <ul className="grid gap-8 md:gap-9 xl:gap-10 md:grid-cols-2 xl:grid-cols-3">
          {posts.slice(featured ? 1 : 0).length > 0 ? (
            <>
              {posts.slice(featured ? 1 : 0, (featured ? 1 : 0) + 3).map((post, index) => <StartupCard key={post._id} post={post} priority={index === 0} />)}
              {settings.adsEnabled && settings.adsensePublisherId && settings.feedInlineAdSlot && posts.length > 4 && (
                <li className="list-none md:col-span-2 xl:col-span-3">
                  <AdSlot publisherId={settings.adsensePublisherId} slotId={settings.feedInlineAdSlot} />
                </li>
              )}
              {posts.slice((featured ? 1 : 0) + 3).map((post) => <StartupCard key={post._id} post={post} />)}
            </>
          ) : (
            <li className="col-span-full rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-600">
              {featured ? "That’s everything for now. Check back soon for more." : "No articles found. Try another search or topic."}
            </li>
          )}
        </ul>
      </section>
      <SanityLive />
    </>
  );
}
