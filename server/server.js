import express from "express"
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";

import { clerkMiddleware } from '@clerk/express'
import clerkWebhooks from "./controllers/clerkWebhooks.js";

// const express = require("express");
// require("dotenv").config();
// const cors = require("cors");


connectDB()


const app = express()
app.use(cors()) // enable cross-origin resource sharing 

// middle ware
app.use(express.json())
app.use(clerkMiddleware())

// api listen to clerk webhook

app.use("/api/clerk", clerkWebhooks);



app.get('/', (req, res)=>res.send("api is somnath"))

const PORT = process.env.PORT || 3000;

app.listen(PORT, ()=> console.log(`server running on port ${PORT}`));
