'use client'

import { useState, useEffect } from "react";
import Link from "next/link";
import { getCurrentUser, logoutUser } from "@/services/auth";

export default function Home() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            const result = await getCurrentUser();
            if (result.success) {
                setUser(result.user);
            }
            setLoading(false);
        };
        checkUser();
    }, []);

    const handleLogout = async () => {
        await logoutUser();
        setUser(null);
    };

    /* ================= UI ================= */

    return (
        <div style={styles.container}>

            <div style={styles.card}>
                <h1 style={styles.title}>🚀 Hawasummaa</h1>
                <h2>Welcome to Hawasummaa</h2>

                {loading ? (
                    <p>⏳ Loading...</p>
                ) : user ? (
                    <>
                        <h2 style={styles.success}>✅ Logged in</h2>

                        <div style={styles.userBox}>
                            <p><strong>Name:</strong> {user.name}</p>
                            <p><strong>Email:</strong> {user.email}</p>
                            <p><strong>ID:</strong> {user.id}</p>
                        </div>

                        {/* Actions */}
                        <div style={styles.actions}>
                            <Link href="/posts" style={styles.primaryBtn}>
                                📝 View Posts
                            </Link>                            
                        </div>

                        <button onClick={handleLogout} style={styles.logoutBtn}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <p style={{ color: "#aaa" }}>
                            Please login to continue
                        </p>

                        <div style={styles.actions}>
                            <Link href="/login" style={styles.primaryBtn}>
                                🔐 Login
                            </Link>

                            <Link href="/register" style={styles.secondaryBtn}>
                                🆕 Register
                            </Link>
                        </div>
                    </>
                )}
            </div>

        </div>
    );
}

/* ================= STYLES ================= */

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#121212",
        fontFamily: "Arial",
        color: "#fff"
    },

    card: {
        background: "#1e1e1e",
        padding: "40px",
        borderRadius: "12px",
        width: "100%",
        maxWidth: "500px",
        textAlign: "center",
        boxShadow: "0 8px 20px rgba(0,0,0,0.4)"
    },

    title: {
        marginBottom: "20px"
    },

    success: {
        color: "#4CAF50",
        marginBottom: "10px"
    },

    userBox: {
        background: "#2a2a2a",
        padding: "15px",
        borderRadius: "8px",
        marginBottom: "20px",
        textAlign: "left",
        fontSize: "14px"
    },

    actions: {
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        marginBottom: "20px",
        flexWrap: "wrap"
    },

    primaryBtn: {
        background: "#4CAF50",
        color: "#fff",
        padding: "10px 20px",
        borderRadius: "6px",
        textDecoration: "none"
    },

    secondaryBtn: {
        border: "1px solid #4CAF50",
        color: "#4CAF50",
        padding: "10px 20px",
        borderRadius: "6px",
        textDecoration: "none"
    },

    logoutBtn: {
        background: "#ff4d4d",
        color: "#fff",
        border: "none",
        padding: "10px 20px",
        borderRadius: "6px",
        cursor: "pointer"
    }
};