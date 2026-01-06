import { getVersione } from "@/lib/versioni";
import { notFound } from "next/navigation";
import VersioneCard from "@/components/Translation/TranslationCard";
import BannerDonazione from "@/components/Translation/SupportBanner";
import BannerTelegram from "@/components/Translation/TelegramBanner";
import Footer from "@/components/Footer";
import InfoTranslation from "@/components/Translation/InfoTranslation";
import TranslationCard from "@/components/Translation/TranslationCard";
import SupportBanner from "@/components/Translation/SupportBanner";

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
      <InfoTranslation titolo={versione.titolo} autore={versione.autore} />
      <VersioneCard
        label="Versione Greca"
        versione={
          versione.versioneGreca
            ? versione.versioneGreca
            : "Versione Greca non disponibile."
        }
      />
      <SupportBanner />
      <TranslationCard
        label="Versione Tradotta"
        versione={versione.versioneTradotta}
      />
      <BannerTelegram />
      <Footer />
    </div>
  );
}
