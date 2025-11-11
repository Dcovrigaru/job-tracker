import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MONGO CONNECTED SUCCESSFULLY");
  } catch (error) {
    console.error("Error connection to MONGODB", error);
    process.exit(1);
  }
}
