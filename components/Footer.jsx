import Link from "next/link";

export default function Footer() {
  return (
    <footer className="flex flex-col gap-4">
      <div className="flex flex-col space-y-3 rounded-lg border border-border bg-surface p-2">
        <div>
          <p className="font-bold text-white">Prodotto da</p>
          <p className="text-white">Splash Greco</p>
        </div>
        <div>
          <p className="font-bold text-white">Contatti</p>
          <a className="text-white" href="mailto:splashgrecoita@gmail.com">
            splashgrecoita@gmail.com
          </a>
        </div>
      </div>
      <div>
        <Link href="/privacy" className="text-sm font-medium text-white">
          Privacy
        </Link>
      </div>
    </footer>
  );
}
