"use client";
import { FaUserCircle, FaHome } from "react-icons/fa";
import Link from "next/link";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/app/firebase/config";

export default function Header() {
  const [user] = useAuthState(auth);

  return (
    <header className="rounded border border-cardBorder bg-cardBackground p-2">
      <div className="flex items-center justify-between">
        <Link href="/" className="cursor-pointer text-lg font-bold text-white">
          Splash Greco
        </Link>
        <div className="flex items-center gap-x-2">
          <Link href={user ? "/account" : "/login"}>
            <FaUserCircle size={22} className="cursor-pointer fill-white" />
          </Link>
          <Link href={"/"}>
            <FaHome size={22} className="cursor-pointer fill-white" />
          </Link>
        </div>
      </div>
    </header>
  );
}
