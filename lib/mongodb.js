import { MongoClient } from "mongodb";

let clientPromise;

if (process.env.SKIP_BUILD_DB === "true" || !process.env.MONGODB_URI) {
  console.log("⚡ SKIP_BUILD_DB active: returning null client");
  clientPromise = Promise.resolve(null); // fallback
} else {
  const uri = process.env.MONGODB_URI;

  let client;

  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      client = new MongoClient(uri);
      global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
  } else {
    client = new MongoClient(uri);
    clientPromise = client.connect();
  }
}

export default clientPromise;
