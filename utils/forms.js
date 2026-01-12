import { BLACKLIST } from "./constants";

export function containsNotAllowedWord(richiesta) {
  const testoCompleto = `${richiesta.titolo} ${richiesta.autore} ${richiesta.libro}`;

  for (let parola of BLACKLIST) {
    if (testoCompleto.toLowerCase().includes(parola.toLowerCase())) {
      return true;
    }
  }
  
  return false;
}