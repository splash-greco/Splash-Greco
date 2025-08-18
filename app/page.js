import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";
import RicercaVersioneWrapper from "@/components/home/ricercaVersione/RicercaVersioneWrapper";
import Hero from "@/components/home/hero";
import Footer from "@/components/footer";
import BannerDonazione from "@/components/home/BannerDonazione";

export default function Home() {
  return (
    <>
      <Hero />
      <BannerDonazione />
      <RicercaVersioneWrapper />
      <RichiediVersioneWrapper />
      <Footer />
    </>
  );
}
