"use server";

import { database } from "@/lib/firebaseConfig";
import { z } from "zod";
import { format } from "@formkit/tempo";
import { getDatabase, push, ref, runTransaction, set } from "firebase/database";

export async function createRichiesta(formData) {
  try {
    const schema = z.object({
      titolo: z.string().min(1),
      autore: z.string(),
      libro: z.string().min(1),
      email: z.string().email(),
    });

    const parsedForm = schema.parse(formData);
    const richiestaForDB = {
      ...parsedForm,
      data: format(new Date()),
    };

    const db = getDatabase();
    const richiesteRef = ref(db, "richieste");

    const newRichiestaRef = push(richiesteRef);
    await set(newRichiestaRef, richiestaForDB);
  } catch (e) {
    console.error(e);
    throw new Error("Qualcosa non ha funzionato.");
  }
}

export async function voteSondaggio(newVote, currentVote, sondaggio) {
  const field = ["votes_true", "votes_false"];

  try {
    //Se aveva già votato devo prima rimuovere il suo voto
    if (currentVote != -1) {
      await runTransaction(
        ref(database, `sondaggi/${sondaggio}/${field[currentVote]}`),
        (currentValue) => {
          if (currentValue > 0) return currentValue - 1;
          return 0;
        },
      );
    }

    await runTransaction(
      ref(database, `sondaggi/${sondaggio}/${field[newVote]}`),
      (currentValue) => {
        return (currentValue || 0) + 1;
      },
    );
    console.log("Votato");
  } catch (error) {
    console.error("Errore durante il voto: " + error);
  }
}
