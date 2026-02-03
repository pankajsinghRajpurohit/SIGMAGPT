import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose, { connect } from "mongoose";
import chatRoutes from "./routes/chat.js";
import userRoutes from "./routes/userRoute.js"

const app= express();


app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log("Server running on", PORT);
});



const connectDB = async ()=>{
  try{
    await  mongoose.connect(process.env.MONGO_URI);
    console.log("db is succesfully connected")
  }
  catch(err){
    console.log("db is not connect",err)
  }
}
app.use("/api",chatRoutes)
app.use("/api/user",userRoutes)



















