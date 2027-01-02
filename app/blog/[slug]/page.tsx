import { client } from "@/sanity/lib/client";
import { SITE_SETTINGS_QUERY, STARTUP_BY_SLUG_QUERY, STARTUPS_BY_CATEGORY_QUERY } from "@/sanity/lib/queries";
import type { SITE_SETTINGS_QUERYResult, STARTUP_BY_SLUG_QUERYResult } from "@/sanity/types";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { formatDate } from "@/lib/utils";
import markdownit from 'markdown-it';
import hljs from 'highlight.js';
import 'highlight.js/styles/atom-one-dark.css';
import View from "@/components/View";
import StartupCard from "@/components/StartupCard";
import CodeBlockEnhancer from "@/components/CodeBlockEnhancer";
import ShareButtons from "@/components/ShareButtons";
import YouTubeCarousel from "../../../components/YouTubeCarousel";
import AdSlot from "@/components/AdSlot";
import SponsoredLinks from "@/components/SponsoredLinks";

export const revalidate = 300;

const markdownUtils = markdownit().utils;
const md = markdownit({ 
  html: true, 
  linkify: true,
  highlight: (code: string, lang: string): string => {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return `<pre class="hljs"><code class="language-${lang}">${hljs.highlight(code, { language: lang, ignoreIllegals: true }).value}</code></pre>`;
      } catch (err) {
        console.error('Highlight error:', err);
      }
    }
    return `<pre class="hljs"><code>${markdownUtils.escapeHtml(code)}</code></pre>`;
  }
});

const WORDS_PER_MINUTE = 200;

const getReadingTime = (text?: string | null) => {
  const words = text?.trim().split(/\s+/).filter(Boolean).length ?? 0;
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
};

const getYouTubeVideoId = (value?: string) => {
  if (!value) return null;
  try {
    const parsedUrl = new URL(value);
    const host = parsedUrl.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return parsedUrl.pathname.slice(1).split("/")[0] || null;
    if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
      if (parsedUrl.pathname === "/watch") return parsedUrl.searchParams.get("v");
      return parsedUrl.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] || null;
    }
  } catch {
    return null;
  }
  return null;
};


// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ slug: string | string[] }> }) {
  const resolvedParams = await params;
  const rawSlug = Array.isArray(resolvedParams.slug) ? resolvedParams.slug[0] : resolvedParams.slug;
  const slug = rawSlug ? decodeURIComponent(rawSlug) : rawSlug;

  const post = await client.fetch(STARTUP_BY_SLUG_QUERY, { slug }) as STARTUP_BY_SLUG_QUERYResult;
  
  if (!post) {
    return {
      title: "Post Not Found | Fredsazy",
      description: "The requested article could not be found.",
      robots: { index: false, follow: true },
    };
  }

  const seoTitle = post.seoTitle || post.title;
  const seoDescription = post.seoDescription || post.description?.slice(0, 160) || `Read ${post.title} on Fredsazy.`;
  const baseUrl = "https://fredsazy.com";
  const postUrl = `${baseUrl}/blog/${slug}`;
  const imageUrl = post.mainImage?.asset 
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : `${baseUrl}/opengraph-image`;

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: [post.category, ...(post.tags || []), "software development", "DevOps", "technology", "programming"],
    authors: [{ name: post.author?.name || "Iria Fredrick Victor (Fredsazy)", url: `${baseUrl}/author/${post.author?._id}` }],
    creator: "Iria Fredrick Victor (Fredsazy)",
    publisher: "Fredsazy",
    formatDetection: { email: false, address: false, telephone: false },
    
    // Open Graph (Facebook, LinkedIn)
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      url: postUrl,
      siteName: "Fredsazy",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
      locale: "en_US",
      type: "article",
      publishedTime: post._createdAt,
      modifiedTime: post._updatedAt,
      authors: [post.author?.name || "Iria Fredrick Victor (Fredsazy)"],
      tags: [post.category, "Technology", "Business", "Software Development"],
    },
    
    // Twitter Card
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [{ url: imageUrl, alt: post.mainImage?.alt || post.title || "Fredsazy article" }],
      creator: "@fredsazy",
      site: "@fredsazy",
    },
    
    // Canonical URL
    alternates: {
      canonical: postUrl,
    },
    
    // Robots
    robots: {
      index: !post.noIndex,
      follow: true,
      googleBot: {
        index: !post.noIndex,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    
    // Verification (add your codes)
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      // yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
      // me: process.env.NEXT_PUBLIC_ME_VERIFICATION,
    },
    
    // Category
    category: post.category,
    
    // Additional
    appleWebApp: {
      title: "Fredsazy",
      statusBarStyle: "black-translucent",
    },
    applicationName: "Fredsazy",
    referrer: "origin-when-cross-origin",
    manifest: "/manifest.webmanifest",
    
    // Bookmark and RSS
    other: {
      "article:published_time": post._createdAt,
      "article:modified_time": post._updatedAt,
      "article:author": post.author?.name || "Iria Fredrick Victor (Fredsazy)",
      "article:tag": post.category,
      "og:image:alt": post.title,
      "og:locale": "en_US",
      "og:type": "article",
      "og:site_name": "Fredsazy",
    },
  };
}

