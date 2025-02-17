import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";
import RicercaVersioneWrapper from "@/components/home/ricercaVersione/RicercaVersioneWrapper";
import BannerTelegram from "@/components/home/BannerTelegram";
import Hero from "@/components/home/hero";
import Footer from "@/components/footer";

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
