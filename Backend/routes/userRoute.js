import UserModel from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import validator from "validator";
import express, { Router } from "express"
import "dotenv/config";
import authMiddleware from "../middleware.js";


const router = express.Router()


//login User 

router.post("/login",async  (req ,res)=>{
    
    const {email , password} =req.body;

    try{
         const user = await UserModel.findOne({email});
         if(!user){
            return res.status(401).json({ error: "User does`t find or exist"})
         }

         const isMatch = await bcrypt.compare(password,user.password);

         if(!isMatch){
            return res.status(401).json({error : "invalid credentials"})
         }

         const token =createToken(user._id);
         res.status(200).json({
         success: true,
         token
});

    }catch(err){
        console.error("LOGIN ERROR:", err);
          res.status(500).json({error : "server err in user backend"})
    }
})

const createToken = (userId) => {
  return jwt.sign(
    { userId },               // ✅ only what you need
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};



//REGISTER uSER

router.post("/signup", async (req,res)=>{
    
    const {name , email , password} = req.body ;


    try {
        const exist = await UserModel.findOne({email});
        if(exist){
            return res.json({message : "user already exist"})
        }
        if(!validator.isEmail(email)){
            return res.json({message:"enter valid email please!"})
        }
        const hashedPass = await bcrypt.hash(password, 10);

    // const newUser = await UserModel.create({
    //       name ,
    //       email , 
    //       password : hashedPass,
    // })
    const newUser = new UserModel({
       name:name,
        email:email,
        password:hashedPass

    })
    const user =await newUser.save();
    const token = createToken(user._id);
    res.json({success:true,token})

    }catch(err){
        console.error("signup ERROR:", err);
            console.log("errror in register logic")
    }
   

    
})

export default router;

