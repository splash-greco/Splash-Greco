"use client";

import ResetPasswordForm from "@/components/auth/ResetPasswordForm";
import { useAuth } from "@/store/AuthContext";
import Account from "@/app/account/page";
import Loading from "@/app/loading";

export default function ResetPassword() {
  const { user, loading } = useAuth();

  if (loading) return <Loading />;
  if (user) return <Account />;

  return <ResetPasswordForm />;
}
