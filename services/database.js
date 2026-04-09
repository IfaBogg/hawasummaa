import { databases, DATABASE_ID, COLLECTIONS, ID, Query } from "@/lib/appwrite";

//create new post
export async function createPost(userId, userEmail, userName, content) {
    try {
        console.log("Creating post for user:", userId);

        const post = await databases.createDocument(
            DATABASE_ID,
            COLLECTIONS.POSTS,
            ID.unique(),
            {
                userid: userId,
                userEmail: userEmail,
                userName: userName,
                content: content,
                $createdAt: new Date().toISOString()
            }
        );
        console.log("Post created:", post);
        return {success : true, post};
    } catch (error) {
        console.error("Error creating post:", error);
        return {success : false, error: error.message};
    }

}

//get all posts(Newest first)
export async function getPosts() {
    try {
        console.log("Fetching posts...");

        const posts = await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.POSTS,
            [
                Query.orderDesc("$createdAt") // Sort by creation date, newest first
            ]
        );

        console.log(`✅ Found ${posts.total} posts:`);
        return {success : true, posts: posts.documents};
        
    } catch (error) {
        console.error("❌ Error fetching posts:", error);
        return {success : false, error: error.message};
    }
}

//get posts by user
export async function getPostsByUser(userId) {
    try {
        console.log(`Fetching posts for user: ${userId}...`);   

        const posts = await databases.listDocuments(
            DATABASE_ID,
            COLLECTIONS.POSTS,
            [
                Query.equal("userId", userId),
                Query.orderDesc("$createdAt") // Sort by creation date, newest first
            ]
        );
        console.log(`✅ Found ${posts.total} posts for user: ${userId}`);
        return {success : true, posts: posts.documents};
    } catch (error) {
        console.error("❌ Error fetching posts for user:", error);
        return {success : false, error: error.message};
    }
}

//delete post
export async function deletePost(postId) {
    try {
        console.log(` Deleting post: ${postId}...`);

        await databases.deleteDocument(
            DATABASE_ID,
            COLLECTIONS.POSTS,
            postId
        );
        console.log("✅ Post deleted:", postId);
        return {success : true};
    } catch (error) {
        console.error("❌ Error deleting post:", error);
        return {success : false, error: error.message};
    }
}