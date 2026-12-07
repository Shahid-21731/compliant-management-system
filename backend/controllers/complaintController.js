const Compliant = require("../models/Complaint");
const VALID_STATUSES=["OPEN", "IN_PROGRESS", "RESOLVED", "CLOSED"];
exports.createComplaint=async(req,res)=>{
    try{
        const {title,description,categoryu}=req.body;
        if (!title || !description)
            return res.status(400).json({message:"Titile and description required"});

        const complaint=await Complaint.create({
            title,
            description,
            category,
            user:req.user.id,

        });
        res.status(201).json(complaint);

    }catch(err){
        res.status(500).json({message:err.message});

    }
};

exports.getMyComplaints=async(req,res)=>{
    try{
        const complaints=await Complaint.find({user:req.user.id}).sort({createdAt:-1});
        res.json(complaints);
    }catch(err){
        res.status(500).json({message:err.message});
    }
};

exports.getAllComplaints=async(req,res)=>{
    try{
        const complaints=await Complaint.find()
        .populate("user", "name email");
        .sort({createdAt:-1});
        res.json(complaints);

    }catch (err){
        res.status(500).json({message:err.message});
    }
};

exports.updateStatus=async(req,res)=>{
    try{
        const{status}=req.body;
        if (!VALID_STATUSES.includes(status))
            return res.status(400).json({message:"Invalid status"});
        const complaint=await Complaint.findById(req.params.id);
        if (!complaint) return res.status(404).json({message:"Complaint not found"});
        complaint.status=status;
        await complain.save();
        res.json(complaint);
    }
    catch(err){
        res.status(500).json({message:err.message});
    }
    };
    
