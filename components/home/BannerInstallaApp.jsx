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
    <div className="rounded border border-installaAppBorder bg-installaAppBackground p-2">
      <div className="mb-2">
        <p className="font-semibold text-white">
          Installa l'app di Splash Greco 📲
        </p>
        <p className="text-white">
          Aggiungi Splash Greco alla schermata home per accedere più
          velocemente!
        </p>
      </div>
      <button
        className={`w-full rounded bg-installaAppBackground p-2 font-semibold text-white`}
        onClick={handleInstallClick}
      >
        Installa app
      </button>
    </div>
  );
}
