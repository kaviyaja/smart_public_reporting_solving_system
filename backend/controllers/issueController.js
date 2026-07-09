import { Issue } from "../models/index.js";

// ======================================================
// Create New Issue
// ======================================================

export const createIssue = async (req, res) => {

    try {

        const {
            title,
            description,
            priority,
            address,
            city,
            state,
            postal_code,
            latitude,
            longitude,
            category_id
        } = req.body;

        const image_url = req.file ? req.file.filename : null;

        const issue = await Issue.create({

            title,
            description,
            priority,
            address,
            city,
            state,
            postal_code,
            latitude,
            longitude,
            image_url,
            category_id,
            reported_by: req.user.id

        });

        return res.status(201).json({

            success: true,
            message: "Issue Reported Successfully",
            data: issue

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ======================================================
// Get All Issues
// ======================================================

export const getAllIssues = async (req, res) => {

    try {

        const issues = await Issue.findAll({

            order: [["created_at", "DESC"]]

        });

        return res.status(200).json({

            success: true,
            total: issues.length,
            data: issues

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ======================================================
// Get Logged In User Issues
// ======================================================

export const getMyIssues = async (req, res) => {

    try {

        const issues = await Issue.findAll({

            where: {

                reported_by: req.user.id

            },

            order: [["created_at", "DESC"]]

        });

        return res.status(200).json({

            success: true,
            total: issues.length,
            data: issues

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ======================================================
// Update Issue
// ======================================================

export const updateIssue = async (req, res) => {

    try {

        const issue = await Issue.findByPk(req.params.id);

        if (!issue) {

            return res.status(404).json({

                success: false,
                message: "Issue Not Found"

            });

        }

        if (issue.reported_by !== req.user.id) {

            return res.status(403).json({

                success: false,
                message: "You can only update your own issue."

            });

        }

        const {
            title,
            description,
            priority,
            address,
            city,
            state,
            postal_code,
            latitude,
            longitude
        } = req.body;

        await issue.update({

            title,
            description,
            priority,
            address,
            city,
            state,
            postal_code,
            latitude,
            longitude

        });

        return res.status(200).json({

            success: true,
            message: "Issue Updated Successfully",
            data: issue

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};

// ======================================================
// Delete Issue
// ======================================================

export const deleteIssue = async (req, res) => {

    try {

        const issue = await Issue.findByPk(req.params.id);

        if (!issue) {

            return res.status(404).json({

                success: false,
                message: "Issue Not Found"

            });

        }

        if (issue.reported_by !== req.user.id) {

            return res.status(403).json({

                success: false,
                message: "You can only delete your own issue."

            });

        }

        await issue.destroy();

        return res.status(200).json({

            success: true,
            message: "Issue Deleted Successfully"

        });

    }

    catch (error) {

        return res.status(500).json({

            success: false,
            message: error.message

        });

    }

};