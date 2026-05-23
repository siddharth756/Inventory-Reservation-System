import dotenv from "dotenv";

import app from "./app.js";

import sequelize from "./config/db.js";

import "./models/index.js";

import expireReservationJob from "./jobs/expireReservation.job.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await sequelize.authenticate();

    console.log("Database Connected");

    await sequelize.sync({ alter: true });

    console.log("Database Synced");

    expireReservationJob();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log("Database connection failed", error);
  }
};

startServer();
