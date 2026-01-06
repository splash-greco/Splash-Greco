import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";
import RicercaVersioneWrapper from "@/components/home/ricercaVersione/RicercaVersioneWrapper";
import Hero from "@/components/home/Hero";
import Footer from "@/components/Footer";
import FeedbackBanner from "@/components/home/FeedbackBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <FeedbackBanner />
      <RicercaVersioneWrapper />
      <RichiediVersioneWrapper />
      <Footer />
    </>
  );
}
