import React from "react";
import RequestTranslationForm from "./RequestTranslationForm";

export default function RequestTranslationWrapper() {
  return (
    <div className="rounded-lg border border-border bg-surface">
      <div className="border-b border-border p-2">
        <p className="text-center font-semibold text-white">
          Richiedi la tua versione
        </p>
      </div>
      <RequestTranslationForm />
    </div>
  );
}
