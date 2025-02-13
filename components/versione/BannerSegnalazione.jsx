import React from "react";

export default function BannerSegnalazione({ titolo, autore, libro }) {
  const email = "splashgrecoita@gmail.com";
  const subject = encodeURIComponent(`🛠 Segnalazione errore traduzione`);
  const body = encodeURIComponent(
    `Ho notato un errore nella seguente traduzione:\n\nTitolo: ${titolo}\nAutore: ${autore || "Autore sconosciuto"}\n Libro: ${libro || "Non specificato"}\n\nQuesta è la correzione che suggerisco:`,
  );

  return (
    <div className="border-reportBorder bg-reportBackground rounded border p-2">
      <div className="flex items-center justify-between space-x-2">
        <div>
          <p className="font-semibold text-white">
            <span className="underline">La traduzione non è corretta?</span>
            <span> 🛠</span>
          </p>
          <p className="text-sm text-white">
            <span>
              Se hai trovato un errore nella traduzione, segnalacelo via email{" "}
            </span>
            <a
              className="font-semibold underline"
              href={`mailto:${email}?subject=${subject}&body=${body}`}
            >
              cliccando qui!
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
