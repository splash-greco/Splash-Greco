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
        className={`rounded bg-primary p-2 text-start font-semibold text-white transition-colors hover:bg-primary/80 disabled:opacity-60 brightness-90`}
      >
        {!pending ? "Esci dall'account" : <Loading />}
      </button>
      <button
        onClick={deleteHandler}
        aria-disabled={pending}
        type="button"
        className={`rounded bg-danger p-2 text-start font-semibold text-white transition-colors hover:bg-danger/80 disabled:opacity-60 brightness-90`}
      >
        {!pending ? "Elimina account" : <Loading />}
      </button>
    </div>
  );
}
