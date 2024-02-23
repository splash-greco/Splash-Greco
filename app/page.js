import Hero from "@/components/home/hero";
import RicercaVersione from "@/components/home/ricercaVersione/ricercaVersione.";
import RichiediVersione from "@/components/home/richiediVersione/richiediVersione";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Hero />
      <RicercaVersione />
      <RichiediVersione />
      <Footer />
    </>
  );
}
