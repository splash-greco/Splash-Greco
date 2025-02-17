import React from "react";

export default function BannerTelegram() {
  return (
    <div className="border-telegramBorder bg-telegramBackground rounded border p-2">
      <div className="flex items-center justify-between space-x-2">
        <div>
          <p className="font-semibold text-white">
            Unisciti al canale Telegram! 📢 
          </p>
          <p className="text-sm text-white">
            <span>
            Chiedi aiuto, condividi conoscenze e aiuta con le traduzioni in tempo reale.{" "}
            </span>
            <a
              className="font-semibold underline"
              href="https://t.me/+NJaMbLxLqPJhOTA0"
            >
              Entra nel canale!
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
