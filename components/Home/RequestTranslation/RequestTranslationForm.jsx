"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { string, z } from "zod";
import { showToast } from "@/utils/toast";
import Loading from "@/app/loading";
import { useAuth } from "@/store/AuthContext";
import RequestTranslationNoAccount from "./RequestTranslationNoAccount";
import RequestTranslationUserNotVerified from "./RequestTranslationUserNotVerified";
import { createRequest } from "@/api/requests";

const schema = z.object({
  titolo: string().min(1, "Il titolo della versione è obbligatorio"),
  autore: string(),
  libro: string().min(1, "Il libro di testo è obbligatorio"),
});

export default function RequestTranslationForm() {
  const { user, loading } = useAuth();

  const [pending, setPending] = useState(false);
  const { register, handleSubmit, formState, reset } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  async function clientAction(formData) {
    // Richieste temporaneamente disabilitate
    return 

    setPending(true);
    try {
      await createRequest({
        ...formData,
        email: user.email,
      });
      showToast(
        "Richiesta salvata 🔔 \n\nEntra nel canale per ricevere la risposta in tempo reale.",
        "success",
      );

      reset();
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setPending(false);
    }
  }

  if (loading) return <Loading padding={true} />;

  if (!user) return <RequestTranslationNoAccount />;
  if (user && !user.emailVerified) return <RequestTranslationUserNotVerified />;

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
          className="rounded border border-border bg-surface p-2 text-white outline-none"
        />
        {errors.titolo?.message && (
          <p className="text-sm text-danger">{errors.titolo?.message}</p>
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
          className="rounded border border-border bg-surface p-2 text-white outline-none"
        />
        {errors.autore?.message && (
          <p className="text-sm text-danger">{errors.autore?.message}</p>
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
          className="rounded border border-border bg-surface p-2 text-white outline-none"
        />
        {errors.libro?.message && (
          <p className="text-sm text-danger">{errors.libro?.message}</p>
        )}
      </div>
      <button
        aria-disabled={pending}
        className="w-full cursor-pointer rounded bg-primary p-2 font-semibold text-white transition-colors hover:bg-primary/80 disabled:opacity-60"
        disabled={true}
      >
        {!pending ? "Richiedi" : <Loading />}
      </button>
      <p className="text-center text-sm text-warning">
        Al momento non ci sono traduttori attivi. Prova a richiedere la
        traduzione su{" "}
        <a
          className="font-semibold text-telegram underline"
          href="https://t.me/addlist/1sE9l226z2JjOWI0"
        >
          Telegram
        </a>
        !
      </p>
    </form>
  );
}
