'use client';

import { register } from "@/services/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters");
            return;
        }

        setLoading(true);
        const result = await register(name, email, password);

        if (result.success) {
            setSuccess(true);
            setTimeout(() => router.push("/"), 2000);
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    /* ================= SUCCESS ================= */
    if (success) {
        return (
            <div style={styles.center}>
                <div style={styles.card}>
                    <h2 style={{ color: "#4CAF50" }}>✅ Registration Successful</h2>
                    <p>Redirecting...</p>
                </div>
            </div>
        );
    }

    /* ================= MAIN ================= */
    return (
        <div style={styles.center}>
            <div style={styles.card}>
                <h2 style={styles.title}>🆕 Create Account</h2>

                <form onSubmit={handleSubmit} style={styles.form}>

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        style={styles.input}
                    />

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

                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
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
                        {loading ? "Creating..." : "Register"}
                    </button>

                </form>

                <p style={styles.footer}>
                    Already have an account?{" "}
                    <Link href="/login" style={styles.link}>
                        Login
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