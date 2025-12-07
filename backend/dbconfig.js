import { MongoClient } from "mongodb";
import dotenv from 'dotenv'

dotenv.config();

const uri=process.env.MONGO_URI;
const dbName=process.env.DB_NAME;
export const cName=process.env.COLLECTION_NAME;
export const uDetail=process.env.USERS;

const client=new MongoClient(uri);

let db;

export const connection = async () => {
  if (!db) {
    try {
      await client.connect();
      db = client.db(dbName);
      console.log("✅ Connected to MongoDB");
    } catch (err) {
      console.error("❌ MongoDB connection failed:", err);
      throw err;
    }
  }
  return db;
};
