"use client";

import AccountInfo from "@/components/Account/AccountInfo";
import AccountSettings from "@/components/Account/AccountSettings";
import Login from "../auth/login/page";
import { useAuth } from "@/store/AuthContext";
import Loading from "../loading";

export default function Account() {
  const { user, loading } = useAuth();

  if (loading) return <Loading />;
  if (!user) return <Login />;

  return (
    <div className="rounded-lg border border-border bg-surface">
      <div className="border-b border-border p-2">
        <p className="text-center font-semibold text-white">Il mio account</p>
      </div>
      <div className="mx-auto flex flex-col gap-4 p-2 sm:max-w-[60%]">
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-white">Informazioni account</p>
          <AccountInfo user={user} />
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-semibold text-white">Impostazioni account</p>
          <AccountSettings />
        </div>
      </div>
    </div>
  );
}
