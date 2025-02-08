"use client";

import { useEffect } from "react";
import { analytics, logEvent } from "@/app/firebase/config";

const VersioneAnalytics = ({ id, autore, titolo }) => {
  useEffect(() => {
    if (analytics && id) {
      logEvent(analytics, "versione_view", {
        id: id,
        autore: autore,
        titolo: titolo,
      });
    }
  }, [id]);

  return null; // Il componente non deve renderizzare nulla
};

export default VersioneAnalytics;
