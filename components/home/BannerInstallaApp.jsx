"use client";
import { useEffect, useState } from "react";

export default function BannerInstallaApp() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Verifica se l'app è già installata
    const standalone = window.matchMedia("(display-mode: standalone)").matches;
    setIsStandalone(standalone);

    if (standalone) return;

    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  // Non mostrare il banner se già installata o se non è installabile
  if (isStandalone || !deferredPrompt) {
    return null;
  }

  return (
    <div className="rounded border border-cardBorder bg-cardBackground p-2">
      <div className="mb-2">
        <div className="flex justify-between gap-2">
          <p className="font-semibold text-white">
            Installa l'app di Splash Greco 📲
          </p>
          <div className="h-2 w-2 animate-pulse rounded-full bg-purple" />
        </div>
        <p className="text-white">
          Aggiungi Splash Greco alla schermata home per accedere più
          velocemente!
        </p>
      </div>
      <button
        className="w-full rounded bg-purple p-2 font-semibold text-white transition hover:bg-purple/80"
        onClick={handleInstallClick}
      >
        Installa app
      </button>
    </div>
  );
}
