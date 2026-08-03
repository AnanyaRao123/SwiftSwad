import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (req, res) => {
    const { name, email, password, phone, address } = req.body;
    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please fill all required fields"
        });
    }
    const checkUserQuery =
    "SELECT * FROM users WHERE email = ?";
    db.query(checkUserQuery, [email], async (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err
            });
        }
        if (result.length > 0) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }
        else {
            const hashedPassword = await bcrypt.hash(password, 10);
            const insertUserQuery = `
            INSERT INTO users (name, email, password, phone, address)
            VALUES (?, ?, ?, ?, ?)
            `;
            db.query(
                insertUserQuery,
                [name, email, hashedPassword, phone, address],
                (err) => {
                    if (err) {
                        return res.status(500).json({
                            message: "Registration Failed",
                            error: err
                        });
                    }

                    res.status(201).json({
                        message: "User Registered Successfully"
                    });
                }
            );
        }
    });
};
export const loginUser = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Please enter email and password"
        });
    }

    const query = "SELECT * FROM users WHERE email = ?";

    db.query(query, [email], async (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const user = result[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                user_id: user.user_id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.status(200).json({
            message: "Login Successful",
            token,
            user: {
                user_id: user.user_id,
                name: user.name,
                email: user.email
            }
        });
    });
};