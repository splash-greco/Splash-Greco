import Image from "next/image";
import Link from "next/link";

import { FaTelegram } from "react-icons/fa";
import { FaChartBar } from "react-icons/fa6";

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
            className="flex items-center gap-2 rounded-md border-telegramBorder bg-telegramBackground/80 p-2 font-semibold transition-colors hover:bg-telegramBackground"
            href="https://t.me/addlist/1sE9l226z2JjOWI0"
          >
            Telegram
            <FaTelegram className="size-4" />
          </Link>
          <Link
            className="flex items-center gap-2 rounded-md border-cardBorder bg-cardBackground p-2 font-semibold transition-colors hover:bg-cardBackground/80"
            href="https://splash-greco.userjot.com/board/"
          >
            Feedback
            <FaChartBar className="size-4" />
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
