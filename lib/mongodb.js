import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const options = {};

if (!uri) {
  throw new Error("Please add your Mongo URI to .env.local");
}

let client;
let clientPromise;

// Controlla se siamo durante la build e se dobbiamo skippare il DB
const shouldSkipDB =
  process.env.SKIP_BUILD_DB === "true" ||
  process.env.NEXT_PHASE === "phase-production-build";

if (shouldSkipDB) {
  // Durante la build, restituisci una promise che non si connette
  clientPromise = Promise.resolve({
    db: () => ({
      collection: () => ({
        find: () => ({ toArray: () => Promise.resolve([]) }),
        findOne: () => Promise.resolve(null),
        insertOne: () => Promise.resolve({}),
        updateOne: () => Promise.resolve({}),
        deleteOne: () => Promise.resolve({}),
      }),
    }),
  });
} else if (process.env.NODE_ENV === "development") {
  // Usa una variabile globale per evitare riconnessioni infinite a causa di hot reload
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In produzione basta una connessione
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

export default clientPromise;