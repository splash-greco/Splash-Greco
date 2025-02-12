import { getAutori, getVersioni } from "@/lib/versioni";

import { Suspense } from "react";
import Loading from "@/app/loading";
import VersioniResults from "./VersioniResults";

async function GetVersioniResults() {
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

  return <VersioniResults autori={autori} versioni={versioni} />;
}

export default async function RicercaVersioneWrapper() {
  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">
          Trova la tua versione
        </p>
      </div>
      <Suspense fallback={<Loading padding={true} />}>
        <GetVersioniResults />
      </Suspense>
    </div>
  );
}