// JSON-LD structured data for rich snippets
function generateStructuredData(post: any, url: string, imageUrl: string) {
  const videos = [post.youtubeVideo, ...(post.youtubeVideos || [])]
    .filter((video) => getYouTubeVideoId(video?.url))
    .map((video) => {
      const videoId = getYouTubeVideoId(video.url);
      return {
        "@type": "VideoObject",
        name: video.title || post.title,
        description: post.description,
        embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
        thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
        uploadDate: post._createdAt,
      };
    });

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": post.title,
    "description": post.description,
    "author": {
      "@type": "Person",
      "name": post.author?.name || "Iria Fredrick Victor (Fredsazy)",
      "url": `https://fredsazy.com/author/${post.author?._id}`,
      "sameAs": [
        "https://twitter.com/fredsazy",
        "https://linkedin.com/in/fredsazy",
        "https://github.com/fredsazy",
      ],
    },
    "publisher": {
      "@type": "Organization",
      "name": "Fredsazy",
      "logo": {
        "@type": "ImageObject",
        "url": "https://fredsazy.com/logo.png",
      },
    },
    "datePublished": post._createdAt,
    "dateModified": post._updatedAt,
    "mainEntityOfPage": url,
    "image": imageUrl,
    "articleSection": post.category,
    "keywords": `${post.category}, software development, DevOps, technology, business`,
    "wordCount": post.pitch?.split(/\s+/).length || 0,
    "timeRequired": `PT${getReadingTime(post.pitch)}M`,
    "inLanguage": "en-US",
    "isAccessibleForFree": true,
    ...(videos.length ? { video: videos } : {}),
  };
}

export const experimental_ppr = true;

