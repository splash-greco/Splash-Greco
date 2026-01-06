export default function SupportBanner() {
  return (
    <div className="rounded-lg border border-success bg-successMuted p-2">
      <div className="flex items-center justify-between space-x-2">
        <div>
          <p className="font-semibold text-white">Supporta Splash Greco ☕️</p>
          <p className="text-sm text-white">
            Hai trovato la tua versione? Supporta il progetto con una piccola
            donazione!
          </p>
        </div>
        <a
          className="whitespace-nowrap rounded bg-success px-2 py-1 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-success/80"
          href="https://ko-fi.com/splashgreco"
        >
          Dona 1€
        </a>
      </div>
    </div>
  );
}
