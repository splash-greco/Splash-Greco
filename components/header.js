"use client";

import { FaUserCircle, FaHome } from "react-icons/fa";
import Link from "next/link";

export default function Header() {
  return (
    <header className="rounded border border-cardBorder bg-cardBackground p-2">
      <div className="flex items-center justify-between">
        <Link href="/" className="cursor-pointer text-lg font-bold text-white">
          Splash Greco
        </Link>
        <div className="flex items-center gap-x-2">
          <Link href={"/auth/login"}>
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
