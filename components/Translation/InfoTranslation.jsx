import React from "react";

export default function InfoTranslation({ titolo, autore }) {
  return (
    <div>
      <p className="text-center text-lg font-semibold text-white">{titolo}</p>
      <p className="text-center text-sm text-secondary">
        {autore ? autore : "Autore sconosciuto"}
      </p>
    </div>
  );
}
