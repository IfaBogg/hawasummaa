'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/auth";    
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const result = await loginUser(email, password);

        if (result.success) {
            router.push("/");
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    return (
        <div style={styles.center}>
            <div style={styles.card}>
                <h2 style={styles.title}>🔐 Login</h2>

                <form onSubmit={handleSubmit} style={styles.form}>

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={styles.input}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={styles.input}
                    />

                    {error && (
                        <div style={styles.error}>
                            ❌ {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            ...styles.primaryBtn,
                            background: loading ? "#777" : "#4CAF50"
                        }}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p style={styles.footer}>
                    Don’t have an account?{" "}
                    <Link href="/register" style={styles.link}>
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}

/* ================= STYLES ================= */

const styles = {
    center: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#121212",
        fontFamily: "Arial",
        color: "#fff"
    },

    card: {
        width: "100%",
        maxWidth: "400px",
        background: "#1e1e1e",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.4)"
    },

    title: {
        textAlign: "center",
        marginBottom: "20px"
    },

    form: {
        display: "flex",
        flexDirection: "column",
        gap: "12px"
    },

    input: {
        padding: "10px",
        borderRadius: "6px",
        border: "1px solid #444",
        background: "#121212",
        color: "#fff",
        outline: "none"
    },

    primaryBtn: {
        padding: "10px",
        borderRadius: "6px",
        border: "none",
        color: "#fff",
        cursor: "pointer",
        marginTop: "10px"
    },

    error: {
        background: "#ff4d4d",
        padding: "10px",
        borderRadius: "6px",
        fontSize: "14px"
    },

    footer: {
        textAlign: "center",
        marginTop: "15px",
        fontSize: "14px",
        color: "#aaa"
    },

    link: {
        color: "#4CAF50",
        textDecoration: "none"
    }
};