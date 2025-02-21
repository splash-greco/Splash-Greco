import Link from "next/link";

export default function BannerDonazione() {
  return (
    <div className="rounded border border-donationBorder bg-donationBackground p-2">
      <div className="flex items-center justify-between space-x-2">
        <div>
          <p className="font-semibold text-white">Supporta Splash Greco ☕️</p>
          <p className="text-sm text-white">
            Hai trovato la tua versione? Considera l'idea di offrirci un caffè!
          </p>
        </div>
        <a
          className="whitespace-nowrap rounded border border-donationBorder bg-donationBackground/100 px-2 py-1 font-semibold text-white shadow-sm text-sm"
          href="https://ko-fi.com/splashgreco"
        >
          Dona 1€
        </a>
      </div>
    </div>
  );
}
