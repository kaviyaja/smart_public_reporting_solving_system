import express from "express";

import {

    createIssue,
    getAllIssues,
    getMyIssues,
    updateIssue,
    deleteIssue

} from "../controllers/issueController.js";

import { verifyToken } from "../middleware/authMiddleware.js";

import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, upload.single("image"), createIssue);

router.get("/", verifyToken, getAllIssues);

router.get("/my", verifyToken, getMyIssues);

router.put("/:id", verifyToken, updateIssue);

router.delete("/:id", verifyToken, deleteIssue);

export default router;