import Hero from "@/components/home/hero";
import RicercaVersione from "@/components/home/ricercaVersione/ricercaVersione";
import Footer from "@/components/footer";
import BannerSondaggio from "@/components/home/bannerSondaggio";
import RichiediVersioneForm from "@/components/home/richiediVersione/RichiediVersioneForm";

export default function Home() {
  return (
    <>
      <Hero />
      <BannerSondaggio />
      <RicercaVersione />
      <RichiediVersioneForm />
      <Footer />
    </>
  );
}
