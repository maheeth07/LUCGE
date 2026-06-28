import mongoose from "mongoose";
const Execution=new mongoose.Schema({
    apikey:{
        type:String,
        required:true
    },
    code:{
        type:String,
        required:true
    },
    language:{
        type:String,
        required:true
    },
    input:{
        type:String,
        required:true
    }
});

export default mongoose.model("Execution",Execution);