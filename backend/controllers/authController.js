const bcrypt=require("bcrypt");
const jwt=require("jsonwebtoken");
const User=require("../models/User");

const signToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

    exports.register=async(req,res)=>{
        try{
            const{name,email,password,role}=req.body;
            if(!name || !email || !password)
                return res.status(400).json({message:"All fields are required"});

            const exists=await User.findOne({email});
            if(exists) return res.status(409).json({message:"Email already registered"});

            const hashed=await bcrypt.hash (password,10);
            const user=await User.create({
                name,
                email,
                password:hashed,
                role:role === "SUPPORT" ? "SUPPORT" : "USER",

            });
            res.status(201).json({
                token:signToken(user),
                user:{id:user._id, name:user.name,email:user.email,role:user.role},

            });
        } catch(err){
            res.status(500).json({message:"err.message"});
        }

        };
        exports.login=async(req,res)=>{
            try{
                const{email,password}=req.body;
                const user=await User.findOne({email});
                if (!user || !(await bcrypt.compare(password,user.password)))
                    return res.status(401).json({message:"Invalid credentials"});
                res.json({
                    token:signToken(user),
                    user:{id:user._id, name:user.name,email:user.email,role:user.role},
                });
                
            } catch (err) {
  console.error("LOGIN ERROR:", err);
  res.status(500).json({ message: err.message });
}
    };
                                                                                                                                  