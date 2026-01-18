// src/config/db.js
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient({
  log:
    process.env.NODE_ENV === "development"
      ? ["query", "error", "warn"]
      : ["error"],
});

async function connectDB() {
  try {
    await prisma.$connect();
    console.log("✅ Database connected (Prisma + MySQL)");
  } catch (err) {
    console.error("❌ Database connection failed:", err);
    process.exit(1);

    // process.exit(0) ✅ = success / normal exit

    // process.exit(1) ❌ = error / failure
  }
}

async function disconnectDB() {
  try {
    await prisma.$disconnect();
    console.log("🛑 Database disconnected");
  } catch (err) {
    console.error("⚠️ Error during DB disconnect:", err);
  }
}

module.exports = { prisma, connectDB, disconnectDB };
