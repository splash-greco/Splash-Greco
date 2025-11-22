import clientPromise from "./mongodb";

export async function getVersioni() {
  const client = await clientPromise;
  const db = client.db("splashgreco");

  const versioni = await db.collection("versioni").find({}).toArray();

  // Ritorno solamente id, autore e titolo
  const normalizedVersioni = versioni.map((element) => ({
    id: element._id,
    titolo: element.titolo,
    autore: element.autore,
  }));

  return normalizedVersioni;
}

export async function getVersione(idVersione) {
  const client = await clientPromise;
  const db = client.db("splashgreco");

  const versione = await db.collection("versioni").findOne({ _id: idVersione });

  return versione;
}
