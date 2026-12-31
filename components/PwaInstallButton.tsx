"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

declare global {
  interface WindowEventMap {
    beforeinstallprompt: InstallPromptEvent;
    appinstalled: Event;
  }
}

export default function PwaInstallButton() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches ||
      ("standalone" in navigator && Boolean((navigator as Navigator & { standalone?: boolean }).standalone));
    setInstalled(standalone);

    const capturePrompt = (event: InstallPromptEvent) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const markInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
      setHelpOpen(false);
    };

    window.addEventListener("beforeinstallprompt", capturePrompt);
    window.addEventListener("appinstalled", markInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", capturePrompt);
      window.removeEventListener("appinstalled", markInstalled);
    };
  }, []);

  if (installed) return null;

  const handleInstall = async () => {
    if (!installPrompt) {
      setHelpOpen((open) => !open);
      return;
    }

    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setInstallPrompt(null);
  };

  return (
    <div className="pwa-install-wrap">
      <button type="button" className="pwa-install-button" onClick={handleInstall} aria-label="Install Fredsazy app">
        <Download size={16} aria-hidden="true" />
        <span>Install app</span>
      </button>
      {helpOpen && (
        <section className="pwa-install-help" aria-label="How to install Fredsazy">
          <button type="button" className="pwa-install-help-close" onClick={() => setHelpOpen(false)} aria-label="Close install instructions">
            <X size={17} />
          </button>
          <h2>Install Fredsazy</h2>
          <p><strong>Chrome on Android:</strong> open the ⋮ menu and choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
          <p><strong>Safari on iPhone/iPad:</strong> tap Share, then <strong>Add to Home Screen</strong>.</p>
          <p>If Chrome doesn’t offer installation yet, visit the site online again later and make sure Chrome is up to date.</p>
        </section>
      )}
    </div>
  );
}
