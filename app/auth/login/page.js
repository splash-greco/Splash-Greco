"use client";

import LoginForm from "@/components/auth/LoginForm";
import { useAuth } from "@/store/AuthContext";
import Account from "@/app/account/page";
import Loading from "@/app/loading";

export default function Login() {
  const { user, loading } = useAuth();

  if (loading) return <Loading />;
  if (user) return <Account />;

  return <LoginForm />;
}
