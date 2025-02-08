import { getVersione } from "@/lib/versioni";
import Footer from "@/components/footer";
import CardVersioni from "@/components/versione/cardVersioni";
import BannerDonazioni from "@/components/versione/bannerDonazioni";
import VersioneAnalytics from "@/components/versione/versioneAnalytics";

export async function generateMetadata({ params }) {
  const versione = await getVersione(
    atob(decodeURIComponent(params.idVersione)),
  );
  return {
    title: `${versione.titolo} | Splash Greco`,
    description: `${versione.versioneGreca ? versione.versioneGreca.slice(0, 70) + " | " : ""}`,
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
      <VersioneAnalytics
        id={params.idVersione}
        autore={versione.autore}
        titolo={versione.titolo}
      />
    </div>
  );
}
