import mongoose from 'mongoose';

const connectDB = async() =>{
    try{
        mongoose.connect(process.env.MONGO_URI);
        console.log("MONGO DB connected successfully");
    }catch(error){
        console.log("Error Connecting to MONGO DB ",error);
        process.exit(1);
    }
}

export default connectDB;