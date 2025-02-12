import React from "react";

export default function VersioneInfo({ titolo, autore, libro }) {
  return (
    <div>
      <p className="text-center text-lg font-semibold text-white">{titolo}</p>
      <p className="text-center text-sm text-gray">
        {autore ? autore : "Autore sconosciuto"}
        {libro && ", " + libro}
      </p>
    </div>
  );
}
