import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()
export const connectdb = () =>{
    try{
        mongoose.connect(process.env.MONGO_URI)
        .then(()=>{
                console.log('db connected');
            })
    }
    catch(e){
        console.log(e);
    }
}

