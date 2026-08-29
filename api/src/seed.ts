import mongoose from "mongoose";
import { User } from "./models/User.js";
import { randomUUID } from "crypto";

const run = async () => {
  await mongoose.connect("mongodb://localhost/requformdb");
  const db = mongoose.connection;

  try {
  } catch (e) {
    console.log("Collections is empty or not found, skipping this drops.");
  }

  await new User({
    username: "baiteli",
    password: "kyro",
    token: randomUUID(),
  }).save();

  console.log("Fixtures created success!");
  await mongoose.connection.close();
};

run().catch((err) => {
  console.error("Error run fixtures:", err);
  mongoose.connection.close();
});
