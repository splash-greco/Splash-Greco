import Hero from "@/components/Home/Hero";
import Footer from "@/components/Footer";
import FindTranslationWrapper from "@/components/Home/FindTranslation/FindTranslationWrapper";
import RequestTranslationWrapper from "@/components/Home/RequestTranslation/RequestTranslationWrapper";
import SupportBanner from "@/components/Home/SupportBanner";

export default function Home() {
  return (
    <>
      <Hero />
      <SupportBanner />
      <FindTranslationWrapper />
      <RequestTranslationWrapper />
      <Footer />
    </>
  );
}
