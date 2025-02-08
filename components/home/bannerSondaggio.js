"use client";

import { voteSondaggio } from "@/lib/actions";
import { getErrorToast } from "@/lib/getToast";
import React, { useEffect, useState } from "react";
import Caricamento from "../UI/caricamento";
import { analytics } from "@/app/firebase/config";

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
  const [isLoading, setIsLoading] = useState(true);
  const [visibility, setVisibility] = useState(false);

  async function updateVote(newVote) {
    //Se ha rivotato uguale ritorno
    if (currentVote == newVote) return;

    try {
      await voteSondaggio(newVote, currentVote, "telegram");
    } catch (error) {
      getErrorToast("Errore durante la votazione");
    } finally {
      localStorage.setItem("votoSondaggioTelegram", newVote);
      setCurrentVote(newVote);
      if (analytics) {
        logEvent(analytics, "vote_telegram");
      }
    }
  }

  useEffect(() => {
    if (new Date() < new Date("2025-02-15")) setVisibility(true);

    const votoSondaggioTelegram = localStorage.getItem("votoSondaggioTelegram");
    if (votoSondaggioTelegram) setCurrentVote(votoSondaggioTelegram);

    setIsLoading(false);
  }, []);

  return (
    <>
      {visibility && (
        <div className="rounded border border-donationBorder bg-donationBackground p-2">
          {isLoading && <Caricamento />}
          {!isLoading && (
            <div className="flex-col space-y-2">
              <div>
                <p className="font-semibold text-white">Sondaggio anonimo 👋🏻</p>
                <p className="text-white">
                  Saresti interessato/a ad un canale Telegram totalmente
                  gratuito per scambiarsi versioni ed esercizi di Greco Antico?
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
                Il sondaggio terminerà il 15 Febbraio 2025
              </p>
            </div>
          )}
        </div>
      )}
    </>
  );
}
