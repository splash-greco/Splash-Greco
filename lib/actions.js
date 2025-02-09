"use server";

import { database } from "@/app/firebase/config";
import { ref, runTransaction } from "firebase/database";
import { string, z } from "zod";

export async function createRichiesta(formData) {
  try {
    const schema = z.object({
      titolo: string().min(1),
      autore: string(),
      libro: string().min(1),
      email: string().email(),
    });

    const date = new Date();
    const parsedForm = schema.parse(formData);
    const objectForDB = { ...parsedForm, data: date.getTime() };
    //Invio al database
    const response = await fetch(
      "https://splash-greco-default-rtdb.europe-west1.firebasedatabase.app/richieste.json",
      {
        method: "POST",
        body: JSON.stringify(objectForDB),
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    const data = await response.json();
    if (data) return { error: null };
    else return { error: "Qualcosa non ha funzionato." };
  } catch (e) {
    return { error: "Qualcosa non ha funzionato." };
  }
}
export async function createFeedback(formData) {
  try {
    const schema = z.object({
      nome: string(),
      messaggio: string().min(1),
    });
    const parsedForm = schema.parse(formData);
    //Invio al database
    const response = await fetch(
      "https://splash-greco-default-rtdb.europe-west1.firebasedatabase.app/feedback.json",
      {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          "Content-Type": "application/json",
        },
      },
    );
    const data = await response.json();
    if (data) return { error: null };
    else return { error: "Qualcosa non ha funzionato." };
  } catch (e) {
    return { error: "Qualcosa non ha funzionato." };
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
  } catch (error) {
    console.error("Errore durante il voto: " + error);
  }
}
