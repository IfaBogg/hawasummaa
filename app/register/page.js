'use client';

import { account } from "@/lib/appwrite";
import { register } from "@/services/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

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
            setError("Password must be at least 8 characters long");
            return;
        }

        setLoading(true);
        const result = await register( name, email, password );

        if (result.success) {
            setSuccess(true);
            setTimeout(() => {
                router.push("/");
            }, 2000);
        } else {
            setError(result.error);
        }
        setLoading(false);
    };

    if (success) {
        return (
            <div style={{ textAlign: "center", marginTop: "50px" }}>
                <h2>Registration successful!</h2>
                <p>Redirecting to login page...</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: "800px", margin: "50px auto", padding: "20px", border: "5px solid #f0b3b3", borderRadius: "5px", backgroundColor: "#fff0f0" }}>
            <h2 style={{ textAlign: "center" }}>Register New User</h2>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
                <label htmlFor="name">Name:</label>
                <input 
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    style={{
                        width: '400px',
                        padding: '8px',
                        marginBottom: '10px',
                        border: '2px solid #e47d7dee',
                        borderRadius: '6px' 
                    }}
                />
                <label htmlFor="email">Email:</label>
                <input 
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                        width: '100%',
                        padding: '8px',
                        border: '2px solid #e47d7dee',
                        borderRadius: '6px' 
                    }}
                />
                <label htmlFor="password">Password:</label>
                <input 
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                        width: '100%',
                        padding: '8px',
                        border: '2px solid #e47d7dee',
                        borderRadius: '6px' 
                    }}
                />
                <label htmlFor="confirmPassword">Confirm Password:</label>
                <input 
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    style={{
                        width: '100%',
                        padding: '8px',
                        border: '2px solid #e47d7dee',
                        borderRadius: '6px' 
                    }}
                />
                {error && <p style={{ color: "red" }}>{error}</p>}
                
                <button type="submit" disabled={loading} 
                style={{color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', backgroundColor: loading ? '#ccc' : '#008000', margin: '10px' }}>

                    {loading ? "Registering..." : "Register"}

                </button>

            </form>
            <p style={{ textAlign: "center", marginTop: "20px" }}>Already have an account? <a href="/login" style={{color: 'green'}}>Login here</a></p>
        </div>
    );

}