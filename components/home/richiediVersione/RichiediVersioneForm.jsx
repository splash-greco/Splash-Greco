"use client";

import { useState } from "react";
import { createRichiesta } from "@/lib/actions";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { string, z } from "zod";
import { showToast } from "@/lib/toastUtils";
import Loading from "@/app/loading";
import RichiediVersioneNoAccount from "./RichiediVersioneNoAccount";
import RichiediVersioneNoVerified from "./RichiediVersioneNoVerified";
import { useAuth } from "@/store/AuthContext";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const schema = z.object({
  titolo: string().min(1, "Il titolo della versione è obbligatorio"),
  autore: string(),
  libro: string().min(1, "Il libro di testo è obbligatorio"),
  fotoTestoGreco: z
    .any()
    .refine(
      (files) => files && files.length > 0,
      "La foto del testo in greco è obbligatoria",
    )
    .refine(
      (files) => files && files[0]?.size <= MAX_FILE_SIZE,
      "La dimensione massima del file è 10MB",
    )
    .refine(
      (files) => files && ACCEPTED_IMAGE_TYPES.includes(files[0]?.type),
      "Sono accettati solo i formati JPG, PNG e WEBP",
    ),
});

export default function RichiediVersioneForm() {
  const { user, loading } = useAuth();

  const [pending, setPending] = useState(false);
  const { register, handleSubmit, formState, reset } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  async function clientAction(formData) {
    setPending(true);
    try {
      await createRichiesta({
        ...formData,
        fotoTestoGreco: null, // Nel DB non voglio salvare la foto
        email: user.email,
      });
      showToast(
        "Richiesta salvata e inviata su Telegram! 🔔 \n\nEntra nel canale per ricevere la risposta in tempo reale.",
        "success",
      );

      await sendTelegramRichiesta({
        ...formData,
        fotoTestoGreco: formData.fotoTestoGreco,
      });
      reset();
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setPending(false);
    }
  }

  // Deve essere svolto sul client perchè non posso passare un tipo File al server
  async function sendTelegramRichiesta(formData) {
    const TELEGRAM_TOKEN = process.env.NEXT_PUBLIC_TELEGRAM_TOKEN;
    const TELEGRAM_ID = process.env.NEXT_PUBLIC_TELEGRAM_ID; // L'ID del canale o del gruppo dove il bot deve inviare il messaggio

    try {
      const telegramFormData = new FormData();
      const caption = `📜 Richiesta di Traduzione\n\n🔹 Titolo: ${formData.titolo}\n🔹 Autore: ${formData.autore || "Autore sconosciuto"}\n🔹 Libro di testo: ${formData.libro}\n\n✍️ Se conosci la traduzione, condividila nei commenti per aiutare la community!`;

      telegramFormData.append("chat_id", TELEGRAM_ID);
      telegramFormData.append("photo", formData.fotoTestoGreco[0]);
      telegramFormData.append("caption", caption);

      const response = await fetch(
        `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendPhoto`,
        {
          method: "POST",
          body: telegramFormData,
        },
      );

      if (response.ok) {
        return { status: "success" };
      } else {
        throw new Error("Telegram API error");
      }
    } catch (error) {
      console.error("Error sending message to Telegram:", error);
      return { status: "error", error: error.message };
    }
  }

  if (loading) return <Loading padding={true} />;

  if (!user) return <RichiediVersioneNoAccount />;
  if (user && !user.emailVerified) return <RichiediVersioneNoVerified />;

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
      <div className="flex w-full flex-col justify-start space-y-1">
        <label htmlFor="fotoTestoGreco" className="text-white">
          Foto del testo in greco*
        </label>
        <input
          id="fotoTestoGreco"
          type="file"
          accept="image/png, image/jpeg, image/jpg, image/webp"
          {...register("fotoTestoGreco")}
          className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
        />
        {errors.fotoTestoGreco?.message && (
          <p className="text-sm text-red">{errors.fotoTestoGreco?.message}</p>
        )}
      </div>
      <button
        aria-disabled={pending}
        className={`w-full rounded p-2 font-semibold text-white`}
        style={{ backgroundColor: !pending ? "#5d69be" : "#5d69be80" }}
      >
        {!pending ? "Richiedi" : <Loading />}
      </button>
      <p className="text-center text-sm text-white">
        <span>Riceverai la risposta in tempo reale su</span>{" "}
        <a
          className="font-semibold text-telegramBorder underline"
          href="https://t.me/+NJaMbLxLqPJhOTA0"
        >
          Telegram
        </a>
        <span>, appena possibile sarà aggiunta al sito.</span>
      </p>
    </form>
  );
}
