import { notFound } from "next/navigation";

export async function getAutori() {
  const response = await fetch(
    "https://splash-greco-default-rtdb.europe-west1.firebasedatabase.app/autori.json",
    { cache: "no-cache" },
  );
  const data = await response.json();
  //Ritorno solo l'autore senza "Autore Sconosciuto"
  let result = [];
  Object.keys(data).map((element) => {
    result.push(data[element].autore);
  });
  return result;
}
export async function getVersioni() {
  const response = await fetch(
    "https://splash-greco-default-rtdb.europe-west1.firebasedatabase.app/versioni.json",
  );
  const data = await response.json();
  //Ritorno solamente titolo e autore
  let result = [];
  Object.keys(data).map((element) => {
    result.push({
      id: element,
      titolo: data[element].titolo,
      autore: data[element].autore,
      libro: data[element].libro,
      versioneGreca: !data[element].versioneGreca ? false : true,
    });
  });
  return result;
}
export async function getVersione(idVersione) {
  try {
    const response = await fetch(
      `https://splash-greco-default-rtdb.europe-west1.firebasedatabase.app/versioni/${idVersione}.json`,
    );
    const data = await response.json();
    if (data) return data;
    notFound();
  } catch (error) {
    notFound();
  }
}
