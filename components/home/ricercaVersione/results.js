"use client";

import Link from "next/link";
import { useState } from "react";
import { GoSearch } from "react-icons/go";
import { useAutoAnimate } from "@formkit/auto-animate/react";

export default function Results({ versioni }) {
  const [results, setResults] = useState(versioni.slice(0, 50));
  const [parent, enableAnimations] = useAutoAnimate();

  function handleResults(event) {
    setResults(
      versioni.filter((element) =>
        element.titolo
          .toLowerCase()
          .includes(results ? event.target.value.toLowerCase() : ""),
      ),
    );
  }

  return (
    <div className="flex max-h-64 flex-col divide-y-[1px] divide-cardBorder border-cardBorder">
      <div className="flex items-center justify-between bg-cardBackground p-2">
        <input
          onChange={handleResults}
          className="bg-transparent flex-1 text-white outline-none"
          placeholder="Ricerca la tua versione"
        ></input>
        <GoSearch className="fill-white" size={20} />
      </div>
      <div
        ref={parent}
        className="flex flex-col divide-y-[1px] divide-cardBorder overflow-y-scroll"
      >
        {results.length > 0 ? (
          results.slice(0, 50).map((element) => {
            return (
              <Link
                className="p-2"
                key={element.id}
                href={`/${btoa(element.id)}`}
              >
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
    </div>
  );
}
