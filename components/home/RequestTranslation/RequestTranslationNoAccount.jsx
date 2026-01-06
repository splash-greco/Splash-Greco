import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function RequestTranslationNoAccount() {
  return (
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
          className="font-semibold text-primary underline brightness-125"
        >
          account
        </Link>{" "}
        per richiedere le versioni.
      </p>
    </div>
  );
}
