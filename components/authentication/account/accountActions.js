"use client";
import { auth } from "@/app/firebase/config";
import { getFirebaseError } from "@/lib/getFirebaseError";
import { getErrorToast, getIconToast } from "@/lib/getToast";
import { useRouter } from "next/navigation";
import { useDeleteUser, useSignOut } from "react-firebase-hooks/auth";
import Caricamento from "@/components/UI/caricamento";

export default function AccountActions({ user }) {
  const [deleteUser, loadingDelete] = useDeleteUser(auth);
  const [signOut, loadingSignOut] = useSignOut(auth);
  const router = useRouter();

  async function logoutHandler() {
    signOut(auth)
      .then(() => {
        router.replace("/");
      })
      .catch((error) => {
        const errorMessage = getFirebaseError(error);
        getErrorToast(errorMessage);
      });
  }
  async function deleteHandler() {
    deleteUser(user)
      .then(() => {
        router.replace("/");
        getIconToast(
          "Account eliminato con successo.\n\nGrazie per aver fatto parte di Splash Greco.",
          "👋🏻",
        );
      })
      .catch((error) => {
        const errorMessage = getFirebaseError(error);
        getErrorToast(errorMessage);
      });
  }

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={logoutHandler}
        aria-disabled={loadingSignOut || loadingDelete}
        type="button"
        className={`rounded border border-cardBorder text-start ${loadingSignOut ? "bg-cardBackground/50" : "bg-cardBackground"} p-2 text-white`}
      >
        {!loadingSignOut ? "Esci dall'account" : <Caricamento />}
      </button>
      <button
        onClick={deleteHandler}
        aria-disabled={loadingSignOut || loadingDelete}
        type="button"
        className={`rounded border border-cardBorder text-start ${loadingDelete ? "bg-red/50" : "bg-red"} p-2 text-white`}
      >
        {!loadingDelete ? "Elimina account" : <Caricamento />}
      </button>
    </div>
  );
}
