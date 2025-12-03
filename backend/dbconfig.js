import { MongoClient } from "mongodb";

const uri="mongodb+srv://main:12345@cluster0.gdf5vbg.mongodb.net/?appName=Cluster0";

const dbName="node-project";
export const cName="todo"
const client=new MongoClient(uri);

export const connection=async ()=>{
  const connect=await client.connect()
  return connect.db(dbName);
}