export default function Footer() {
  return (
    <footer className="rounded border border-cardBorder bg-cardBackground">
      <div className="flex flex-col space-y-3 p-2">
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
    </footer>
  );
}
