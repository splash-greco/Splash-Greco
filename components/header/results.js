import Link from "next/link";

export default function Results({ ricerca, versioni }) {
  const versioniFiltrate = Object.keys(versioni).filter((element) =>
    versioni[element].titolo.toLowerCase().includes(ricerca.toLowerCase()),
  );

  if (versioniFiltrate.length > 0) {
    return (
      <ul className="flex max-h-48 flex-col divide-y-[1px] divide-cardBorder overflow-y-scroll">
        {versioniFiltrate.slice(0, 20).map((element) => {
          return (
            <Link href={`/${btoa(element)}`} key={element}>
              <li className="flex cursor-pointer flex-col p-2">
                <p className="text-sm text-gray">{versioni[element].autore}</p>
                <p className="font-bold text-white">
                  {versioni[element].titolo}
                </p>
              </li>
            </Link>
          );
        })}
      </ul>
    );
  }
  return (
    <p className="p-2 text-white">
      Nessuna versione trovata. <br />
      <span className="font-semibold text-purple brightness-125">
        Richiedila
      </span>{" "}
      gratuitamente dal form in basso!
    </p>
  );
}
