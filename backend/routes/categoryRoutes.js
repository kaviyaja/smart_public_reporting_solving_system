import express from "express";
import { Category } from "../models/index.js";

const router = express.Router();

// Get All Categories
router.get("/", async (req, res) => {

    try {

        const categories = await Category.findAll({

            order: [["name", "ASC"]]

        });

        res.json({

            success: true,

            data: categories

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

});

export default router;