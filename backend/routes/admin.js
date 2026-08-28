
const express = require("express");
const User = require("../models/user");
const authMiddleware = require("../middleware/authMiddleware");
const LoginLog = require("../models/LoginLog");

const router = express.Router();


// ================= UNBLOCK USER =================

router.put(
    "/unblock/:email",
    authMiddleware,
    async (req, res) => {

        try {

            // ================= ADMIN CHECK =================

            if (req.user.role !== "admin") {
                return res.status(403).json({
                    message: "Access denied. Admin only."
                });
            }


            // ================= GET EMAIL =================

            const email = req.params.email;


            // ================= FIND USER =================

            const user = await User.findOne({ email });

            if (!user) {
                return res.status(404).json({
                    message: "User not found"
                });
            }


            // ================= UNBLOCK ACCOUNT =================

            user.failedAttempts = 0;
            user.isBlocked = false;

            await user.save();


            // ================= RESPONSE =================

            res.json({
                message: "Account unblocked successfully",
                email: user.email
            });


        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }
    }
);


// ================= SECURITY DASHBOARD =================

router.get(
    "/dashboard",
    authMiddleware,
    async (req, res) => {

        try {

            // ================= ADMIN CHECK =================

            if (req.user.role !== "admin") {
                return res.status(403).json({
                    message: "Access denied. Admin only."
                });
            }


            // ================= TOTAL LOGIN ATTEMPTS =================

            const totalAttempts = await LoginLog.countDocuments();


            // ================= FAILED LOGINS =================

            const failedLogins = await LoginLog.countDocuments({
                status: "FAILED"
            });


            // ================= SUCCESSFUL LOGINS =================

            const successfulLogins = await LoginLog.countDocuments({
                status: "SUCCESS"
            });


            // ================= BLOCKED ACCOUNTS =================

            const blockedAccounts = await User.countDocuments({
                isBlocked: true
            });


            // ================= RESPONSE =================

            res.json({
                totalAttempts,
                failedLogins,
                successfulLogins,
                blockedAccounts
            });


        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }
    }
);
// ================= RECENT LOGIN ATTEMPTS =================

router.get(
    "/login-logs",
    authMiddleware,
    async (req, res) => {

        try {

            // Admin check
            if (req.user.role !== "admin") {
                return res.status(403).json({
                    message: "Access denied. Admin only."
                });
            }

            // Latest 20 login attempts
            const logs = await LoginLog.find()
                .sort({ createdAt: -1 })
                .limit(20);

            res.json({
                count: logs.length,
                logs
            });

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }
    }
);
// ================= SUSPICIOUS IPs =================

router.get(
    "/suspicious-ips",
    authMiddleware,
    async (req, res) => {

        try {

            // Admin check
            if (req.user.role !== "admin") {
                return res.status(403).json({
                    message: "Access denied. Admin only."
                });
            }

            // Failed login ko IP ke according group karo
            const suspiciousIPs = await LoginLog.aggregate([
                {
                    $match: {
                        status: "FAILED"
                    }
                },
                {
                    $group: {
                        _id: "$ipAddress",
                        failedAttempts: {
                            $sum: 1
                        }
                    }
                },
                {
                    $match: {
                        failedAttempts: {
                            $gte: 5
                        }
                    }
                },
                {
                    $sort: {
                        failedAttempts: -1
                    }
                }
            ]);

            res.json({
                suspiciousIPs
            });

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }
    }
);
router.get("/login-logs", authMiddleware, async (req, res) => {
    try {
        // Sirf admin access kar sakta hai
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Access denied. Admin only."
            });
        }

        const logs = await LoginLog.find()
            .sort({ createdAt: -1 })
            .limit(100);

        res.json(logs);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;