import RichiediVersioneWrapper from "@/components/home/richiediVersione/RichiediVersioneWrapper";
import Hero from "@/components/home/Hero";
import Footer from "@/components/Footer";
import FeedbackBanner from "@/components/home/FeedbackBanner";
import FindTranslationWrapper from "@/components/home/FindTranslation/FindTranslationWrapper";

export default function Home() {
  return (
    <>
      <Hero />
      <FeedbackBanner />
      <FindTranslationWrapper />
      <RichiediVersioneWrapper />
      <Footer />
    </>
  );
}
