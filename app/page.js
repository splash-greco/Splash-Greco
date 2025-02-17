import Hero from "@/components/home/Hero";
import Footer from "@/components/Footer";
import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";
import RicercaVersioneWrapper from "@/components/home/ricercaVersione/RicercaVersioneWrapper";
import BannerTelegram from "@/components/home/BannerTelegram";

export default function Home() {
  return (
    <>
      <Hero />
      <BannerTelegram />
      <RicercaVersioneWrapper />
      <RichiediVersioneWrapper />
      <Footer />
    </>
  );
}
