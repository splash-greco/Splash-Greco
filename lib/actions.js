"use server";

import { date, string, z } from "zod";

export async function createRichiesta(formData) {
  try {
    const schema = z.object({
      titolo: string().min(1),
      autore: string(),
      libro: string().min(1),
      email: string().email(),
    });
    const parsedForm = schema.parse(formData);
    //Invio al database
    const date = new Date();
    fetch("https://splash-greco-default-rtdb.europe-west1.firebasedatabase.app/richieste.json", {
      method: "POST",
      body: JSON.stringify({...formData, data: date.getTime()}),
      headers: {
        "Content-Type": "application/json",
      },
    });
    return parsedForm;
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
    fetch("https://splash-greco-default-rtdb.europe-west1.firebasedatabase.app/feedback.json", {
      method: "POST",
      body: JSON.stringify(formData),
      headers: {
        "Content-Type": "application/json",
      },
    });
    return parsedForm;
  } catch (e) {
    return { error: "Qualcosa non ha funzionato." };
  }
}
export async function ricercaVersione(formData) {
  try {
    const schema = z.object({
      autore: string().min(1),
      versione: string().min(1),
    });
    const parsedForm = schema.parse(formData);
    return parsedForm;
  } catch (e) {
    return { error: "Qualcosa non ha funzionato" };
  }
}
