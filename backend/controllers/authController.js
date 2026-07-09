import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { User } from "../models/index.js";

// ======================================
// Register User
// ======================================

export const register = async (req, res) => {

    try {

        const {
            full_name,
            email,
            phone,
            password
        } = req.body;

        const userExists = await User.findOne({

            where: {

                email

            }

        });

        if (userExists) {

            return res.status(400).json({

                success: false,

                message: "Email already exists"

            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({

            full_name,

            email,

            phone,

            password: hashedPassword

        });

        const token = jwt.sign(

            {

                id: user.id,

                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "1d"

            }

        );

        res.status(201).json({

            success: true,

            message: "Registration Successful",

            token,

            user: {

                id: user.id,

                full_name: user.full_name,

                email: user.email,

                phone: user.phone,

                role: user.role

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

// ======================================
// Login User
// ======================================

export const login = async (req, res) => {

    try {

        const {

            email,

            password

        } = req.body;

        const user = await User.findOne({

            where: {

                email

            }

        });

        if (!user) {

            return res.status(400).json({

                success: false,

                message: "Invalid Email"

            });

        }

        const isMatch = await bcrypt.compare(

            password,

            user.password

        );

        if (!isMatch) {

            return res.status(400).json({

                success: false,

                message: "Invalid Password"

            });

        }

        const token = jwt.sign(

            {

                id: user.id,

                role: user.role

            },

            process.env.JWT_SECRET,

            {

                expiresIn: "1d"

            }

        );

        res.status(200).json({

            success: true,

            message: "Login Successful",

            token,

            user: {

                id: user.id,

                full_name: user.full_name,

                email: user.email,

                phone: user.phone,

                role: user.role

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