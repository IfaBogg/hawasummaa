'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/auth";    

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
        <div style={{ maxWidth: "800px", margin: "50px auto", padding: "20px", border: "5px solid #f0b3b3", borderRadius: "5px", backgroundColor: "#fff0f0", fontFamily: 'Arial, sans-serif', alignItems: 'center' }}>
            <h2 style={{ textAlign: "center" }}>Login</h2>  
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{
                        width: '400px',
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
                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit" disabled={loading} 
                style={{color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', backgroundColor: loading ? '#ccc' : '#008000', margin: '10px' }}>

                    {loading ? "Logging in..." : "Login"}

                </button>
            </form>

            <p style={{ textAlign: "center", marginTop: "20px" }}>
                Don&#39;t have an account? <a href="/register" style={{color: 'green'}}>Register here</a>
            </p>

        </div>
    );

}