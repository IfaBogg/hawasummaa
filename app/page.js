'use client'

import { useState, useEffect } from "react";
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

 
    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Welcome to Hawasummaa</h1>
            {loading ? (
                <p>Loading...</p>
            ) : user ? (
                <div>
                    <h2 style={{ color: 'green' }}>You are logged in!</h2>
                    <p>Hello, {user.name}!</p>
                    <p style={{ color: 'blue' }}>Your email: {user.email}</p>
                    <p style={{ color: 'blue' }}>Your user ID: {user.id}</p>


                    <button onClick={handleLogout} style={{color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', backgroundColor: '#008000' }}>
                        Logout
                    </button>

                </div>

            ) : (

                <div style={{ border: "5px solid #7ffa0c", borderRadius: "5px", backgroundColor: "#fff0f0", display: 'inline-block', padding: '20px' }}>
                      <p>Please log in to access more features.</p>                   
                      <h3>Login with Appwrite</h3>
                      <a href="/login" style={{color: 'green'}}>
                        Login
                      </a>
                      <h3> Register with Appwrite</h3>
                      <a href="/register" style={{color: 'green'}}>
                        Register
                      </a>  

                  </div>
  
              )}
        </div>
    );
}