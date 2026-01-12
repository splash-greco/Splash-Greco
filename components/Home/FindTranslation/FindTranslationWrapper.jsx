import { Suspense } from "react";
import Loading from "@/app/loading";
import TranslationResults from "./TranslationResults";
import { getTranslations } from "@/api/translations";

async function GetTranslationResults() {
  const translations = await getTranslations();

  translations.sort((a, b) => {
    if (a.titolo > b.titolo) {
      return 1;
    }
    if (a.titolo < b.titolo) {
      return -1;
    }
    return 0;
  });

  return <TranslationResults translations={translations} />;
}

export default async function FindTranslationWrapper() {
  return (
    <div className="rounded-lg border border-border bg-surface">
      <div className="border-b border-border p-2">
        <p className="text-center font-semibold text-white">
          Trova la tua versione
        </p>
      </div>
      <Suspense fallback={<Loading padding={true} />}>
        <GetTranslationResults />
      </Suspense>
    </div>
  );
}
