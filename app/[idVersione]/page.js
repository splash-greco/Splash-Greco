import { getVersione } from "@/lib/versioni";
import { notFound } from "next/navigation";
import VersioneInfo from "@/components/versione/VersioneInfo";
import VersioneCard from "@/components/versione/VersioneCard";
import BannerDonazione from "@/components/versione/BannerDonazione";
import BannerTelegram from "@/components/versione/BannerTelegram";
import Footer from "@/components/footer";

export async function generateMetadata({ params }) {
  let decodedId;
  try {
    decodedId = atob(decodeURIComponent(params.idVersione));
  } catch (error) {
    notFound();
  }

  const versione = await getVersione(decodedId);
  if (!versione) notFound();

  return {
    title: `${versione.titolo} | Splash Greco`,
    description: `${versione.versioneGreca ? versione.versioneGreca.slice(0, 70) + " | " : ""}${versione.versioneTradotta.slice(0, 70)}`,
    robots: "index, follow", // Assicura che sia indicizzabile
  };
}
export default async function Versione({ params }) {
  let decodedId;
  try {
    decodedId = atob(decodeURIComponent(params.idVersione));
  } catch (error) {
    notFound();
  }

  const versione = await getVersione(decodedId);
  if (!versione) notFound();

  return (
    <div className="flex flex-col space-y-4">
      <VersioneInfo
        titolo={versione.titolo}
        autore={versione.autore}
        libro={versione.libro}
      />
      <VersioneCard
        label="Versione Greca"
        versione={
          versione.versioneGreca
            ? versione.versioneGreca
            : "Versione Greca non disponibile."
        }
        reportObject={{
          titolo: versione.titolo,
          autore: versione.autore,
          libro: versione.libro,
        }}
      />
      <BannerDonazione />
      <VersioneCard
        label="Versione Tradotta"
        versione={versione.versioneTradotta}
        reportObject={{
          titolo: versione.titolo,
          autore: versione.autore,
          libro: versione.libro,
        }}
      />
      <BannerTelegram />
      <Footer />
    </div>
  );
}
