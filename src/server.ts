import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import app from "./app";

const PORT = process.env.PORT ?? 3004;
const MONGODB_URL = process.env.MONGODB_URL;

if (!MONGODB_URL) {
  console.log("MONGODB_URL topilmadi: .env.example dan .env yarating");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URL)
  .then(() => {
    console.log("MongoDB ga ulandi");
    app.listen(PORT, () => {
      console.log(`Camping server ${PORT} portda ishlayapti`);
    });
  })
  .catch((err) => {
    console.log("MongoDB ga ulanishda xato:", err);
    process.exit(1);
  });
