import RichiediVersioneWrapper from "@/components/Home/RequestTranslation/RequestTranslationWrapper";
import Hero from "@/components/Home/Hero";
import Footer from "@/components/Footer";
import FeedbackBanner from "@/components/Home/FeedbackBanner";
import FindTranslationWrapper from "@/components/Home/FindTranslation/FindTranslationWrapper";
import RequestTranslationWrapper from "@/components/Home/RequestTranslation/RequestTranslationWrapper";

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
