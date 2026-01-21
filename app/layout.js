import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { GoogleAnalytics } from "@next/third-parties/google";
import Header from "@/components/Header";
import { AuthProvider } from "@/store/AuthContext";
import Script from "next/script";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  title: "Splash Greco",
  description:
    "Splash Greco è il sito ideale per trovare versioni tradotte di Greco Antico, suddivise per autore e facilmente consultabili.",
};

export default async function RootLayout({ children }) {
  return (
    <html lang="it">
      <head>
        <meta name="theme-color" content="#5d69be" />

        <meta
          name="google-adsense-account"
          content="ca-pub-4396867089428895"
        ></meta>
        <meta
          name="google-site-verification"
          content="QiGcqdTSfcoJXKqNPq4Btw669K4d6dQb_d4jC3HLDRM"
        />
        <Script
          src="https://accounts.google.com/gsi/client"
          strategy="afterInteractive"
        />

        <meta name="monetag" content="6810ab889823f144d9a5e0df2c6e3712" />
        <Script
          id="monetag-vignette"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
                (function(s){s.dataset.zone='10308357',s.src='https://gizokraijaw.net/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')));
              `,
          }}
        />
      </head>
      <AuthProvider>
        <body
          className={`${montserrat.className} selection:bg-purple mx-auto flex flex-col gap-4 p-4 sm:max-w-[768px]`}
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
