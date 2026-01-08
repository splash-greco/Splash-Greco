import { triggerVerificationEmail } from "@/api/auth";
import { showToast } from "@/lib/toastUtils";
import Image from "next/image";
import React from "react";

export default function RequestTranslationUserNotVerified() {
  async function sendEmail() {
    try {
      await triggerVerificationEmail();
      showToast(
        "Ti abbiamo inviato una email di verifica!\n\nControlla la tua casella di posta e segui le istruzioni per completare la registrazione.",
        "info",
        "📧",
      );
    } catch (error) {
      showToast(error.message, "error");
    }
  }

  return (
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
          className="cursor-pointer font-semibold text-primary underline brightness-125"
        >
          Clicca qui
        </span>{" "}
        per riceverne un'altra.
      </p>
    </div>
  );
}
