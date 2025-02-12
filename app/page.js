import Hero from "@/components/home/hero";
import Footer from "@/components/footer";
import BannerSondaggio from "@/components/home/bannerSondaggio";
import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";
import RicercaVersioneWrapper from "@/components/home/ricercaVersione/RicercaVersioneWrapper";

export default function Home() {
  return (
    <>
      <Hero />
      <BannerSondaggio />
      <RicercaVersioneWrapper />
      <RichiediVersioneWrapper />
      <Footer />
    </>
  );
}
