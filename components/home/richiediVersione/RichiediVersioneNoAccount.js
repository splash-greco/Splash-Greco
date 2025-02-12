import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function RichiediVersioneNoAccount() {
  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">
          Richiedi la tua versione
        </p>
      </div>
      <div className="p-2">
        <Image
          priority
          alt="Create an account"
          className="mx-auto my-2 w-32 sm:w-44"
          src="/noAccount.svg"
          width={543.21934}
          height={633.6012}
        />
        <p className="text-center text-white">
          Accedi al tuo{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-purple underline brightness-125"
          >
            account
          </Link>{" "}
          per richiedere le versioni.
        </p>
      </div>
    </div>
  );
}
