export default function Footer() {
  return (
    <footer>
      <div className="bg-cardBackground border-cardBorder flex flex-col space-y-3 rounded border  p-2">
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
      <div className="mt-4 flex justify-around gap-4">
        <a
          className="text-sm text-white"
          href="https://splash-greco.it/privacy"
        >
          Privacy
        </a>
        <a className="text-sm text-white" href="">
          Terms of Service
        </a>
      </div>
    </footer>
  );
}
