import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <p className="text-2xl sm:text-4xl font-bold text-white text-center sm:text-left">Error 404</p>
      <p className="text-white text-center sm:text-md sm:text-left">
        La pagina non è stata trovata.{" "}
        <Link href="/" className="text-primary underline brightness-110">
          Torna alla home
        </Link>
      </p>
    </>
  );
}
