"use client";
import AccountActions from "@/components/authentication/account/accountActions";
import AccountData from "@/components/authentication/account/accountData";
import { auth } from "../firebase/config";
import { useAuthState } from "react-firebase-hooks/auth";
import Caricamento from "@/components/UI/caricamento";
import Login from "../login/page";

export default function Account() {
  const [user, loading] = useAuthState(auth);

  if (loading) return <Caricamento />;
  if (!user) return <Login />;

  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">Il mio account</p>
      </div>
      <div className="mx-auto space-y-2 p-2 sm:max-w-[60%]">
        <div className="space-y-1">
          <p className="font-semibold text-white">Informazioni account</p>
          <AccountData user={user} />
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-white">Azioni account</p>
          <AccountActions />
        </div>
      </div>
    </div>
  );
}
