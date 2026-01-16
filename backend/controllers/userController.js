import userModel from "../models/userModel";
import jwt from "jsonwebtoken"

export const adminLogin=async(req,res)=>{
    const {email,password}=req.body
    const exist =await userModel.findOne({email})
    if(!exist){
        return res.json({error:`no user as ${email} found`})
        
        
    }
    const ismatch =  await bcrypt.compare(password,exist.password);
        if(!ismatch){
            return res.json({error:"invalid credentials"})
        }
        const token =  jwt.sign({id:exist._id},process.env.JWT_SECRET)
            const currentuser={
                id:exist._id,
                email:exist.email,
                role:role
            }
            return res.json({message:"logged in successfully",token,currentuser})
    

}

