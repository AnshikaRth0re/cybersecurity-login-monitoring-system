
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/user");
const LoginLog = require("../models/LoginLog");

const router = express.Router();


// ================= REGISTER =================

router.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        // Admin emails (.env me listed) ko admin role do
        const adminEmails = (process.env.ADMIN_EMAILS || "")
            .split(",")
            .map((e) => e.trim().toLowerCase());

        const isAdmin = adminEmails.includes(email.toLowerCase());

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: isAdmin ? "admin" : "user"
        });

        res.json({
            message: "User registered successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// ================= LOGIN =================

router.post("/login", async (req, res) => {
    try {

        const { email, password } = req.body;

        // User find karo
        const user = await User.findOne({ email });


        // ================= USER NOT FOUND =================

        if (!user) {

            await LoginLog.create({
                email,
                ipAddress: req.ip,
                status: "FAILED",
                userAgent: req.headers["user-agent"]
            });

            return res.status(401).json({
                message: "Invalid email or password"
            });
        }


        // ================= CHECK ACCOUNT BLOCKED =================

        if (user.isBlocked) {

            return res.status(403).json({
                message: "Account is blocked due to too many failed login attempts"
            });
        }


        // ================= CHECK PASSWORD =================

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );


        // ================= WRONG PASSWORD =================

        if (!isMatch) {

            // Failed attempts increase
            user.failedAttempts += 1;


            // 5 attempts complete
            if (user.failedAttempts >= 5) {
                user.isBlocked = true;
            }


            // User save karo
            await user.save();


            // Login attempt log karo
            await LoginLog.create({
                email,
                ipAddress: req.ip,
                status: "FAILED",
                userAgent: req.headers["user-agent"]
            });


            // Account blocked
            if (user.isBlocked) {

                return res.status(403).json({
                    message: "Account blocked due to 5 failed login attempts"
                });
            }


            // Normal wrong password
            return res.status(401).json({
                message: `Invalid password. Attempt ${user.failedAttempts}/5`
            });
        }


        // ================= SUCCESSFUL LOGIN =================

        // Failed attempts reset
        user.failedAttempts = 0;
        user.isBlocked = false;

        await user.save();


        // Successful login log
        await LoginLog.create({
            email,
            ipAddress: req.ip,
            status: "SUCCESS",
            userAgent: req.headers["user-agent"]
        });


        // ================= JWT TOKEN =================

        const token = jwt.sign(
            {
                id: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );


        // ================= RESPONSE =================

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });


    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});


module.exports = router;