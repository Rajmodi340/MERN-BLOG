import express from "express"
import mongoose from "mongoose"

import dotenv from "dotenv"
dotenv.config()
import userRoutes from "./routes/userroute.js"
import authRoutes from "./routes/authroutes.js"
mongoose.connect(process.env.MONGODB_URL).then(()=>{
    console.log("mongodb connected")
}).catch(err=>{
    console.log("mongodb error")
})
const app=express()
app.use(express.json())
app.listen(process.env.PORT,()=>{
    console.log("server is running")
})

app.use("/api/user",userRoutes)
app.use("/api/auth",authRoutes)
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});