import { User, Issue, Category } from "../models/index.js";

// =======================================
// Dashboard Statistics
// =======================================

export const getDashboard = async (req, res) => {

    try {

        const totalUsers = await User.count();

        const totalIssues = await Issue.count();

        const pendingIssues = await Issue.count({

            where: {

                status: "Pending"

            }

        });

        const assignedIssues = await Issue.count({

            where: {

                status: "Assigned"

            }

        });

        const inProgressIssues = await Issue.count({

            where: {

                status: "In Progress"

            }

        });

        const resolvedIssues = await Issue.count({

            where: {

                status: "Resolved"

            }

        });

        res.status(200).json({

            success: true,

            data: {

                totalUsers,

                totalIssues,

                pendingIssues,

                assignedIssues,

                inProgressIssues,

                resolvedIssues

            }

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// View All Issues
// =======================================

export const getAllReportedIssues = async (req, res) => {

    try {

        const issues = await Issue.findAll({

            order: [["created_at", "DESC"]]

        });

        res.status(200).json({

            success: true,

            total: issues.length,

            data: issues

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// Update Issue Status
// =======================================

export const updateIssueStatus = async (req, res) => {

    try {

        const issue = await Issue.findByPk(req.params.id);

        if (!issue) {

            return res.status(404).json({

                success: false,

                message: "Issue Not Found"

            });

        }

        const { status } = req.body;

        issue.status = status;

        await issue.save();

        res.status(200).json({

            success: true,

            message: "Issue Status Updated",

            data: issue

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// View All Users
// =======================================

export const getAllUsers = async (req, res) => {

    try {

        const users = await User.findAll({

            attributes: {

                exclude: [

                    "password",

                    "reset_password_token",

                    "reset_password_expiry"

                ]

            }

        });

        res.status(200).json({

            success: true,

            total: users.length,

            data: users

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// View Categories
// =======================================

export const getCategories = async (req, res) => {

    try {

        const categories = await Category.findAll();

        res.status(200).json({

            success: true,

            total: categories.length,

            data: categories

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// Add Category
// =======================================

export const addCategory = async (req, res) => {

    try {

        const { name, description } = req.body;

        const category = await Category.create({

            name,

            description

        });

        res.status(201).json({

            success: true,

            message: "Category Created",

            data: category

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// Update Category
// =======================================

export const updateCategory = async (req, res) => {

    try {

        const category = await Category.findByPk(req.params.id);

        if (!category) {

            return res.status(404).json({

                success: false,

                message: "Category Not Found"

            });

        }

        await category.update(req.body);

        res.status(200).json({

            success: true,

            message: "Category Updated",

            data: category

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// Delete Category
// =======================================

export const deleteCategory = async (req, res) => {

    try {

        const category = await Category.findByPk(req.params.id);

        if (!category) {

            return res.status(404).json({

                success: false,

                message: "Category Not Found"

            });

        }

        await category.destroy();

        res.status(200).json({

            success: true,

            message: "Category Deleted Successfully"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};