"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z, string } from "zod";
import { ricercaVersione } from "@/lib/actions";
import Caricamento from "@/components/UI/caricamento";
import { getErrorToast } from "@/lib/getToast";

const schema = z.object({
  autore: string().min(1),
  versione: string().min(1),
});

export default function FormRicercaVersione({ autori, versioni }) {
  const router = useRouter();
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  const [autore, setAutore] = useState(null);
  const [versione, setVersione] = useState(null);
  const [pending, setPending] = useState(false);

  function handleAutore(event) {
    setAutore(event.target.value);
  }
  function handleVersione(event) {
    setVersione(event.target.value);
  }
  async function clientAction(formData) {
    setPending(true);
    const result = await ricercaVersione(formData);
    if (!result.error) {
      router.push(`/${btoa(versione)}`);
    } else {
      getErrorToast(result.error);
    }
    setPending(false);
  }

  //Inizializzo le lettere iniziali dei select
  let letteraAutoreCorrente;
  let letteraVersioneCorrente;

  return (
    <form
      onSubmit={handleSubmit(clientAction)}
      className="mx-auto flex min-h-32 flex-col items-center space-y-3 px-2 py-4 sm:max-w-[60%]"
    >
      <select
        {...register("autore")}
        defaultValue=""
        onChange={handleAutore}
        className={`w-full rounded border  ${errors.autore?.message ? "border-red " : "border-cardBorder"} bg-cardBackground p-2 text-white outline-none`}
      >
        <option value="" disabled>
          Seleziona un autore
        </option>
        <option value="Non conosco l'autore">Non conosco l'autore</option>
        {autori.map((element, index) => {
          if (index == 0) {
            letteraAutoreCorrente = element.label.charAt(0);
            return (
              <React.Fragment key={element.value}>
                <option value={letteraAutoreCorrente} disabled>
                  {element.label.charAt(0)}
                </option>
                <option value={element.label}>{element.label}</option>
              </React.Fragment>
            );
          }
          if (autori[index].label.charAt(0) !== letteraAutoreCorrente) {
            letteraAutoreCorrente = autori[index].label.charAt(0);
            return (
              <React.Fragment key={element.value}>
                <option value={letteraAutoreCorrente} disabled>
                  {letteraAutoreCorrente}
                </option>
                <option value={element.label}>{element.label}</option>
              </React.Fragment>
            );
          }
          return (
            <option key={element.value} value={element.label}>
              {element.label}
            </option>
          );
        })}
      </select>

      <select
        {...register("versione")}
        onChange={handleVersione}
        defaultValue=""
        disabled={!autore}
        className={`w-full rounded border  ${errors.versione?.message ? "border-red " : "border-cardBorder"} bg-cardBackground p-2 text-white outline-none`}
      >
        <option value="" disabled>
          Seleziona una versione
        </option>
        {versioni
          .filter((element) =>
            autore !== "Non conosco l'autore"
              ? element.autore == autore
              : element,
          )
          .map((element, index) => {
            if (index == 0) {
              letteraVersioneCorrente = element.label.charAt(0);
              return (
                <React.Fragment key={element.value}>
                  <option value={letteraVersioneCorrente} disabled>
                    {letteraVersioneCorrente}
                  </option>
                  <option value={element.value}>{element.label}</option>
                </React.Fragment>
              );
            }
            if (element.label.charAt(0) !== letteraVersioneCorrente) {
              letteraVersioneCorrente = element.label.charAt(0);
              return (
                <React.Fragment key={element.value}>
                  <option value={letteraVersioneCorrente} disabled>
                    {letteraVersioneCorrente}
                  </option>
                  <option value={element.value}>{element.label}</option>
                </React.Fragment>
              );
            }
            return (
              <option value={element.value} key={element.value}>
                {element.label}
              </option>
            );
          })}
      </select>
      <button
        aria-disabled={pending}
        className={`w-full rounded ${pending ? "bg-purple/50" : "bg-purple"} p-2 font-semibold text-white`}
      >
        {!pending ? "Ricerca" : <Caricamento />}
      </button>
    </form>
  );
}
