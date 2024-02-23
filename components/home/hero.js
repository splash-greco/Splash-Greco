import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col justify-center space-y-3 sm:w-3/4">
        <h1 className="text-center text-2xl font-bold text-purple sm:text-left sm:text-4xl">
          Benvenuto in Splash Greco
        </h1>
        <p className="sm:text-md text-center text-base text-white sm:text-left">
          Esplora le meraviglie della Grecia antica attraverso la nostra vasta
          collezione di testi originali e traduzioni moderne. Studia il greco
          antico come mai prima d'ora.
        </p>
        <div className="flex items-center justify-center gap-x-3 text-white sm:mx-0 sm:justify-start">
          <Link href="https://ko-fi.com/splashgreco">
            <button
              type="button"
              className="rounded-md bg-purple p-2 font-semibold"
            >
              Supportaci
            </button>
          </Link>
          <Link href="/feedback">
            <button
              type="button"
              className="cursor-pointer rounded-md bg-cardBackground  p-2 font-semibold"
            >
              Feedback
            </button>
          </Link>
        </div>
      </div>
      <div className="hidden sm:block">
        <Image
          priority
          width={200}
          height={265}
          className="opacity-70"
          src="/logoSplashGreco.png"
          alt="Logo Splash Greco"
        ></Image>
      </div>
    </div>
  );
}
