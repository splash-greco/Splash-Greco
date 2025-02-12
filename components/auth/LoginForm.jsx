"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { string, z } from "zod";
import { useState } from "react";
import { showToast } from "@/lib/toastUtils";
import { login } from "@/lib/auth";
import Loading from "@/app/loading";

const schema = z.object({
  email: string().email(),
  password: string().min(6),
});

export default function LoginForm() {
  const [pending, setPending] = useState(false);

  const {
    register: loginForm,
    handleSubmit,
    formState,
  } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  async function clientAction(formData) {
    setPending(true);
    try {
      await login(formData.email, formData.password);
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
          Accedi al tuo account
        </p>
      </div>
      <form
        onSubmit={handleSubmit(clientAction)}
        className="mx-auto my-2 flex flex-col items-center space-y-3 p-2 sm:max-w-[60%]"
      >
        <div className="flex w-full flex-col justify-start space-y-1">
          <p className="text-white">Email</p>
          <input
            {...loginForm("email")}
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
            {...loginForm("password")}
            placeholder="Password"
            className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
          />
          {errors.password?.message && (
            <p className="text-sm text-red">{errors.password?.message}</p>
          )}
        </div>
        <button
          aria-disabled={pending}
          className={`w-full rounded p-2 font-semibold text-white transition-colors`}
          style={{ backgroundColor: !pending ? "#5d69be" : "#5d69be80" }}
        >
          {!pending ? "Accedi" : <Loading />}
        </button>
        <div className="flex w-full justify-evenly">
          <Link href="/auth/register" className="text-sm text-white">
            Crea un account
          </Link>
          <Link href="/auth/reset-password" className="text-sm text-white">
            Reimposta password
          </Link>
        </div>
      </form>
    </div>
  );
}
