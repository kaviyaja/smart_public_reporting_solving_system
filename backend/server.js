import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";
import morgan from "morgan";
import path from "path";
import { fileURLToPath } from "url";

import sequelize from "./config/database.js";
import logger from "./utils/logger.js";

import "./models/index.js";

// ===============================
// Import Routes
// ===============================

import authRoutes from "./routes/authRoutes.js";
import issueRoutes from "./routes/issueRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";

dotenv.config();

const app = express();

// ===============================
// File Path
// ===============================

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ===============================
// Global Middlewares
// ===============================

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// ===============================
// Static Folder
// ===============================

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===============================
// API Routes
// ===============================

app.use("/api/auth", authRoutes);

app.use("/api/issues", issueRoutes);

app.use("/api/categories", categoryRoutes);

app.use("/api/admin", adminRoutes);

// ===============================
// Health Check
// ===============================

app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Smart Public Issue Reporting API Running"

    });

});

// ===============================
// Unknown Routes
// ===============================

app.use("*", (req, res) => {

    res.status(404).json({

        success: false,

        message: "Route Not Found"

    });

});

// ===============================
// Start Server
// ===============================

const PORT = process.env.PORT || 5000;

const startServer = async () => {

    try {

        await sequelize.authenticate();

        logger.success("PostgreSQL Connected Successfully");

        await sequelize.sync({

            alter: true

        });

        logger.success("Database Synced Successfully");

        app.listen(PORT, () => {

            logger.success(`🚀 Server Running On Port ${PORT}`);

            logger.info(`🌍 http://localhost:${PORT}`);

        });

    }

    catch (error) {

        logger.error(error.message);

        process.exit(1);

    }

};

startServer();