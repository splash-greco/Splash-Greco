"use client";

import Loading from "@/app/loading";
import { deleteAccount, logout } from "@/lib/auth";
import { showToast } from "@/lib/toastUtils";
import { useState } from "react";

export default function AccountSettings() {
  const [pending, setPending] = useState(false);

  async function logoutHandler() {
    setPending(true);
    try {
      await logout();
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setPending(false);
    }
  }

  async function deleteHandler() {
    setPending(true);
    try {
      await deleteAccount();
    } catch (error) {
      showToast(error.message, "error");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={logoutHandler}
        aria-disabled={pending}
        type="button"
        className={`rounded border border-cardBorder p-2 text-start text-white`}
        style={{ backgroundColor: !pending ? "#5d699663" : "#5d69966380" }}
      >
        {!pending ? "Esci dall'account" : <Loading />}
      </button>
      <button
        onClick={deleteHandler}
        aria-disabled={pending}
        type="button"
        className={`rounded border border-cardBorder p-2 text-start text-white`}
        style={{ backgroundColor: !pending ? "#ff6969c2" : "#ff6969c280" }}
      >
        {!pending ? "Elimina account" : <Loading />}
      </button>
    </div>
  );
}
