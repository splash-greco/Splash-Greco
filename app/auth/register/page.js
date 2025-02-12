"use client";

import { auth } from "../../../lib/firebaseConfig";
import { useAuthState } from "react-firebase-hooks/auth";
import Loading from "@/app/loading";
import { useRouter } from "next/navigation";
import RegisterForm from "@/components/auth/RegisterForm";
import { useEffect } from "react";

export default function Register() {
  const router = useRouter();
  const [user, loading] = useAuthState(auth);

  useEffect(() => {
    if (user) {
      // Fai il redirect solo dopo che l'utente è stato autenticato
      router.replace("/account");
    }
  }, [user, router]);
  
  if (loading) return <Loading />;
  
  return <RegisterForm />;
}
