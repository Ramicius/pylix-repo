import mongoose from "mongoose";

export async function connectMongo(uri: string) {
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, {});
}

export function mongoReady() {
  return mongoose.connection.readyState === 1;
}
