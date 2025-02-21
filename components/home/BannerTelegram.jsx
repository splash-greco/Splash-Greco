import React from "react";
import { FaTelegram } from "react-icons/fa";

export default function BannerTelegram() {
  return (
    <div className="border-telegramBorder bg-telegramBackground rounded border p-2">
      <div className="mb-2">
        <p className="font-semibold text-white">
          Splash Greco è su Telegram! 🎉
        </p>
        <p className="text-white">
          Ora puoi far parte di una community dedicata allo studio e alla
          traduzione del greco antico!
        </p>
      </div>
      <p className="mb-1 text-white">
        📩 Ricevi in tempo reale le risposte alle tue richieste di traduzione.
      </p>
      <p className="mb-1 text-white">
        🤝 Partecipa alla community e aiuta con le versioni.
      </p>
      <p className="mb-2 text-white">
        ✍️ Più siamo, più sarà facile aiutarci a vicenda con le traduzioni!
      </p>
      <p className="mb-1 text-white">Ci vediamo su Telegram! 🚀</p>
      <a
        href="https://t.me/+NJaMbLxLqPJhOTA0"
        className="bg-telegramBorder flex cursor-pointer items-center justify-center space-x-2 rounded border border-telegramBorder p-2 text-center"
      >
        <p className="font-bold text-white">Unisciti ora al canale</p>
        <FaTelegram size={25} fill="#eeeeee" />
      </a>
    </div>
  );
}
