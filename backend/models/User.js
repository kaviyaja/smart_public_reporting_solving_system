import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const User = sequelize.define(
    "User",
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true
        },

        full_name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },

        email: {
            type: DataTypes.STRING(150),
            allowNull: false,
            unique: true,
            validate: {
                isEmail: true
            }
        },

        phone: {
            type: DataTypes.STRING(15),
            allowNull: false,
            unique: true
        },

        password: {
            type: DataTypes.STRING,
            allowNull: false
        },

        role: {
            type: DataTypes.ENUM("user", "admin"),
            defaultValue: "user"
        },

        profile_image: {
            type: DataTypes.STRING,
            defaultValue: null
        },

        is_active: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },

        email_verified: {
            type: DataTypes.BOOLEAN,
            defaultValue: false
        },

        last_login: {
            type: DataTypes.DATE
        },

        reset_password_token: {
            type: DataTypes.STRING
        },

        reset_password_expiry: {
            type: DataTypes.DATE
        },

        deleted_at: {
            type: DataTypes.DATE
        }
    },
    {
        tableName: "users",

        timestamps: true,

        createdAt: "created_at",

        updatedAt: "updated_at"
    }
);

export default User;