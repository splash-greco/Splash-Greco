"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { string, z } from "zod";
import { useState } from "react";
import { showToast } from "@/lib/toastUtils";
import { resetPassword } from "@/lib/auth";
import Loading from "@/app/loading";

const schema = z.object({
  email: string().email("Inserire una email valida"),
});

export default function ResetPasswordForm() {
  const [pending, setPending] = useState(false);
  const {
    register: resetPasswordForm,
    handleSubmit,
    formState,
  } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  async function clientAction(formData) {
    setPending(true);
    try {
      await resetPassword(formData.email);
      showToast(
        "Controlla la tua casella di posta e segui le istruzioni per recuperare l'accesso al tuo account.",
        "info",
        "🔑",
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
        <p className="text-center font-semibold text-white">
          Reimposta la password
        </p>
      </div>
      <form
        onSubmit={handleSubmit(clientAction)}
        className="mx-auto my-2 flex min-h-32 flex-col items-center space-y-3 p-2 sm:max-w-[60%]"
      >
        <div className="flex w-full flex-col justify-start space-y-1">
          <p className="text-white">Email</p>
          <input
            {...resetPasswordForm("email")}
            placeholder="example@email.com"
            className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
          />
          {errors.email?.message && (
            <p className="text-sm text-red">{errors.email?.message}</p>
          )}
        </div>
        <button
          aria-disabled={pending}
          style={{ backgroundColor: !pending ? "#5d69be" : "#5d69be80" }}
          className={`w-full rounded p-2 font-semibold text-white transition-colors`}
        >
          {!pending ? "Reimposta la password" : <Loading />}
        </button>
        <Link href="/auth/login" className="text-sm text-white">
          Accedi al tuo account
        </Link>
      </form>
    </div>
  );
}
