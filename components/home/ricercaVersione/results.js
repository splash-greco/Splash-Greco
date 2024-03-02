"use client";

import Link from "next/link";
import { useState } from "react";

export default function Results({ versioni }) {
  const [ricerca, setRicerca] = useState(undefined);

  const versioniFiltered = versioni.filter(
    (element) =>
      element.titolo.toLowerCase().includes(ricerca ? ricerca : "") ||
      element.autore.toLowerCase().includes(ricerca),
  );

  function handleRicerca(event) {
    setRicerca(event.target.value.toLowerCase());
  }

  return (
    <div className="flex max-h-64 flex-col divide-y-[1px] divide-cardBorder overflow-y-scroll border-cardBorder">
      <input
        onChange={handleRicerca}
        className="w-full bg-cardBackground p-2 text-white outline-none"
        placeholder="Ricerca per titolo o autore"
      ></input>
      {versioniFiltered.length > 0 ? (
        versioniFiltered
          .slice(0, ricerca ? versioniFiltered.length : 50)
          .map((element) => {
            return (
              <Link key={element.id} href={`/${btoa(element.id)}`} className="p-2">
                <p className="text-sm text-gray">{element.autore}</p>
                <p className="text-white">{element.titolo}</p>
              </Link>
            );
          })
      ) : (
        <div className="p-2">
          <p className="text-white">
            Nessuna versione trovata.
            <br />
            <p>Richiedila gratuitamente dal form in basso!</p>
          </p>
        </div>
      )}
    </div>
  );
}
