"use client";
import FormSignIn from "@/components/authentication/sign-in/formSignIn";
import { auth } from "../firebase/config";
import { useAuthState } from "react-firebase-hooks/auth";
import Caricamento from "@/components/UI/caricamento";
import Account from "../account/page";

export default function SignIn() {
  const [user, loading] = useAuthState(auth);

  if (loading) return <Caricamento />;
  if (user) return <Account />;

  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">Crea un account</p>
      </div>
      {loading ? (
        <div className="py-4">
          <Caricamento />
        </div>
      ) : (
        <FormSignIn />
      )}
    </div>
  );
}
