import RichiediVersioneWrapper from "@/components/home/RequestTranslation/RequestTranslationWrapper";
import Hero from "@/components/home/Hero";
import Footer from "@/components/Footer";
import FeedbackBanner from "@/components/home/FeedbackBanner";
import FindTranslationWrapper from "@/components/home/FindTranslation/FindTranslationWrapper";
import RequestTranslationWrapper from "@/components/home/RequestTranslation/RequestTranslationWrapper";

export default function Home() {
  return (
    <>
      <Hero />
      <FeedbackBanner />
      <FindTranslationWrapper />
      <RequestTranslationWrapper />
      <Footer />
    </>
  );
}
