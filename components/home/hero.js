import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col justify-center space-y-3 sm:w-3/4">
        <h1 className="text-center text-2xl font-bold text-white sm:text-left sm:text-4xl">
          Benvenuto in Splash Greco
        </h1>
        <p className="sm:text-md text-center text-white sm:text-left">
          Esplora le meraviglie della Grecia antica attraverso la nostra vasta
          collezione di testi originali e traduzioni moderne. Studia il greco
          antico come mai prima d'ora.
        </p>
        <div className="flex items-center justify-center gap-x-3 text-white sm:mx-0 sm:justify-start">
          <Link
            className="rounded-md bg-purple p-2 font-semibold transition-colors hover:bg-purple/80"
            href="https://ko-fi.com/splashgreco"
          >
            Supportaci
          </Link>
          <Link
            href="/feedback"
            className="rounded-md bg-cardBackground p-2 font-semibold transition-colors hover:bg-cardBackground/80"
          >
            Feedback
          </Link>
        </div>
      </div>
      <Image
        priority
        width={200}
        height={265}
        className="hidden opacity-70 sm:block"
        src="/logoSplashGreco.png"
        alt="Logo Splash Greco"
      ></Image>
    </div>
  );
}
