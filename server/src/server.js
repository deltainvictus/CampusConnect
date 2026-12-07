
import "./config/env.js";

import app from "./app.js";
import pool from "./config/database.js";

const PORT = process.env.PORT || 5001;

const startServer = async () => {
  try {
    await pool.query("SELECT NOW()");

    console.log("PostgreSQL connected successfully!");

    app.listen(PORT, () => {
      console.log(`CampusConnect API running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
