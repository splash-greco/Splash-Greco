"use server";

import { getDatabase } from "@/lib/mongodb";

export async function getTranslations() {
  const db = await getDatabase();

  const translations = await db.collection("versioni").find({}).toArray();

  // Ritorno solamente id, autore e titolo
  const normalizedTranslations = translations.map((element) => ({
    id: element._id,
    titolo: element.titolo,
    autore: element.autore,
  }));

  return normalizedTranslations;
}

export async function getTranslation(idVersione) {
  const db = await getDatabase();

  const translation = await db
    .collection("versioni")
    .findOne({ _id: idVersione });

  return translation;
}
