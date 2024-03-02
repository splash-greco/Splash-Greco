import { getVersioni } from "@/lib/versioni";

import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Header from "@/components/header/header";
import HeaderContainer from "@/components/header/headerContainer";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Splash Greco",
  description:
    "Splash Greco. Sito per versioni di Greco Antico. Troverete le vostre versioni di Greco presenti nei libri scolastici.",
};

export default async function RootLayout({ children }) {
  return (
    <html lang="it">
      <head>
        <meta
          name="google-site-verification"
          content="QiGcqdTSfcoJXKqNPq4Btw669K4d6dQb_d4jC3HLDRM"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1718974104874646"
          crossorigin="anonymous"
        ></script>
      </head>
      <body
        className={`${montserrat.className} selection:bg-purple selection:text-white`}
      >
        <div className="mx-auto flex flex-col space-y-6 p-3 sm:max-w-[768px]">
          <HeaderContainer />
          {children}

          <Toaster position="top-center" />
        </div>
      </body>
    </html>
  );
}
