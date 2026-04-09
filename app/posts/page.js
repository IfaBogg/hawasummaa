'use client';

import { useState, useEffect } from "react";
import Link from "next/link";
import { getCurrentUser } from "@/services/auth";
import { createPost, getPosts, deletePost } from "@/services/database";

export default function PostsPage() {
    const [user, setUser] = useState(null);    
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState("");
    const [loading, setLoading] = useState(true);
    const [posting, setPosting] = useState(false);
    const [error, setError] = useState("");

    const loadPosts = async () => {
        const postsResult = await getPosts();
        if (postsResult.success) {
            setPosts(postsResult.posts);
        } else {
            setError("Error loading posts: " + postsResult.error);
        }
    };

    useEffect(() => {
        const init = async () => {
            setLoading(true);
            const userResult = await getCurrentUser();

            if (userResult.success) {
                setUser(userResult.user);
                await loadPosts();
            } else {
                setError("Please log in to view posts.");
            }

            setLoading(false);
        };

        init();
    }, []);

    const handleCreatePost = async (e) => {
        e.preventDefault();
        if (!newPost.trim() || !user) return;

        setPosting(true);
        setError("");

        const result = await createPost(user.id, user.email, user.name, newPost);

        if (result.success) {
            setNewPost("");
            await loadPosts();
        } else {
            setError("Error creating post: " + result.error);
        }

        setPosting(false);
    };

    const handleDeletePost = async (postId) => {
        if (!confirm("Delete this post?")) return;

        const result = await deletePost(postId);
        if (result.success) {
            await loadPosts();
        } else {
            setError("Error deleting post: " + result.error);
        }
    };

    /* ================= LOADING ================= */
    if (loading) {
        return (
            <div style={styles.center}>
                <h2>⏳ Loading...</h2>
            </div>
        );
    }

    /* ================= NOT LOGGED IN ================= */
    if (!user) {
        return (
            <div style={styles.center}>
                <div style={styles.authBox}>
                    <h2>🔒 Authentication Required</h2>
                    <p>Please login or register</p>

                    <div style={{ marginTop: "15px" }}>
                        <Link href="/login" style={styles.primaryBtn}>Login</Link>
                        <Link href="/register" style={styles.secondaryBtn}>Register</Link>
                    </div>
                </div>
            </div>
        );
    }

    /* ================= MAIN ================= */
    return (
        <div style={styles.container}>

            {/* Header */}
            <div style={styles.header}>
                <h2>📝 Posts</h2>
                <div style={styles.userInfo}>
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                </div>
            </div>

            {/* Create Post */}
            <div style={styles.card}>
                <form onSubmit={handleCreatePost}>
                    <textarea
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                        placeholder="What's on your mind?"
                        rows="4"
                        style={styles.textarea}
                        maxLength={500}
                    />

                    <div style={styles.postFooter}>
                        <span style={{ color: newPost.length > 450 ? "red" : "#888" }}>
                            {newPost.length}/500
                        </span>

                        <button
                            type="submit"
                            disabled={posting}
                            style={{
                                ...styles.primaryBtn,
                                background: posting ? "#999" : "#4CAF50"
                            }}
                        >
                            {posting ? "Posting..." : "Post"}
                        </button>
                    </div>
                </form>
            </div>

            {/* Error */}
            {error && (
                <div style={styles.error}>
                    ❌ {error}
                </div>
            )}

            {/* Posts */}
            <div style={styles.postsContainer}>
                {posts.length === 0 ? (
                    <p>No posts yet 🚀</p>
                ) : (
                    posts.map((post) => (
                        <div key={post.$id} style={styles.postCard}>

                            <div style={styles.postHeader}>
                                <div>
                                    <strong>{post.userName}</strong>
                                    <div style={styles.time}>
                                        {new Date(post.$createdAt).toLocaleString()}
                                    </div>
                                </div>

                                {post.userid === user.id && (
                                    <button
                                        onClick={() => handleDeletePost(post.$id)}
                                        style={styles.deleteBtn}
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>

                            <p style={styles.content}>{post.content}</p>

                            <div style={styles.postId}>
                                #{post.$id.substring(0, 8)}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Debug */}
            <div style={styles.debug}>
                <p>User ID: {user.id}</p>
                <p>Total Posts: {posts.length}</p>
                <p>Your Posts: {posts.filter(p => p.userid === user.id).length}</p>
            </div>

            {/* Nav */}
            <div style={{ textAlign: "center", marginTop: "20px" }}>
                <Link href="/" style={{ color: "#4CAF50" }}>← Home</Link>
            </div>
        </div>
    );
}

/* ================= STYLES ================= */
const styles = {
    container: {
    width: "100%",
    maxWidth: "1300px",
    margin: "20px auto",
    padding: "20px 40px", // more side spacing
    fontFamily: "Arial",
    color: "#fff"
    },

    center: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "80vh",
        flexDirection: "column"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "20px"
    },

    userInfo: {
        textAlign: "right",
        fontSize: "14px",
        color: "#aaa"
    },

    card: {
        background: "#1e1e1e",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "20px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
    },

    textarea: {
        width: "100%",
        padding: "10px",
        borderRadius: "8px",
        border: "1px solid #444",
        background: "#121212",
        color: "#fff",
        resize: "none"
    },

    postFooter: {
        display: "flex",
        justifyContent: "space-between",
        marginTop: "10px",
        alignItems: "center"
    },

    primaryBtn: {
        padding: "8px 16px",
        borderRadius: "6px",
        border: "none",
        color: "#fff",
        cursor: "pointer",
        textDecoration: "none",
        marginRight: "10px"
    },

    secondaryBtn: {
        padding: "8px 16px",
        borderRadius: "6px",
        border: "1px solid #4CAF50",
        color: "#4CAF50",
        textDecoration: "none"
    },

    error: {
        background: "#ff4d4d",
        padding: "10px",
        borderRadius: "8px",
        marginBottom: "15px"
    },

    postsContainer: {
        display: "flex",
        flexDirection: "column",
        gap: "15px"
    },

    postCard: {
        background: "#1e1e1e",
        padding: "15px",
        borderRadius: "10px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.3)"
    },

    postHeader: {
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "10px"
    },

    time: {
        fontSize: "12px",
        color: "#888"
    },

    content: {
        margin: "10px 0"
    },

    deleteBtn: {
        background: "#ff4d4d",
        border: "none",
        color: "#fff",
        padding: "5px 10px",
        borderRadius: "5px",
        cursor: "pointer"
    },

    postId: {
        fontSize: "12px",
        color: "#666",
        textAlign: "right"
    },

    debug: {
        marginTop: "20px",
        padding: "10px",
        background: "#222",
        borderRadius: "8px",
        fontSize: "12px",
        color: "#aaa"
    },

    authBox: {
        background: "#1e1e1e",
        padding: "30px",
        borderRadius: "10px",
        textAlign: "center"
    }
};