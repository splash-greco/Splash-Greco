"use client";

import { sendTelegramMessage, voteSondaggio } from "@/lib/actions";
import { showToast } from "@/lib/toastUtils";
import React, { useEffect, useState } from "react";
function SceltaPossibile({ text, index, currentVote, onClick }) {
  return (
    <div
      onClick={() => onClick(index)}
      className="relative cursor-pointer rounded-md bg-white/10 shadow-md duration-100 hover:bg-white/20"
      style={{ backgroundColor: currentVote == index ? "#a3b18a90" : "" }}
    >
      <div className="flex justify-between p-2">
        <div className="flex items-center space-x-2">
          <div
            className="h-3 w-3 rounded-full border border-white"
            style={{ backgroundColor: currentVote == index ? "#eeeeee" : "" }}
          />
          <p className="font-bold text-white">{text}</p>
        </div>
      </div>
    </div>
  );
}

export default function BannerSondaggio() {
  const options = ["Si, sono interessato/a ✅", "Non mi interessa ❌"];
  const [currentVote, setCurrentVote] = useState(-1);
  const [visibility, setVisibility] = useState(true);
  const [pending, setPending] = useState(false);

  async function updateVote(newVote) {
    //Se ha rivotato uguale ritorno
    if (pending) return;
    if (currentVote == newVote) return;

    setPending(true);
    const oldVote = currentVote;
    try {
      setCurrentVote(newVote);
      await voteSondaggio(newVote, currentVote, "telegram");
      localStorage.setItem("votoSondaggioTelegram", newVote);
      if (newVote == 0 && newVote == currentVote)
        showToast(
          "Grazie per il tuo voto!\n\nOra passa parola: più persone votano, più il canale diventa realtà!",
          "info",
          "🚀",
        );
    } catch (error) {
      setCurrentVote(oldVote);
      localStorage.setItem("votoSondaggioTelegram", oldVote);
      showToast("Errore durante la votazione", "error");

      return;
    }

    // Invio il messaggio su telegram se il voto è andato a buon fine
    try {
      const message = `📊 Nuovo voto al sondaggio: ${options[newVote]}`;
      await sendTelegramMessage(message);
    } catch (error) {
      console.log(error.message);
    }

    setPending(false);
  }

  useEffect(() => {
    setVisibility(false);
    if (new Date() < new Date("2025-02-20")) setVisibility(true);

    const votoSondaggioTelegram = localStorage.getItem("votoSondaggioTelegram");
    if (votoSondaggioTelegram) setCurrentVote(votoSondaggioTelegram);
  }, []);

  return (
    <>
      {visibility && (
        <div className="rounded border border-donationBorder bg-donationBackground p-2">
          <div className="flex-col space-y-2">
            <div>
              <p className="font-semibold text-white">Sondaggio anonimo 👋🏻</p>
              <p className="text-white">
                Saresti interessat* ad un canale Telegram gratuito per scambiare
                versioni ed esercizi con altri studenti e rimanere aggiornat*
                sulle nuove versioni aggiunte al sito?
              </p>
            </div>
            {options.map((element, index) => {
              return (
                <SceltaPossibile
                  key={index}
                  text={element}
                  index={index}
                  currentVote={currentVote}
                  onClick={updateVote}
                />
              );
            })}
            <p className="text-center text-xs font-semibold text-gray">
              Il sondaggio terminerà il 20 Febbraio 2025
            </p>
          </div>
        </div>
      )}
    </>
  );
}
