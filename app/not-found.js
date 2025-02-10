import Link from "next/link";

export default function NotFound() {
  return (
    <div className="rounded border border-cardBorder bg-cardBackground">
      <div className="border-b border-cardBorder p-2">
        <p className="text-center font-semibold text-white">404 Error 🤖</p>
      </div>
      <div className="flex flex-col space-y-2 p-2">
        <p className="text-white">
          Forse Ermes ha guidato questa pagina negli inferi, o forse non è mai
          esistita.
        </p>
        <Link
          href="/"
          className="w-full rounded bg-purple p-2 text-center font-semibold text-white"
        >
          Torna alla home
        </Link>
      </div>
    </div>
  );
}
