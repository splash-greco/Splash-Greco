"use client";

import RegisterForm from "@/components/Auth/RegisterForm";
import { useAuth } from "@/store/AuthContext";
import Account from "@/app/account/page";
import Loading from "@/app/loading";

export default function Register() {
  const { user, laoding } = useAuth();

  if(laoding) return <Loading/>
  if (user) return <Account />;

  return <RegisterForm />;
}
