"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { string, z } from "zod";
import { useState } from "react";
import Caricamento from "@/components/UI/caricamento";
import { useRouter } from "next/navigation";
import { auth } from "@/app/firebase/config";
import { sendPasswordResetEmail } from "firebase/auth";
import { getErrorToast, getIconToast } from "@/lib/getToast";
import { getFirebaseError } from "@/lib/getFirebaseError";

const schema = z.object({
  email: string().email(),
});

export default function FormResetPassword() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const { register, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
  });
  const { errors } = formState;

  async function clientAction(formData) {
    setPending(true);
    if (!pending) {
      sendPasswordResetEmail(auth, formData.email)
        .then(() => {
          getIconToast(
            "Controlla la tua casella di posta e segui le istruzioni per recuperare l'accesso al tuo account.",
            "🔑",
          );
          router.replace("/");
        })
        .catch((error) => {
          const errorMessage = getFirebaseError(error);
          getErrorToast(errorMessage);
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
      <div className="flex w-full flex-col justify-start space-y-1">
        <p className="text-white">Email</p>
        <input
          {...register("email")}
          placeholder="example@email.com"
          className="rounded border border-cardBorder bg-cardBackground p-2 text-white outline-none"
        />
        {errors.email?.message && (
          <p className="text-sm text-red">{errors.email?.message}</p>
        )}
      </div>
      <button
        aria-disabled={pending}
        className={`w-full rounded ${pending ? "bg-purple/50" : "bg-purple"} p-2 font-semibold text-white`}
      >
        {!pending ? "Reimposta la password" : <Caricamento />}
      </button>
      <div className="flex w-full justify-evenly">
        <Link href="login" className="text-sm text-white">
          Accedi al tuo account
        </Link>
      </div>
    </form>
  );
}
