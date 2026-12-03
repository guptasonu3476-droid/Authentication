import mongoose from "mongoose";

export default async function connectToDB() {
    try {
        await mongoose.connect("mongodb://localhost:27017/authApp");
        console.log("connected to DB");
        
    }catch(err) {
        console.log("Error connecting to the Database: ", err);
        process.exit(1);
    }
}