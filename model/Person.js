import mongoose from "mongoose";

const Person=new mongoose.Schema({
    name:{
        type:String, 
        required:true
    },
    age:{
        type:Number,
        required:true,
        unique:true
    },
    gender:{
        type:String,
        required:true
    },
    mobilenumber:{
        type:Number,
        required:true,}
},
{
    timestamps:true
}
);
const personmodel=mongoose.model("Person",Person);
export default personmodel