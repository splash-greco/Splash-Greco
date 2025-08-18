import { FaCoffee } from "react-icons/fa";

export default function BannerDonazione() {
  return (
    <div className="rounded border border-donationBorder bg-donationBackground p-2">
      <div className="mb-2">
        <p className="font-semibold text-white">
          Supporta Splash Greco su Ko-fi ☕
        </p>
        <p className="text-white">
          Splash Greco non ha pubblicità e non genera alcun guadagno. Aiutaci a
          mantenere vivo il progetto e a renderlo sempre migliore!
        </p>
      </div>
      <p className="mb-1 text-white">
        💻 Con il tuo supporto possiamo coprire i costi di hosting e sviluppo.
      </p>
      <p className="mb-1 text-white">
        📚 Ogni contributo ci permette di aggiungere nuove versioni e
        funzionalità.
      </p>
      <p className="mb-2 text-white">
        ❤️ Puoi supportarci anche con una piccola offerta a partire da{" "}
        <span className="font-semibold">1€</span>: anche il gesto più semplice
        può fare una grande differenza!
      </p>
      <a
        href="https://ko-fi.com/splashgreco"
        target="_blank"
        rel="noopener noreferrer"
        className="flex cursor-pointer items-center justify-center space-x-2 rounded border border-donationBorder bg-donationBackground/100 p-2 text-center transition-colors hover:bg-donationBackground/80"
      >
        <p className="font-bold text-white">Offrimi un caffè su Ko-fi</p>
        <FaCoffee size={22} fill="#eeeeee" />
      </a>
    </div>
  );
}
