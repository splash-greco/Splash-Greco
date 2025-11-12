import { Montserrat } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { GoogleAnalytics } from "@next/third-parties/google";
import Header from "@/components/header";
import { AuthProvider } from "@/store/AuthContext";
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
      <head>
        <meta name="theme-color" content="#5d69be" />
        <meta
          name="google-site-verification"
          content="QiGcqdTSfcoJXKqNPq4Btw669K4d6dQb_d4jC3HLDRM"
        />

        <meta name="monetag" content="6810ab889823f144d9a5e0df2c6e3712" />
        <Script
          id="monetag-interstitial"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
                (function(s) {
                  s.dataset.zone = "10180746";
                  s.src = "https://groleegni.net/vignette.min.js";
                })([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')));
              `,
          }}
        />
      </head>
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
