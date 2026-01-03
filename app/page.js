import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";
import RicercaVersioneWrapper from "@/components/home/ricercaVersione/RicercaVersioneWrapper";
import Hero from "@/components/home/hero/hero";
import Footer from "@/components/footer";
import BannerInstallaApp from "@/components/home/BannerInstallaApp";

export default function Home() {
  return (
    <>
      <Hero />
      <BannerInstallaApp />
      <RicercaVersioneWrapper />
      <RichiediVersioneWrapper />
      <Footer />
    </>
  );
}
