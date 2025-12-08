import express from "express";
import { connection, cName, uDetail } from "./dbconfig.js";
import cors from "cors";
import { ObjectId } from "mongodb";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());

app.get("/", (req, resp) => {
  resp.send({ message: "basic api", succes: "true" });
});

app.post("/add-task", verifyJWTToken,async (req, resp) => {
  const db = await connection();
  const collection = db.collection(cName);
  const result = await collection.insertOne(req.body);
  if (result) {
    resp.send({ message: "new task added", success: true, result });
  }
});

app.get("/tasks", verifyJWTToken, async (req, resp) => {
  const db = await connection();
  console.log("cokie test ", req.cookies.token);
  const collection = db.collection(cName);
  const result = await collection.find().toArray();
  if (result) {
    resp.send({ message: "task list fetched", success: true, result });
  } else {
    resp.send({ message: "error try after sometime", success: false });
  }
});

function verifyJWTToken(req, resp, next) {
  console.log("verifyjwttoken", req.cookies.token);
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).send({
      success: false,
      message: "No token provided",
    });
  }

  jwt.verify(token, "Google", (err, decoded) => {
    if (err) {
      return resp.send({
        message: "invalid token",
        success: false,
      });
    }
    console.log(decoded);
    next();
  });
}

app.delete("/delete/:id", verifyJWTToken,async (req, resp) => {
  const db = await connection();
  const id = req.params.id;
  const collection = await db.collection(cName);
  const result = await collection.deleteOne({ _id: new ObjectId(id) });
  if (result) {
    resp.send({ message: "task deleted", success: true, result });
  } else {
    resp.send({ message: "error try after some time", success: false });
  }
});

app.delete("/delete-multiple", verifyJWTToken,async (req, resp) => {
  const db = await connection();
  const collection = await db.collection(cName);
  const ids = req.body;
  const deleteIds = ids.map((id) => new ObjectId(id));
  const result = await collection.deleteMany({ _id: { $in: deleteIds } });
  if (result) {
    resp.send({ message: "task deleted", success: true, result });
  } else {
    resp.send({ message: "error try after some time", success: false });
  }
});

app.get("/task/:id", verifyJWTToken,async (req, resp) => {
  const db = await connection();
  const id = req.params.id;
  const collection = await db.collection(cName);
  const result = await collection.findOne({
    _id: new ObjectId(id),
  });
  if (result) {
    resp.send({ message: "task fetched", success: true, result });
  } else {
    resp.send({ message: "error try after some time", success: false });
  }
});

app.put("/update-task", verifyJWTToken,async (req, resp) => {
  const db = await connection();
  const collection = await db.collection(cName);
  const { _id, ...fields } = req.body;
  const update = { $set: fields };
  const result = collection.updateOne({ _id: new ObjectId(_id) }, update);

  if (result) {
    resp.send({ message: "update succesful", success: true, result });
  } else {
    resp.send({ message: "error try after some time", success: false });
  }
});

app.post("/signup", async (req, resp) => {
  const userData = req.body;
  if (userData.email && userData.password) {
    const db = await connection();
    const collection = await db.collection(uDetail);
    const result = await collection.insertOne(userData);
    if (result) {
      jwt.sign(userData, "Google", { expiresIn: "5d" }, (error, token) => {
        resp.send({
          success: true,
          message: "signup done",
          token,
        });
      });
    }
  } else {
    resp.send({
      success: false,
      message: "signup failed",
    });
  }
});

app.post("/login", async (req, resp) => {
  const userData = req.body;
  if (userData.email && userData.password) {
    const db = await connection();
    const collection = await db.collection(uDetail);
    const result = await collection.findOne({
      email: userData.email,
      password: userData.password,
    });
    if (result) {
      jwt.sign(userData, "Google", { expiresIn: "5d" }, (error, token) => {
        resp.send({
          success: true,
          message: "login done",
          token,
        });
      });
    } else {
      resp.send({
        succes: false,
        message: "user not found",
      });
    }
  } else {
    resp.send({
      success: false,
      message: "signup failed",
    });
  }
});

app.listen(3000);
