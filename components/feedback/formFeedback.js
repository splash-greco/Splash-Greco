"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { string, z } from "zod";
import { useState } from "react";
import { createFeedback } from "@/lib/actions";
import Caricamento from "../UI/caricamento";
import { getErrorToast, getIconToast } from "@/lib/getToast";

const schema = z.object({
  nome: string(),
  messaggio: string().min(10),
});

export default function FormFeedback() {
  const [pending, setPending] = useState(false);
  const { register, handleSubmit, formState, reset } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  async function clientAction(formData) {
    setPending(true);
    if (!pending) {
      createFeedback(formData)
        .then((result) => {
          if (!result.error) {
            getIconToast(
              "Feedback inviato con successo!\n\nGrazie per aiutarci a migliorare l'esperienza in Splash Greco.",
              "❤️",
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

  return (
    <form
      onSubmit={handleSubmit(clientAction)}
      className="mx-auto my-2 flex min-h-32 flex-col items-center space-y-3 p-2 sm:max-w-[60%]"
    >
      {/* Ricerca di libreria per form */}
      <div className="flex w-full flex-col justify-start space-y-1">
        <label className="text-white" htmlFor="nome">
          Nome (facoltativo)
        </label>
        <input
          id="nome"
          {...register("nome")}
          placeholder="Nome"
          className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
        />
        {errors.nome?.message && (
          <p className="text-sm text-red">{errors.titolo?.message}</p>
        )}
      </div>
      <div className="flex w-full flex-col justify-start space-y-1">
        <label className="text-white" htmlFor="messaggio">
          Messaggio
        </label>
        <textarea
          id="messaggio"
          {...register("messaggio")}
          placeholder="Cosa cambieresti in Splash Greco?"
          rows={8}
          className="resize-none rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
        />
        {errors.messaggio?.message && (
          <p className="text-sm text-red">{errors.messaggio?.message}</p>
        )}
      </div>
      <button
        aria-disabled={pending}
        className={`w-full rounded ${pending ? "bg-purple/50" : "bg-purple"} p-2 font-semibold text-white`}
      >
        {!pending ? "Invia" : <Caricamento />}
      </button>
    </form>
  );
}
