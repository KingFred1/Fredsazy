"use client";

import { useEffect, useRef } from "react";

type AdSlotProps = {
  publisherId?: string;
  slotId?: string;
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdSlot({ publisherId, slotId }: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!publisherId || !slotId || !adRef.current) return;

    const scriptId = "google-adsense-script";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = scriptId;
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`;
      document.head.appendChild(script);
    }

    const requestAd = () => {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // AdSense may reject the request when ads are blocked or the slot is not approved.
      }
    };

    if (script.dataset.loaded === "true") {
      requestAd();
    } else {
      script.addEventListener("load", () => {
        script!.dataset.loaded = "true";
        requestAd();
      }, { once: true });
    }
  }, [publisherId, slotId]);

  if (!publisherId || !slotId) return null;

  return (
    <aside className="mx-auto my-6 w-full max-w-5xl" aria-label="Advertisement">
      <p className="mb-2 text-center text-xs uppercase tracking-[0.18em] text-slate-400">Advertisement</p>
      <ins
        ref={adRef}
        className="adsbygoogle block min-h-24 w-full"
        style={{ display: "block" }}
        data-ad-client={publisherId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
