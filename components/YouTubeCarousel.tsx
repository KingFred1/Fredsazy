"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Film, Smartphone } from "lucide-react";

type VideoItem = {
  url?: string | null;
  title?: string | null;
  autoplay?: boolean | null;
  muted?: boolean | null;
  controls?: boolean | null;
};

type ValidVideo = VideoItem & { url: string; id: string; isShort: boolean };

function getVideoDetails(url: string) {
  try {
    const parsedUrl = new URL(url);
    const host = parsedUrl.hostname.replace(/^www\./, "");
    let id: string | null = null;
    let isShort = false;

    if (host === "youtu.be") id = parsedUrl.pathname.slice(1).split("/")[0] || null;
    if (["youtube.com", "m.youtube.com", "youtube-nocookie.com"].includes(host)) {
      if (parsedUrl.pathname === "/watch") id = parsedUrl.searchParams.get("v");
      const match = parsedUrl.pathname.match(/^\/(embed|shorts|live)\/([^/?]+)/);
      if (match) {
        id = match[2];
        isShort = match[1] === "shorts";
      }
    }

    return id ? { id, isShort } : null;
  } catch {
    return null;
  }
}

export default function YouTubeCarousel({
  videos,
  label = "Featured videos",
}: {
  videos: VideoItem[];
  label?: string;
}) {
  const validVideos = videos.reduce<ValidVideo[]>((items, video) => {
    if (!video?.url) return items;
    const details = getVideoDetails(video.url);
    if (details) items.push({ ...video, ...details, url: video.url });
    return items;
  }, []);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(5);

  useEffect(() => {
    const updatePageSize = () => {
      const width = window.innerWidth;
      setPageSize(width <= 600 ? 2 : width <= 1100 ? 4 : 5);
    };

    updatePageSize();
    window.addEventListener("resize", updatePageSize);
    return () => window.removeEventListener("resize", updatePageSize);
  }, []);

  const pageCount = Math.ceil(validVideos.length / pageSize);
  useEffect(() => {
    setPage((current) => Math.min(current, Math.max(0, pageCount - 1)));
  }, [pageCount]);

  if (!validVideos.length) return null;

  const visibleVideos = validVideos.slice(page * pageSize, (page + 1) * pageSize);
  const movePage = (direction: number) => setPage((current) => (current + direction + pageCount) % pageCount);

  return (
      <section className="video-carousel" aria-label={label}>
        <div className="video-carousel-heading">
          <div className="min-w-0">
            <p className="video-carousel-eyebrow">{label}</p>
            <h2 className="video-carousel-title">Watch the latest</h2>
          </div>
          {pageCount > 1 && (
            <div className="video-carousel-pagination">
              <span>{page * pageSize + 1}–{Math.min((page + 1) * pageSize, validVideos.length)} of {validVideos.length}</span>
              <button type="button" className="video-carousel-page-arrow" onClick={() => movePage(-1)} aria-label="Previous videos"><ChevronLeft size={17} /></button>
              <button type="button" className="video-carousel-page-arrow" onClick={() => movePage(1)} aria-label="Next videos"><ChevronRight size={17} /></button>
            </div>
          )}
        </div>

        <ul className="video-carousel-grid">
          {visibleVideos.map((video) => (
            <li key={video.url}>
              <article className="video-carousel-card">
                <div className={`video-carousel-player ${video.isShort ? "video-carousel-player-short" : "video-carousel-player-wide"}`}>
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?${new URLSearchParams({
                      autoplay: video.autoplay ? "1" : "0",
                      mute: video.autoplay || video.muted !== false ? "1" : "0",
                      controls: video.controls === false ? "0" : "1",
                      playsinline: "1",
                      rel: "0",
                    }).toString()}`}
                    title={video.title || "YouTube video"}
                    loading={video.autoplay ? "eager" : "lazy"}
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="video-carousel-card-meta">
                  <span className="video-carousel-kind">{video.isShort ? <><Smartphone size={12} /> Short</> : <><Film size={12} /> Video</>}</span>
                  <h3 className="video-carousel-card-title">{video.title || "Watch video"}</h3>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
  );
}
