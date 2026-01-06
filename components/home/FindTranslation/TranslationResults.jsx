"use client";

import Link from "next/link";
import { useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { MdLibraryBooks } from "react-icons/md";

export default function TranslationResults({ versioni }) {
  const [results, setResults] = useState(versioni);

  function handleSearch(event) {
    let resultsFiltered = versioni;
    resultsFiltered = resultsFiltered.filter((element) =>
      element.titolo
        .toLowerCase()
        .includes(event.target.value.trim().toLowerCase()),
    );

    setResults(resultsFiltered);
  }

  return (
    <div className="flex flex-col border-border">
      <div className="flex items-center divide-x-[1px] divide-border border-b border-border bg-transparent">
        <div className="flex flex-1 items-center gap-2 p-2">
          <FaMagnifyingGlass className="fill-white" size={18} />
          <input
            onChange={handleSearch}
            className="flex-1 bg-transparent text-white outline-none"
            placeholder="Ricerca la tua versione"
          ></input>
        </div>
        <div className="flex items-center justify-center gap-2 p-2">
          <p className="font-semibold text-white text-sm">{results.length}</p>
          <MdLibraryBooks className="fill-white" size={16} />
        </div>
      </div>
      <div className="flex max-h-52 flex-col divide-y-[1px] divide-border overflow-y-scroll">
        {results.length > 0 ? (
          results.slice(0, 50).map((element) => {
            return (
              <Link
                className="p-2 hover:bg-border transition-colors"
                key={element.id}
                href={`/${btoa(element.id)}`}
              >
                <p className="text-sm text-secondary">
                  {element.autore ? element.autore : "Autore sconosciuto"}
                  {element.libro && ", " + element.libro}
                </p>
                <p className="text-white">{element.titolo}</p>
              </Link>
            );
          })
        ) : (
          <div className="p-2">
            <p className="text-center text-white">
              Nessuna versione trovata, prova a richiederla!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
