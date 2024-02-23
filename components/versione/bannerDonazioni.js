import Link from "next/link";

export default function BannerDonazioni() {
  return (
    <div className="border-donationBorder rounded border bg-donationBackground p-2">
      <div className="flex items-center justify-between space-x-2">
        <div>
          <p className="font-semibold text-white">
            <span className="underline">Supporta Splash Greco</span>
            <span> ☕️</span>
          </p>
          <p className="text-sm text-white">
            Hai trovato la tua versione? Considera l'idea di offrirci un caffè!
          </p>
        </div>
        <Link href="https://ko-fi.com/splashgreco">
          <button
            type="button"
            className="border-donationBorder rounded border bg-donationBackground/100 px-2 py-1 shadow-sm"
          >
            <p className="whitespace-nowrap font-semibold text-white">
              Dona 1€
            </p>
          </button>
        </Link>
      </div>
    </div>
  );
}
