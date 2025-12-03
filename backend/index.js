import express from "express";
import { connection, cName } from "./dbconfig.js";
import cors from 'cors'

const app = express();

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cors())

app.get("/", (req, resp) => {
  resp.send({ message: "basic api", succes: "true" });
});

app.post("/add-task", async (req, resp) => {
  const db = await connection();
  const collection = db.collection(cName);
  const result = await collection.insertOne(req.body);
  if(result){
    resp.send({message:"new task added",success:true,result})
  }
});

app.get("/tasks",async(req,resp)=>{
  const db=await connection();
  const collection=db.collection(cName);
  const result=await collection.find().toArray();
  if(result){
    resp.send({message:'task list fetched',success:true,result})
  }else{
    resp.send({message:'error try after sometime',success:false})
  }
})

app.listen(3000);
