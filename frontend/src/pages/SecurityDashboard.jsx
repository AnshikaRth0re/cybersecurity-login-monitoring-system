
import { useEffect, useState } from "react";
import MatrixRain from "../components/MatrixRain";

function SecurityDashboard() {
    const [dashboard, setDashboard] = useState(null);
    const [logs, setLogs] = useState([]);
    const [suspiciousIPs, setSuspiciousIPs] = useState([]);
    const [error, setError] = useState("");
    const [unblockEmail, setUnblockEmail] = useState("");
    const [unblockMsg, setUnblockMsg] = useState("");

    useEffect(() => {
        fetchDashboard();
        fetchLogs();
        fetchSuspiciousIPs();
    }, []);

    // ================= TOKEN =================

    const getToken = () => {
        return localStorage.getItem("token");
    };

    // ================= DASHBOARD =================

    const fetchDashboard = async () => {
        try {
            const token = getToken();

            if (!token) {
                setError("Please login first.");
                return;
            }

            const response = await fetch(
                "http://localhost:3000/api/admin/dashboard",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to load dashboard");
            }

            setDashboard(data);

        } catch (error) {
            console.error("Dashboard Error:", error);
            setError(error.message);
        }
    };

    // ================= LOGIN LOGS =================

    const fetchLogs = async () => {
        try {
            const token = getToken();

            if (!token) return;

            const response = await fetch(
                "http://localhost:3000/api/admin/login-logs",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to load login logs");
            }

            // Backend agar directly array bhej raha hai
            if (Array.isArray(data)) {
                setLogs(data);
            } else {
                setLogs(data.logs || []);
            }

        } catch (error) {
            console.error("Login Logs Error:", error);
        }
    };

    // ================= SUSPICIOUS IPs =================

    const fetchSuspiciousIPs = async () => {
        try {
            const token = getToken();

            if (!token) return;

            const response = await fetch(
                "http://localhost:3000/api/admin/suspicious-ips",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load suspicious IPs"
                );
            }

            setSuspiciousIPs(data.suspiciousIPs || []);

        } catch (error) {
            console.error("Suspicious IP Error:", error);
        }
    };

    // ================= UNBLOCK USER =================

    const handleUnblock = async (e) => {
        e.preventDefault();

        try {
            const token = getToken();

            if (!token) return;

            const response = await fetch(
                `http://localhost:3000/api/admin/unblock/${unblockEmail}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to unblock");
            }

            setUnblockMsg(`✅ ${data.message}`);
            setUnblockEmail("");

            // Dashboard stats refresh karo
            fetchDashboard();

        } catch (err) {
            console.error("Unblock Error:", err);
            setUnblockMsg(`❌ ${err.message}`);
        }
    };

    // ================= LOADING =================

    if (error) {
        return (
            <div style={{ padding: "30px" }}>
                <h2>❌ {error}</h2>

                <p>
                    Make sure you are logged in with an admin account.
                </p>
            </div>
        );
    }

    if (!dashboard) {
        return (
            <div style={{ padding: "30px" }}>
                <h2>Loading Security Dashboard...</h2>
            </div>
        );
    }

    // ================= UI =================

    return (
        <div
            className="fade-up"
            style={{
                padding: "30px",
                fontFamily: "Arial",
                minHeight: "100vh",
                background: "radial-gradient(ellipse at top, #0a1a2f 0%, #05080f 70%)",
                color: "#7dd3fc"
            }}
        >
            <MatrixRain />
            <div className="scanline" />

            <h1
                className="neon-title"
                style={{
                    color: "#22d3ee",
                    textShadow: "0 0 15px rgba(34, 211, 238, 0.6)",
                    fontFamily: "'Consolas', monospace"
                }}
            >
                🔐 Security Dashboard
            </h1>

            {/* ================= UNBLOCK FORM ================= */}

            <div style={{ marginTop: "20px", padding: "20px", background: "#0b1626", border: "1px solid #164e63", borderRadius: "12px" }}>
                <h3 style={{ color: "#22d3ee" }}>🔓 Unblock Account</h3>

                <form onSubmit={handleUnblock}>
                    <input
                        type="email"
                        value={unblockEmail}
                        onChange={(e) => setUnblockEmail(e.target.value)}
                        placeholder="Enter blocked user's email"
                        required
                        style={{
                            padding: "10px",
                            width: "280px",
                            marginRight: "10px",
                            background: "#05080f",
                            color: "#22d3ee",
                            border: "1px solid #164e63",
                            borderRadius: "6px"
                        }}
                    />

                    <button
                        type="submit"
                        className="cyber-btn"
                        style={{
                            padding: "10px 20px",
                            cursor: "pointer",
                            background: "linear-gradient(90deg, #0891b2, #22d3ee)",
                            color: "#05080f",
                            border: "none",
                            borderRadius: "6px",
                            fontWeight: "bold",
                            fontFamily: "'Consolas', monospace",
                            textTransform: "uppercase"
                        }}
                    >
                        Unblock
                    </button>
                </form>

                {unblockMsg && (
                    <p
                        style={{
                            marginTop: "10px",
                            fontFamily: "'Consolas', monospace",
                            color: unblockMsg.startsWith("✅") ? "#00ff9d" : "rgb(248, 113, 113)"
                        }}
                    >
                        {unblockMsg}
                    </p>
                )}
            </div>

            {/* ================= CARDS ================= */}

            <div
                style={{
                    display: "flex",
                    gap: "20px",
                    marginTop: "30px",
                    flexWrap: "wrap"
                }}
            >

                <div
                    className="cyber-card fade-up-delay-1"
                    style={{
                        padding: "20px",
                        background: "#0b1626",
                        border: "1px solid #164e63",
                        borderRadius: "10px",
                        minWidth: "180px"
                    }}
                >
                    <h3 style={{ color: "#22d3ee" }}>Total Attempts</h3>
                    <h2>{dashboard.totalAttempts || 0}</h2>
                </div>


                <div
                    className="cyber-card fade-up-delay-1"
                    style={{
                        padding: "20px",
                        background: "#0b1626",
                        border: "1px solid #164e63",
                        borderRadius: "10px",
                        minWidth: "180px"
                    }}
                >
                    <h3 style={{ color: "#22d3ee" }}>Failed Logins</h3>
                    <h2>{dashboard.failedLogins || 0}</h2>
                </div>


                <div
                    className="cyber-card fade-up-delay-1"
                    style={{
                        padding: "20px",
                        background: "#0b1626",
                        border: "1px solid #164e63",
                        borderRadius: "10px",
                        minWidth: "180px"
                    }}
                >
                    <h3 style={{ color: "#22d3ee" }}>Successful Logins</h3>
                    <h2>{dashboard.successfulLogins || 0}</h2>
                </div>


                <div
                    className="cyber-card fade-up-delay-1"
                    style={{
                        padding: "20px",
                        background: "#0b1626",
                        border: "1px solid #164e63",
                        borderRadius: "10px",
                        minWidth: "180px"
                    }}
                >
                    <h3 style={{ color: "#22d3ee" }}>Blocked Accounts</h3>
                    <h2>{dashboard.blockedAccounts || 0}</h2>
                </div>

            </div>


            {/* ================= LOGIN LOGS ================= */}

            <h2 style={{ marginTop: "40px" }}>
                📋 Recent Login Attempts
            </h2>

            {logs.length === 0 ? (
                <p>No login attempts found.</p>
            ) : (

                <table
                    cellPadding="10"
                    style={{
                        borderCollapse: "collapse",
                        width: "100%",
                        background: "#0b1626",
                        borderRadius: "10px",
                        border: "1px solid #164e63",
                        color: "#7dd3fc"
                    }}
                >

                    <thead>
                        <tr>
                            <th>Email</th>
                            <th>IP Address</th>
                            <th>Status</th>
                            <th>Time</th>
                        </tr>
                    </thead>

                    <tbody>

                        {logs.map((log) => (

                            <tr key={log._id}>

                                <td>{log.email}</td>

                                <td>{log.ipAddress}</td>

                                <td>
                                    {log.status === "FAILED"
                                        ? "❌ FAILED"
                                        : "✅ SUCCESS"}
                                </td>

                                <td>
                                    {log.createdAt
                                        ? new Date(
                                              log.createdAt
                                          ).toLocaleString()
                                        : "N/A"}
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>
            )}


            {/* ================= SUSPICIOUS IPs ================= */}

            <h2 style={{ marginTop: "40px" }}>
                🚨 Suspicious IP Addresses
            </h2>

            {suspiciousIPs.length === 0 ? (

                <p>✅ No suspicious IPs detected.</p>

            ) : (

                <ul>

                    {suspiciousIPs.map((ip) => (

                        <li key={ip._id}>

                            <strong>IP:</strong> {ip._id}

                            {" — "}

                            <strong>Failed Attempts:</strong>{" "}
                            {ip.failedAttempts}

                        </li>

                    ))}

                </ul>
            )}

        </div>
    );
}

export default SecurityDashboard;