const page = async ({ params }: { params: Promise<{ slug: string | string[] }> }) => {
  const resolvedParams = await params;
  const rawSlug = Array.isArray(resolvedParams.slug) ? resolvedParams.slug[0] : resolvedParams.slug;
  const slug = rawSlug ? decodeURIComponent(rawSlug) : rawSlug;

  const post = await client.fetch(STARTUP_BY_SLUG_QUERY, { slug }) as STARTUP_BY_SLUG_QUERYResult;

  if (!post) return notFound();

  const readingTime = getReadingTime(post.pitch || post.description);
  const parsedContent = md.render(post?.pitch || '');
  const relatedPosts = await client.fetch(STARTUPS_BY_CATEGORY_QUERY, {
    category: post.category,
    id: post._id,
  });
  const siteSettings = await client.fetch(SITE_SETTINGS_QUERY, {}) as SITE_SETTINGS_QUERYResult;

  const baseUrl = "https://fredsazy.com";
  const postUrl = `${baseUrl}/blog/${slug}`;
  const imageUrl = post.mainImage?.asset 
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : `${baseUrl}/opengraph-image`;
  
  const structuredData = generateStructuredData(post, postUrl, imageUrl);

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      {/* Additional meta tags for Bing verification and SEO */}
      <meta name="bingbot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
      
      <article className="section_container py-8">
        <div className="mx-auto max-w-4xl">
          <header className="mb-8">
            <div className="mb-4 flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <Link
                  href={`/author/${post.author?._id}`}
                  className="flex items-center gap-3 group"
                >
                  <Image
                    src={post.author?.image ? urlFor(post.author.image).width(96).height(96).fit("crop").url() : "/logo.png"}
                    alt={post.author?.name || "Author avatar"}
                    width={48}
                    height={48}
                    sizes="48px"
                    className="rounded-full ring-2 ring-transparent group-hover:ring-blue-500 transition-all"
                  />
                  <div>
                    <p className="font-semibold text-slate-950 group-hover:text-blue-600 transition-colors">
                      {post.author?.name}
                    </p>
                    <p className="text-sm text-slate-500">@{post.author?.username || "fredsazy"}</p>
                  </div>
                </Link>
                <span className="text-slate-400">•</span>
                <time className="text-sm text-slate-500" dateTime={post._createdAt}>
                  {formatDate(post._createdAt)}
                </time>
              </div>
              
              {/* Share Buttons - NOW USING IMPORTED COMPONENT */}
              <ShareButtons url={postUrl} title={post.title || "Fredsazy article"} />
            </div>
            
            <h1 className="text-2xl  md:font-extrabold font-bold tracking-tight text-slate-950 sm:text-5xl">
              {post.title}
            </h1>
            
            <p className="mt-4 text-xl leading-8 text-slate-600">{post.description}</p>
            
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <span className="font-medium">{readingTime}</span> min read
              </span>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1">
                {/* <EyeIcon className="size-4" /> */}
                <Suspense fallback={<span>...</span>}>
                  <View id={post._id} />
                </Suspense>
                {/* <span>views</span> */}
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                {post.category}
              </span>
            </div>
          </header>

          <figure className="mb-8">
            <Image
              src={imageUrl}
              alt={post.mainImage?.alt || post.title || "Article image"}
              priority
              className="w-full rounded-2xl object-cover"
              width={1200}
              height={630}
              sizes="(max-width: 896px) 100vw, 896px"
            />
            {post.mainImage?.caption && (
              <figcaption className="mt-2 text-center text-sm text-slate-500">
                {post.mainImage.caption}
              </figcaption>
            )}
          </figure>

          {siteSettings?.adsEnabled && siteSettings?.adsensePublisherId && siteSettings?.articleAdSlot && (
            <AdSlot publisherId={siteSettings.adsensePublisherId} slotId={siteSettings.articleAdSlot} />
          )}
          {siteSettings?.adsEnabled && siteSettings?.adsensePublisherId && siteSettings?.additionalAdSlots?.filter((ad) => ad.placement === "article" && Boolean(ad.slotId)).map((ad) => (
            <AdSlot key={ad._key} publisherId={siteSettings.adsensePublisherId || undefined} slotId={ad.slotId || undefined} />
          ))}

          <SponsoredLinks links={siteSettings?.sponsoredLinks} placement="article" />

          <YouTubeCarousel
            label="In this article"
            videos={[
              ...(post.youtubeVideo ? [post.youtubeVideo] : []),
              ...(post.youtubeVideos || []),
            ]}
          />

          <div className="prose prose-slate max-w-none prose-headings:text-slate-950 prose-p:text-slate-700 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-950 prose-code:text-slate-900 prose-code:bg-slate-100 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-transparent prose-pre:p-0 prose-pre:m-0 prose-blockquote:border-l-4 prose-blockquote:border-slate-300 prose-blockquote:pl-4 prose-blockquote:italic">
            {parsedContent ? (
              <div dangerouslySetInnerHTML={{ __html: parsedContent }} />
            ) : (
              <p className="text-slate-600">No content available.</p>
            )}
          </div>

          <CodeBlockEnhancer />

          <hr className="my-12 border-slate-200" />

          {/* Tags section for SEO */}
          {post.tags && post.tags.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-slate-500 mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag: string) => (
                  <Link
                    key={tag}
                    href={`/?query=${encodeURIComponent(tag)}`}
                    className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm rounded-full transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Author bio section */}
          <div className="mt-8 p-6 bg-slate-50 rounded-2xl">
            <div className="flex items-start gap-4">
              <Image
                src={post.author?.image ? urlFor(post.author.image).width(128).height(128).fit("crop").url() : "/logo.png"}
                alt={post.author?.name || "Author"}
                width={64}
                height={64}
                sizes="64px"
                className="rounded-full"
              />
              <div>
                <h3 className="font-semibold text-slate-950">
                  {post.author?.name || "Iria Fredrick Victor (Fredsazy)"}
                </h3>
                <p className="text-sm text-slate-500 mb-2 line-clamp-3">
                  {post.author?.bio || "Software developer, DevOps engineer, and entrepreneur. Building technology and documenting everything."}
                </p>
                <div className="flex gap-3">
                  {post.author?.twitter && (
                    <a href={`https://twitter.com/${post.author.twitter}`} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-600">
                      Twitter
                    </a>
                  )}
                  {post.author?.github && (
                    <a href={`https://github.com/${post.author.github}`} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-600">
                      GitHub
                    </a>
                  )}
                  {post.author?.linkedin && (
                    <a href={`https://linkedin.com/in/${post.author.linkedin}`} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-blue-600">
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Share section at bottom */}
          <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between flex-wrap gap-4">
            <p className="text-sm text-slate-500">Share this article:</p>
            <ShareButtons url={postUrl} title={post.title || "Fredsazy article"} />
          </div>
        </div>

        {relatedPosts?.length ? (
          <section className="mt-16 rounded-3xl md:border border-slate-200 md:bg-slate-50 md:p-8">
            <div className="mb-8 flex items-center justify-between gap-4 flex-wrap">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-600">
                  Related posts
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-950">
                  More from {post.category}
                </h2>
              </div>
              <Link
                href={`/?category=${encodeURIComponent(post.category || "")}`}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                View all →
              </Link>
            </div>
            <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedPosts.map((item: any) => (
                <StartupCard key={item._id} post={item} />
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </>
  );
};

export default page;