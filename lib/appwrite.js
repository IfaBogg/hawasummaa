import { Client, Account, Databases, ID, Query } from "appwrite";

const client = new Client();

client.setEndpoint("https://fra.cloud.appwrite.io/v1") // Your API Endpoint
      .setProject("69d658170020d7cf2c64"); // Your project ID

    // services
export const account = new Account(client);
export const databases = new Databases(client);
export {ID, Query}


export const DATABASE_ID = "69d6604d001bfb411430";
export const COLLECTIONS
    = {
        USERS: "users",
        POSTS: "posts",
        COMMENTS: "comments"
    }