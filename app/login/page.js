"use client";
import FormLogin from "@/components/authentication/login/formLogin";
import { auth } from "../firebase/config";
import { useAuthState } from "react-firebase-hooks/auth";
import Caricamento from "@/components/UI/caricamento";
import Account from "../account/page";

export default function Login() {
  const [user, loading] = useAuthState(auth);

  if (loading) return <Caricamento />;
  if (user) return <Account />;
  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">
          Accedi al tuo account
        </p>
      </div>
      <FormLogin />
    </div>
  );
}
