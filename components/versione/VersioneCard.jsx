export default function VersioneCard({ label, versione, reportObject }) {
  const email = "splashgrecoita@gmail.com";
  const subject = encodeURIComponent(`🛠 Segnalazione errore traduzione`);
  const body = encodeURIComponent(
    `Ho notato un errore nella seguente traduzione:\n\nTitolo: ${reportObject.titolo}\nAutore: ${reportObject.autore || "Autore sconosciuto"}\n Libro: ${reportObject.libro || "Non specificato"}\n\nQuesta è la correzione che suggerisco:`,
  );

  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="flex items-center justify-between border-b border-cardBorder p-2">
        <p className="font-semibold text-white">{label}</p>
        <a
          className="cursor-pointer rounded border border-purple bg-purple/80 p-1 text-xs font-semibold text-white"
          href={`mailto:${email}?subject=${subject}&body=${body}`}
        >
          Segnala errore
        </a>
      </div>
      <div className="p-2">
        <p className="text-white">{versione}</p>
      </div>
    </div>
  );
}
