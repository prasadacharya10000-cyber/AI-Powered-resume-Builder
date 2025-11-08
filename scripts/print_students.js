// scripts/print_students.js
import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();
const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "resumeai";

(async function(){
  if(!uri){ console.error("MONGODB_URI missing"); process.exit(1); }
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db(dbName);
  const col = db.collection("students");
  const rows = await col.find({}).limit(20).toArray();
  console.log("Sample students:", rows);
  await client.close();
})();
