"use client";

import AccountInfo from "@/components/account/AccountInfo";
import AccountSettings from "@/components/account/AccountSettings";
import Login from "../auth/login/page";
import { useAuth } from "@/store/AuthContext";
import Loading from "../loading";

export default function Account() {
  const { user, loading } = useAuth();

  if (loading) return <Loading />;
  if (!user) return <Login />;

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
