const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient({});

async function ConnectDB() {
  try {
    await prisma.$connect();
    console.log("Database connection successFull");
  } catch (error) {
    console.error("Database Connection failed", error);
    process.exit(1);
  }
}

async function DisconnectDB() {
  try {
    await prisma.$disconnect();
    console.log("Database disconnected !!!");
  } catch (error) {
    console.error("Failed to disconnect DB", error);
  }
}

module.exports = { prisma, ConnectDB, DisconnectDB };
