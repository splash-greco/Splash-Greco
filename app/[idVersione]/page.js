import { getVersione } from "@/lib/versioni";
import Footer from "@/components/footer";
import CardVersioni from "@/components/versione/cardVersioni";
import BannerDonazioni from "@/components/versione/bannerDonazioni";

export async function generateMetadata({ params }) {
  const versione = await getVersione(
    atob(decodeURIComponent(params.idVersione)),
  );
  return {
    title: `${versione.titolo} | Splash Greco`,
    description: `${versione.versioneGreca ? versione.versioneGreca.slice(0, 70) + " | " : ""}${versione.versioneTradotta.slice(0, 70)}`,
    robots: "index, follow", // Assicura che sia indicizzabile
  };
}
export default async function Versione({ params }) {
  const versione = await getVersione(
    atob(decodeURIComponent(params.idVersione)),
  );

  return (
    <div className="flex flex-col space-y-4">
      <div>
        <p className="text-center text-lg font-semibold text-white">
          {versione.titolo}
        </p>
        <p className="text-center text-sm text-gray">
          {versione.autore ? versione.autore : "Autore sconosciuto"}
          {versione.libro && ", " + versione.libro}
        </p>
      </div>
      <CardVersioni
        traduzione="Greca"
        versione={
          versione.versioneGreca
            ? versione.versioneGreca
            : "Versione Greca non disponibile."
        }
      />
      <BannerDonazioni />
      <CardVersioni
        traduzione="Tradotta"
        versione={versione.versioneTradotta}
      />
      <Footer />
    </div>
  );
}
