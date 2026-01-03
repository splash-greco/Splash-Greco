"use client";
import { useEffect, useState } from "react";
import { FaMobileScreen } from "react-icons/fa6";

export default function InstallaAppButton() {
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
  if (isStandalone) {
    return null;
  }

  return (
    <button
      className="flex items-center gap-2 rounded bg-purple p-2 font-semibold text-white transition hover:bg-purple/80"
      onClick={handleInstallClick}
    >
      Installa app
      <FaMobileScreen />
    </button>
  );
}
