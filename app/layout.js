import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { GoogleAnalytics } from "@next/third-parties/google";
import Header from "@/components/header";
import { AuthProvider } from "@/store/AuthContext";
import Head from "next/head";
import Script from "next/script";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Splash Greco",
  description:
    "Splash Greco è il sito ideale per studenti di Greco Antico. Trova versioni tradotte di Greco, suddivise per autore e libro scolastico, facilmente consultabili.",
};

export default async function RootLayout({ children }) {
  return (
    <html lang="it">
      <Head>
        {/* --- Ezoic Privacy Scripts (caricati prima del header script) --- */}
        <Script
          src="https://cmp.gatekeeperconsent.com/min.js"
          data-cfasync="false"
        ></Script>
        <Script
          src="https://the.gatekeeperconsent.com/cmp.min.js"
          data-cfasync="false"
        ></Script>

        {/* --- Ezoic Header Script --- */}
        <Script async src="//www.ezojs.com/ezoic/sa.min.js"></Script>
        <Script
          dangerouslySetInnerHTML={{
            __html: `
              window.ezstandalone = window.ezstandalone || {};
              ezstandalone.cmd = ezstandalone.cmd || [];
            `,
          }}
        />
        <meta name="theme-color" content="#5d69be" />
        <meta
          name="google-site-verification"
          content="QiGcqdTSfcoJXKqNPq4Btw669K4d6dQb_d4jC3HLDRM"
        />
        <meta name="google-adsense-account" content="ca-pub-4396867089428895" />
      </Head>
      <AuthProvider>
        <body
          className={`${montserrat.className} mx-auto flex flex-col space-y-6 p-3 selection:bg-purple sm:max-w-[768px]`}
        >
          <Header />
          {children}
          <Toaster position="top-center" />
        </body>
      </AuthProvider>
      <GoogleAnalytics gaId="G-F3GJWJFT6J" />
    </html>
  );
}
