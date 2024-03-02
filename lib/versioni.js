import { notFound } from "next/navigation";

export async function getVersioni() {
  const response = await fetch(
    "https://prova-376b0-default-rtdb.firebaseio.com/versioni.json",
    { cache: "no-cache" },
  );
  const data = await response.json();
  //Ritorno solamente titolo e autore
  let result = [];
  Object.keys(data).map((element) => {
    result.push({
      id: element,
      titolo: data[element].titolo,
      autore: data[element].autore,
    });
  });
  return result;
}
export async function getVersione(idVersione) {
  try {
    const response = await fetch(
      `https://prova-376b0-default-rtdb.firebaseio.com/versioni/${idVersione}.json`,
    );
    const data = await response.json();
    if (data) return data;
    notFound();
  } catch (error) {
    notFound();
  }
}
