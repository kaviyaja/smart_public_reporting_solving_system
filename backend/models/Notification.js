import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Notification = sequelize.define(
    "Notification",
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },

        message: {
            type: DataTypes.TEXT,
            allowNull: false
        },

        is_read: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        }
    },
    {
        tableName: "notifications",
        timestamps: true,
        createdAt: "created_at",
        updatedAt: false
    }
);

export default Notification;