import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";
import RicercaVersioneWrapper from "@/components/home/ricercaVersione/RicercaVersioneWrapper";
import Hero from "@/components/home/Hero";
import Footer from "@/components/Footer";
import TelegramBanner from "@/components/home/TelegramBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <TelegramBanner />
      <RicercaVersioneWrapper />
      <RichiediVersioneWrapper />
      <Footer />
    </>
  );
}
