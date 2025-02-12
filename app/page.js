import Hero from "@/components/home/hero";
import RicercaVersione from "@/components/home/ricercaVersione/ricercaVersione";
import Footer from "@/components/footer";
import BannerSondaggio from "@/components/home/bannerSondaggio";
import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";

export default function Home() {
  return (
    <>
      <Hero />
      <BannerSondaggio />
      <RicercaVersione />
      <RichiediVersioneWrapper />
      <Footer />
    </>
  );
}
