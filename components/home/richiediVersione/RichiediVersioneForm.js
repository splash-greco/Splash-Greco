"use client";

import { useState } from "react";

import { createRichiesta } from "@/lib/actions";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { string, z } from "zod";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/lib/firebaseConfig";
import { getErrorToast, getSuccessToast } from "@/lib/getToast";
import Loading from "@/app/loading";
import RichiediVersioneNoAccount from "./RichiediVersioneNoAccount";
import RichiediVersioneNoVerified from "./RichiediVersioneNoVerified";

const schema = z.object({
  titolo: string().min(1),
  autore: string(),
  libro: string().min(1),
});

export default function RichiediVersioneForm() {
  const [user, loading] = useAuthState(auth);

  const [pending, setPending] = useState(false);
  const { register, handleSubmit, formState, reset } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  async function clientAction(formData) {
    setPending(true);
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

  if (loading)
    return (
      <div className="py-2">
        <Loading />
      </div>
    );

  if (!user) return <RichiediVersioneNoAccount />;
  if (user && !user.emailVerified) return <RichiediVersioneNoVerified />;

  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">
          Richiedi la tua versione
        </p>
      </div>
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
          className={`w-full rounded p-2 font-semibold text-white`}
          style={{ backgroundColor: !pending ? "#5d69be" : "#5d69be80" }}
        >
          {!pending ? "Richiedi" : <Loading />}
        </button>
      </form>
    </div>
  );
}
