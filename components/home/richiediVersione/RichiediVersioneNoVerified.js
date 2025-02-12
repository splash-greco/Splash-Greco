import { triggerVerificationEmail } from "@/lib/auth";
import { getErrorToast, getIconToast } from "@/lib/getToast";
import Image from "next/image";
import React from "react";

export default function RichiediVersioneNoVerified() {
  async function sendEmail() {
    try {
      await triggerVerificationEmail();
      getIconToast(
        "Ti abbiamo inviato una email di verifica!\n\nControlla la tua casella di posta e segui le istruzioni per completare la registrazione.",
        "📧",
      );
    } catch (error) {
      getErrorToast(error.message);
    }
  }

  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">
          Richiedi la tua versione
        </p>
      </div>
      <div className="p-2">
        <Image
          priority
          alt="Verify your email"
          className="mx-auto my-2 w-44 sm:w-56"
          src="/noVerifiedAccount.svg"
          width={990.98841}
          height={730.3212}
        />
        <p className="text-center text-white">
          Ti abbiamo inviato una email di verifica.
        </p>
        <p className="text-center text-white">
          <span
            onClick={sendEmail}
            className="cursor-pointer font-semibold text-purple underline brightness-125"
          >
            Clicca qui
          </span>{" "}
          per riceverne un'altra.
        </p>
      </div>
    </div>
  );
}
