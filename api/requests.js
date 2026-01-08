"use server";

import { getDatabase } from "@/lib/mongodb";
import { containsNotAllowedWord } from "@/utils/forms";
import z from "zod";

export async function createRequest(formData) {
  try {
    const schema = z.object({
      titolo: z.string().min(1),
      autore: z.string(),
      libro: z.string().min(1),
      email: z.string().email(),
    });

    if (containsNotAllowedWord(formData))
      throw new Error("La richiesta contiene parole vietate.");

    const parsedForm = schema.parse(formData);
    const requestForDB = {
      ...parsedForm,
      date: new Date().toISOString(),
    };

    const db = await getDatabase();

    await db.collection("richieste").insertOne(requestForDB);
  } catch (e) {
    throw new Error(e.message || "Qualcosa non ha funzionato.");
  }
}
