import { FaChartBar, FaCoffee } from "react-icons/fa";

export default function BannerFeedback() {
  return (
    <div className="rounded border border-cardBorder bg-cardBackground p-2">
      <div className="mb-2">
        <p className="font-semibold text-white">
          Hai un’idea? Hai trovato un bug? 🚀
        </p>
        <p className="text-white">
          Abbiamo attivato UserJot, un modo semplice e veloce per raccogliere
          suggerimenti e segnalazioni:
        </p>
      </div>
      <p className="mb-1 text-white">
        ✍️ Clicca su Pubblica, scrivi il titolo e invia. Fatto.
      </p>
      <p className="mb-1 text-white">
        👍 Puoi anche votare le richieste degli altri: quelle con più voti
        avranno priorità più alta e verranno completate prima.
      </p>
      <p className="mb-2 text-white">
        Ogni proposta conta, inizia a contribuire al miglioramento di Splash
        Greco!
      </p>
      <a
        href="https://splash-greco.userjot.com/board/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex cursor-pointer items-center justify-center space-x-2 rounded bg-purple/100 p-2 text-center transition-colors hover:bg-purple/80"
      >
        <p className="font-bold text-white">Lascia un feedback</p>
        <FaChartBar size={22} fill="#eeeeee" />
      </a>
    </div>
  );
}
