const mangoose = require("mongoose");
const connectDB = async () => {
    try {
        await mangoose.connect(process.env.MONGO_URI,);
        console.log("MongoDB connected");

    }
    catch(err){
        console.error("DB connection failed: ", err.message)
        process.exit(1);
    }
};

module.exports = connectDB;