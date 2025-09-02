import app from "./app.js";
import config from "./config/config.js";
import { sequelize, connect } from "./database/database.js";
import { createDefaultData } from "./seed/defaultdata.js";

import "./models/user.model.js";
import "./models/note.model.js";
import "./models/category.model.js";

import { setupAssociations } from "./database/associations.js";

async function main() {
  await connect();

  setupAssociations();

  await sequelize.sync({ alter: true });
  await createDefaultData();
  console.log("📦 Models synchronized with the database.");

  const server = app.listen(config.port, () => {
    console.log(`✅ Server is running on port ${config.port}`);
  });

  server.on("error", (err) => {
    console.error(`❌ Error starting server: ${err.message}`);
  });
}

main();

