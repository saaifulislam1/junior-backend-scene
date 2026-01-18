// src/config/db.js
const { PrismaClient } = require("@prisma/client");
const { PrismaMariaDb } = require("@prisma/adapter-mariadb");

const adapter = new PrismaMariaDb(process.env.DATABASE_URL);

const prisma = new PrismaClient({
  adapter,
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
