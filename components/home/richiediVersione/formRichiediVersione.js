"use client";

import { useState } from "react";

import { createRichiesta } from "@/lib/actions";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { string, z } from "zod";
import Caricamento from "@/components/UI/caricamento";
import Link from "next/link";
import Image from "next/image";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/app/firebase/config";
import { sendEmailVerification } from "firebase/auth";
import { getErrorToast, getIconToast, getSuccessToast } from "@/lib/getToast";

const schema = z.object({
  titolo: string().min(1),
  autore: string(),
  libro: string().min(1),
});

function NoAccount() {
  return (
    <div className="p-2">
      <Image
        priority
        alt="Create an account"
        className="mx-auto my-2 w-32 sm:w-44"
        src="/noAuth.svg"
        width={543.21934}
        height={633.6012}
      />
      <p className="text-center text-white">
        Accedi al tuo{" "}
        <Link
          href="/login"
          className="font-semibold text-purple underline brightness-125"
        >
          account
        </Link>{" "}
        per richiedere le versioni.
      </p>
    </div>
  );
}
function NoVerifiedAccount({ user }) {
  async function sendEmail() {
    sendEmailVerification(user)
      .then(() => {
        getIconToast(
          "Ti abbiamo inviato una email di verifica!\n\nControlla la tua casella di posta e segui le istruzioni per completare la registrazione.",
          "📧",
        );
      })
      .catch((error) => {
        const errorMessage = getFirebaseError(error);
        getErrorToast(errorMessage);
      });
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
          className="cursor-pointer font-semibold text-purple underline brightness-125"
        >
          Clicca qui
        </span>{" "}
        per riceverne un'altra.
      </p>
    </div>
  );
}
export default function FormRichiediVersione() {
  const [user, loading] = useAuthState(auth);

  const [pending, setPending] = useState(false);
  const { register, handleSubmit, formState, reset } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  async function clientAction(formData) {
    setPending(true);
    if (!pending) {
      createRichiesta({ ...formData, email: user.email })
        .then((result) => {
          if (!result.error) {
            getSuccessToast(
              "Richiesta inviata con successo!\n\nStiamo lavorando per fornirti la versione richiesta.",
            );
            reset();
          } else {
            getErrorToast(result.error);
          }
        })
        .finally(() => {
          setPending(false);
        });
    }
  }

  if (loading) {
    return (
      <div className="py-4">
        <Caricamento />
      </div>
    );
  }

  if (user && user.emailVerified) {
    return (
      <form
        onSubmit={handleSubmit(clientAction)}
        className="mx-auto flex min-h-32 flex-col items-center gap-y-3 px-2 py-4 sm:max-w-[60%]"
      >
        <div className="flex w-full flex-col justify-start space-y-1">
          <label htmlFor="titolo" className="text-white">
            Titolo
          </label>
          <input
            id="titolo"
            {...register("titolo")}
            placeholder="Titolo*"
            className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
          />
          {errors.titolo?.message && (
            <p className="text-sm text-red">{errors.titolo?.message}</p>
          )}
        </div>
        <div className="flex w-full flex-col justify-start space-y-1">
          <label htmlFor="autore" className="text-white">
            Autore
          </label>
          <input
            id="autore"
            {...register("autore")}
            placeholder="Autore"
            className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
          />
          {errors.autore?.message && (
            <p className="text-sm text-red">{errors.autore?.message}</p>
          )}
        </div>
        <div className="flex w-full flex-col justify-start space-y-1">
          <label htmlFor="libro" className="text-white">
            Libro di testo
          </label>
          <input
            id="libro"
            {...register("libro")}
            placeholder="Libro di testo*"
            className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
          />
          {errors.libro?.message && (
            <p className="text-sm text-red">{errors.libro?.message}</p>
          )}
        </div>
        <p className="text-sm text-white">
          Riceverai una email quando sarà pronta
        </p>
        <button
          aria-disabled={pending}
          className={`w-full rounded ${pending ? "bg-purple/50" : "bg-purple"} p-2 font-semibold text-white`}
        >
          {!pending ? "Richiedi" : <Caricamento />}
        </button>
      </form>
    );
  } else if (user && !user.emailVerified) {
    return <NoVerifiedAccount user={user} />;
  } else {
    return <NoAccount />;
  }
}
