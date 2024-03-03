"use client";

import Link from "next/link";
import { useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoFilterSharp } from "react-icons/io5";

export default function Results({ versioni }) {
  const [ricerca, setRicerca] = useState("");

  function handleRicerca(event) {
    setRicerca(event.target.value);
  }

  const versioniFiltrate = versioni.filter((element) =>
    element.titolo.toLowerCase().includes(ricerca.trim().toLowerCase()),
  );

  return (
    <div className="flex max-h-64 flex-col border-cardBorder">
      <div className="flex items-center divide-x-[1px] divide-cardBorder border-b border-cardBorder bg-cardBackground">
        <div className="flex flex-1 items-center gap-2 p-2">
          <FaMagnifyingGlass className="fill-white" size={18} />
          <input
            onChange={handleRicerca}
            className="flex-1 bg-transparent text-white outline-none"
            placeholder="Ricerca la tua versione"
          ></input>
        </div>
        <div className="flex items-center justify-center gap-2 p-2">
          <p className="font-semibold text-white">{versioniFiltrate.length}</p>
          <IoFilterSharp className="fill-white" size={18}/>
        </div>
      </div>

      <div className="flex flex-col divide-y-[1px] divide-cardBorder overflow-y-scroll">
        {versioniFiltrate.length > 0 ? (
          versioniFiltrate.slice(0, 30).map((element) => {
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
