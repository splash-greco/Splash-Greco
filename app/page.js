import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";
import RicercaVersioneWrapper from "@/components/home/ricercaVersione/RicercaVersioneWrapper";
import Hero from "@/components/home/hero";
import Footer from "@/components/Footer";
import BannerFeedback from "@/components/home/BannerFeedback";

export default function Home() {
  return (
    <>
      <Hero />
      <BannerFeedback />
      <RicercaVersioneWrapper />
      <RichiediVersioneWrapper />
      <Footer />
    </>
  );
}
