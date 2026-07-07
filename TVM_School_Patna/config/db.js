

// config/db.js
import mongoose from "mongoose";
import dns from "dns";

// Force Google DNS
dns.setServers(['8.8.8.8', '8.8.4.4']);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
    });
    
    console.log("✅ MongoDB Connected");
    console.log("📊 Host:", conn.connection.host);
    console.log("📊 Database:", conn.connection.name);
  } catch (error) {
    console.error("❌ MongoDB Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;