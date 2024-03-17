import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Header from "@/components/header";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";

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
        <meta name="theme-color" content="#5d69be" />
        <meta
          name="google-site-verification"
          content="QiGcqdTSfcoJXKqNPq4Btw669K4d6dQb_d4jC3HLDRM"
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1718974104874646"
          crossOrigin="anonymous"
        ></script>
        <Analytics />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-F3GJWJFT6J"
        ></Script>
        <Script id="google-analytics">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-F3GJWJFT6J');`}
        </Script>
      </head>
      <body
        className={`${montserrat.className} selection:bg-purple selection:text-white`}
      >
        <div className="mx-auto flex flex-col space-y-6 p-3 sm:max-w-[768px]">
          <Header />
          {children}
          <Toaster position="top-center" />
        </div>
      </body>
    </html>
  );
}
