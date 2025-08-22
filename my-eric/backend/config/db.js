import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Database qoşuldu");
  } catch (err) {
    console.error("❌ Database qoşulmadı:", err);
    process.exit(1);
  }
};

// Burada default export edirik
export default connectDB;
