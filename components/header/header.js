"use client";

import { useState } from "react";
import { GoSearch } from "react-icons/go";
import { MdAccountCircle } from "react-icons/md";
import Link from "next/link";
import Results from "./results";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "@/app/firebase/config";

export default function Header({ versioni }) {
  const [user] = useAuthState(auth);
  const [ricerca, setRicerca] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  function isSearchingHandler() {
    setIsSearching((prevState) => !prevState);
  }
  function ricercaHandler(event) {
    setRicerca(event.target.value);
  }

  return (
    <>
      <div className="flex items-center justify-between">
        <Link href="/" className="cursor-pointer text-lg font-bold text-white">
          Splash Greco
        </Link>
        <div className="flex items-center gap-x-2">
          <GoSearch
            onClick={isSearchingHandler}
            size={20}
            className="cursor-pointer fill-white"
          />
          <Link href={user ? "/account" : "/login"}>
            <MdAccountCircle size={22} className="cursor-pointer fill-white" />
          </Link>
        </div>
      </div>

      {isSearching && (
        <div className="mx-auto mt-2 flex flex-col divide-y-[1px] divide-cardBorder overflow-hidden rounded border border-cardBorder bg-cardBackground sm:max-w-[60%]">
          <input
            autoFocus
            onKeyUp={ricercaHandler}
            className="w-full rounded bg-[#00000000] p-2 text-white outline-none"
            placeholder="Ricerca la tua versione"
          />
          <Results ricerca={ricerca} versioni={versioni} />
        </div>
      )}
    </>
  );
}
