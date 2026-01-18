require("dotenv/config");
const app = require("./app");
const { connectDB, disconnectDB } = require("./config/db");

const port = process.env.PORT;

async function start() {
  await connectDB();
  const server = app.listen(port, () => {
    console.log(`listning on ${port}`);
  });

  // graceful shutdown
  process.on("SIGINT", async () => {
    console.log("\nShutting down...");
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  });
}

start();
