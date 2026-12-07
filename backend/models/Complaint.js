const mongoose=require("mongoose");
const complaintSchema=new mongoose.Schema(
    {
        title:{type:String, required:true,trim:true},
        description:{type:String,required:true},
        category:{type:String,default:"General"},
        status:{
            type:String,
            enum:["OPEN", "INPROGRESS", "RESOLVED","CLOSED"],
            default:"OPEN",

        },
        user:{type:mongoose.Schema.TypesObjectID, ref:"User", required:true},
    
    },
    {timestamps:true}

);
module.exports=mongoose.model("Complaint", complaintSchema);
