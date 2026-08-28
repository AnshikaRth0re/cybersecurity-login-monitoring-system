import { useState } from "react";
import MatrixRain from "../components/MatrixRain";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:3000/api/auth/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ name, email, password })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Registration failed");
                return;
            }

            setMessage("Registered successfully! Ab login kar sakti ho ✅");

        } catch (error) {
            console.error("Register error:", error);
            setMessage("Server error. Please try again.");
        }
    };

    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxSizing: "border-box",
                padding: "20px"
            }}
        >
            <MatrixRain />
            <div className="scanline" />
            <div
            style={{
                width: "400px",
                maxWidth: "100%",
                padding: "30px",
                background: "#0b1626",
                border: "1px solid #164e63",
                borderRadius: "12px",
                boxShadow: "0 0 25px rgba(34, 211, 238, 0.2), inset 0 0 40px rgba(8, 145, 178, 0.05)"
            }}
        >
            <h1
                className="neon-title"
                style={{
                    color: "#22d3ee",
                    textShadow: "0 0 15px rgba(34, 211, 238, 0.6)",
                    fontFamily: "'Consolas', monospace"
                }}
            >
                📝 Register
            </h1>

            <form onSubmit={handleRegister}>

                <div style={{ marginBottom: "15px" }}>
                    <label>Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter name"
                        required
                        style={{ width: "100%", padding: "10px", marginTop: "5px", background: "#05080f", color: "#22d3ee", border: "1px solid #164e63", borderRadius: "6px", boxSizing: "border-box" }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email"
                        required
                        style={{ width: "100%", padding: "10px", marginTop: "5px", background: "#05080f", color: "#22d3ee", border: "1px solid #164e63", borderRadius: "6px", boxSizing: "border-box" }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        required
                        minLength={6}
                        style={{ width: "100%", padding: "10px", marginTop: "5px", background: "#05080f", color: "#22d3ee", border: "1px solid #164e63", borderRadius: "6px", boxSizing: "border-box" }}
                    />
                </div>

                <button
                    type="submit"
                    className="cyber-btn"
                    style={{
                        width: "100%",
                        padding: "10px",
                        cursor: "pointer",
                        background: "linear-gradient(90deg, #0891b2, #22d3ee)",
                        color: "#05080f",
                        border: "none",
                        borderRadius: "6px",
                        fontWeight: "bold",
                        fontFamily: "'Consolas', monospace",
                        textTransform: "uppercase",
                        letterSpacing: "1px"
                    }}
                >
                    Register
                </button>

            </form>

            {message && (
                <p
                    style={{
                        marginTop: "20px",
                        color: message.includes("successfully") ? "#00ff9d" : "rgb(248, 113, 113)",
                        fontFamily: "'Consolas', monospace"
                    }}
                >
                    {message}
                </p>
            )}

            <p style={{ marginTop: "15px", textAlign: "center", color: "#7dd3fc" }}>
                Already have an account? <a href="/login">Login here</a>
            </p>
            </div>
        </div>
    );
}

export default Register;




