import mongoose from "mongoose";

const userShema = new mongoose.Schema({
    name:{ 
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim: true,
        lowercase: true
    },
    age:{
        type:Number,
        required:true
    },
});

export  const User =mongoose.model('user',userShema)