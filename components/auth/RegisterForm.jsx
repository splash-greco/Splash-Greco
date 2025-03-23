"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { string, z } from "zod";
import { useState } from "react";
import { showToast } from "@/lib/toastUtils";
import { register } from "@/lib/auth";
import Loading from "@/app/loading";

const schema = z
  .object({
    email: string().email("Inserire una email valida"),
    password: string()
      .min(6, "La password deve contenere almeno 6 caratteri")
      .max(15, "La password può contenere al massimo 15 caratteri"),
    repeatPassword: string()
      .min(6, "La password deve contenere almeno 6 caratteri")
      .max(15, "La password può contenere al massimo 15 caratteri"),
  })
  .refine((data) => data.password === data.repeatPassword, {
    message: "Le password non corrispondono",
    path: ["repeatPassword"],
  });

export default function RegisterForm() {
  const [pending, setPending] = useState(false);
  const {
    register: registerForm,
    handleSubmit,
    formState,
  } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  async function clientAction(formData) {
    setPending(true);
    try {
      await register(formData.email, formData.password);
      showToast(
        "Account creato con successo!\n\nTi abbiamo inviato una email di verifica!",
        "info",
        "📧",
      );
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">Crea un account</p>
      </div>
      <form
        onSubmit={handleSubmit(clientAction)}
        className="mx-auto my-2 flex flex-col items-center space-y-3 p-2 sm:max-w-[60%]"
      >
        <div className="flex w-full flex-col justify-start space-y-1">
          <p className="text-white">Email</p>
          <input
            {...registerForm("email")}
            placeholder="example@email.com"
            className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
          />
          {errors.email?.message && (
            <p className="text-sm text-red">{errors.email?.message}</p>
          )}
        </div>
        <div className="flex w-full flex-col justify-start space-y-1">
          <p className="text-white">Password</p>
          <input
            type="password"
            {...registerForm("password")}
            placeholder="Password"
            className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
          />
          {errors.password?.message && (
            <p className="text-sm text-red">{errors.password?.message}</p>
          )}
        </div>
        <div className="flex w-full flex-col justify-start space-y-1">
          <p className="text-white">Ripeti la password</p>
          <input
            {...registerForm("repeatPassword")}
            type="password"
            placeholder="Ripeti la password"
            className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
          />
          {errors.repeatPassword?.message && (
            <p className="text-sm text-red">{errors.repeatPassword?.message}</p>
          )}
        </div>
        <button
          aria-disabled={pending}
          className={`w-full rounded p-2 font-semibold text-white transition-colors`}
          style={{ backgroundColor: !pending ? "#5d69be" : "#5d69be80" }}
        >
          {!pending ? "Registrati" : <Loading />}
        </button>
        <Link href="/auth/login" className="text-sm text-white">
          Accedi al tuo account
        </Link>
      </form>
    </div>
  );
}
