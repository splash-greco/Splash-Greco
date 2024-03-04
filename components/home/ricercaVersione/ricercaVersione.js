import { getAutori, getVersioni } from "@/lib/versioni";

import { Suspense } from "react";
import Caricamento from "../../UI/caricamento";
import Results from "./results";

async function GetResults() {
  const autori = await getAutori();
  const versioni = await getVersioni();

  versioni.sort((a, b) => {
    if (a.titolo > b.titolo) {
      return 1;
    }
    if (a.titolo < b.titolo) {
      return -1;
    }
    return 0;
  });

  return <Results autori={autori} versioni={versioni} />;
}

export default async function RicercaVersione() {
  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">
          Trova la tua versione
        </p>
      </div>
      <Suspense
        fallback={
          <div className="py-4">
            <Caricamento />
          </div>
        }
      >
        <GetResults />
      </Suspense>
    </div>
  );
}
