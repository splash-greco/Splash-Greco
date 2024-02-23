import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="w-min whitespace-nowrap rounded border border-cardBorder bg-cardBackground p-3 ">
        <h1 className="text-2xl font-bold text-white">Error 404</h1>
      </div>
      <div className="flex w-full flex-col items-center rounded border border-cardBorder bg-cardBackground p-3 text-lg">
        <p className="text-white">
          La pagina cercata non è stata trovata.{" "}
          <Link
            href="/"
            className="font-semibold text-purple underline brightness-125"
          >
            Torna alla home
          </Link>
        </p>
      </div>
    </div>
  );
}
