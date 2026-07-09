import express from "express";

import {
    getDashboard,
    getAllReportedIssues,
    updateIssueStatus,
    getAllUsers,
    getCategories,
    addCategory,
    updateCategory,
    deleteCategory
} from "../controllers/adminController.js";

import { verifyToken } from "../middleware/authMiddleware.js";
import { verifyAdmin } from "../middleware/adminMiddleware.js";

const router = express.Router();

// ===============================
// Dashboard
// ===============================

router.get(
    "/dashboard",
    verifyToken,
    verifyAdmin,
    getDashboard
);

// ===============================
// Issues
// ===============================

router.get(
    "/issues",
    verifyToken,
    verifyAdmin,
    getAllReportedIssues
);

router.put(
    "/issues/:id/status",
    verifyToken,
    verifyAdmin,
    updateIssueStatus
);

// ===============================
// Users
// ===============================

router.get(
    "/users",
    verifyToken,
    verifyAdmin,
    getAllUsers
);

// ===============================
// Categories
// ===============================

router.get(
    "/categories",
    verifyToken,
    verifyAdmin,
    getCategories
);

router.post(
    "/categories",
    verifyToken,
    verifyAdmin,
    addCategory
);

router.put(
    "/categories/:id",
    verifyToken,
    verifyAdmin,
    updateCategory
);

router.delete(
    "/categories/:id",
    verifyToken,
    verifyAdmin,
    deleteCategory
);

export default router;