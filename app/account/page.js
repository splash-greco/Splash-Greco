"use client";

import { auth } from "../../lib/firebaseConfig";
import { useAuthState } from "react-firebase-hooks/auth";
import Loading from "../loading";
import { useRouter } from "next/navigation";
import AccountInfo from "@/components/account/AccountInfo";
import { useEffect } from "react";
import AccountSettings from "@/components/account/AccountSettings";

export default function Account() {
  const router = useRouter();
  const [user, loading] = useAuthState(auth);

  useEffect(() => {
    if (!user) {
      // Fai il redirect solo dopo che l'utente è stato autenticato
      router.replace("/auth/login");
    }
  }, [user, router]);

  if (loading) return <Loading />;

  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">Il mio account</p>
      </div>
      <div className="mx-auto space-y-2 p-2 sm:max-w-[60%]">
        <div className="space-y-1">
          <p className="font-semibold text-white">Informazioni account</p>
          <AccountInfo user={user} />
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-white">Impostazioni account</p>
          <AccountSettings />
        </div>
      </div>
    </div>
  );
}
