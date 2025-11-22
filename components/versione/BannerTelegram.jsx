import React from "react";

export default function BannerTelegram() {
  return (
    <div className="rounded border border-telegramBorder bg-telegramBackground p-2">
      <div className="flex items-center justify-between space-x-2">
        <div>
          <p className="font-semibold text-white">
            Entra nel canale Telegram! 📢
          </p>
          <p className="text-sm text-white">
            Chiedi aiuto, condividi conoscenze e aiuta con le traduzioni in
            tempo reale.
          </p>
        </div>
        <a
          className="whitespace-nowrap rounded border border-telegramBorder bg-telegramBackground/100 px-2 py-1 text-sm font-semibold text-white shadow-sm"
          href="https://t.me/addlist/1sE9l226z2JjOWI0"
        >
          Unisciti
        </a>
      </div>
    </div>
  );
}
