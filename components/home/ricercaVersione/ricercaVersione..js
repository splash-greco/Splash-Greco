import { getAutori, getVersioni } from "@/lib/versioni";

import { Suspense } from "react";
import Caricamento from "../../UI/caricamento";
import FormRicercaVersione from "./formRicercaVersione";

function CaricamentoVersioni() {
  return (
    <div className="py-4">
      <Caricamento />
    </div>
  );
}

// Necessario per Suspense
async function Results() {
  const autori = await getAutori();
  const versioni = await getVersioni();
  let autoriFixed = [];
  Object.keys(autori).map((element) => {
    if (autori[element].autore !== "Autore Sconosciuto") {
      autoriFixed.push({ value: element, label: autori[element].autore });
    }
  });
  sortArray(autoriFixed);

  let versioniFixed = [];
  Object.keys(versioni).map((element) => {
    versioniFixed.push({
      value: element,
      label: versioni[element].titolo,
      autore: versioni[element].autore,
    });
  });
  sortArray(versioniFixed);

  return <FormRicercaVersione autori={autoriFixed} versioni={versioniFixed} />;
}
function sortArray(vec) {
  vec.sort((a, b) => {
    if (a.label > b.label) {
      return 1;
    }
    if (a.label < b.label) {
      return -1;
    }
    return 0;
  });
}

export default async function RicercaVersione() {
  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">
          Trova la tua versione
        </p>
      </div>
      <Suspense fallback={<CaricamentoVersioni />}>
        <Results />
      </Suspense>
    </div>
  );
}
