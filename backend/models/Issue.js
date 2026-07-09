import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Issue = sequelize.define(
    "Issue",
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },

        title: {
            type: DataTypes.STRING,
            allowNull: false
        },

        description: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        priority: {
            type: DataTypes.ENUM("Low", "Medium", "High"),
            defaultValue: "Medium"
        },

        status: {
            type: DataTypes.ENUM(
                "Pending",
                "Assigned",
                "In Progress",
                "Resolved",
                "Rejected"
            ),
            defaultValue: "Pending"
        },

        address: {
            type: DataTypes.STRING
        },

        city: {
            type: DataTypes.STRING
        },

        state: {
            type: DataTypes.STRING
        },

        postal_code: {
            type: DataTypes.STRING
        },

        latitude: {
            type: DataTypes.DOUBLE
        },

        longitude: {
            type: DataTypes.DOUBLE
        },

        image_url: {
            type: DataTypes.STRING
        },

        resolution_notes: {
            type: DataTypes.TEXT
        }
    },
    {
        tableName: "issues",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: "updated_at"
    }
);

export default Issue;