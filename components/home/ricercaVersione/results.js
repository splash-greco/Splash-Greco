"use client";

import Link from "next/link";
import { useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoFilterSharp } from "react-icons/io5";
import Filter from "./filters";
import _ from "lodash";

export default function Results({ autori, versioni }) {
  const [results, setResults] = useState(versioni);

  const [filtersShow, setFiltersShow] = useState(false);

  const filterInitialState = {
    ricerca: "",
    autore: "",
    versioneGreca: false,
  };
  const [filters, setFilters] = useState(filterInitialState);

  function handleRicerca(event) {
    handleFilters({
      ...filters,
      ricerca: event.target.value.trim().toLowerCase(),
    });
  }

  function handleFiltersShow() {
    setFiltersShow((prevState) => !prevState);
  }

  function handleFilters(filtersEdited) {
    let resultsFiltered = versioni;

    resultsFiltered = resultsFiltered.filter((element) =>
      element.titolo.toLowerCase().includes(filtersEdited.ricerca),
    );

    if (filtersEdited.autore) {
      resultsFiltered = resultsFiltered.filter(
        (element) => element.autore === filtersEdited.autore,
      );
    }
    if (filtersEdited.versioneGreca) {
      resultsFiltered = resultsFiltered.filter(
        (element) => element.versioneGreca,
      );
    }

    setFilters(filtersEdited);
    setResults(resultsFiltered);
  }

  return (
    <div className="flex flex-col border-cardBorder">
      <div className="flex items-center divide-x-[1px] divide-cardBorder border-b border-cardBorder bg-cardBackground">
        <div className="flex flex-1 items-center gap-2 p-2">
          <FaMagnifyingGlass className="fill-white" size={18} />
          <input
            onChange={handleRicerca}
            className="flex-1 bg-transparent text-white outline-none"
            placeholder="Ricerca la tua versione"
          ></input>
        </div>
        <div
          onClick={handleFiltersShow}
          className={`flex cursor-pointer items-center justify-center gap-2 p-2 ${!_.isEqual(filters, filterInitialState) && "bg-purple"}`}
        >
          <p className="font-semibold text-white">{results.length}</p>
          <IoFilterSharp className="fill-white" size={18} />
        </div>
      </div>
      {filtersShow && (
        <Filter
          autori={autori}
          filters={filters}
          handleFilters={handleFilters}
        />
      )}
      <div className="flex max-h-52 flex-col divide-y-[1px] divide-cardBorder overflow-y-scroll">
        {results.length > 0 ? (
          results.slice(0, 50).map((element) => {
            return (
              <Link
                className="p-2"
                key={element.id}
                href={`/${btoa(element.id)}`}
              >
                <p className="text-sm text-gray">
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
