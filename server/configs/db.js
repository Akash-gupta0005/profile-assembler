import mongoose from "mongoose";
import 'dotenv/config'

const connectDB=async () => {
    try {
        mongoose.connection.on("connected",()=>{
            console.log("Databse connected successfully")
        })
        let mongoURI=process.env.MONGO_URI;

        const projectName="Profile-Assembler"

        if(!mongoURI){
            throw new Error("MONGO_URI environment variable not set")
        }
        await mongoose.connect(`${mongoURI}/${projectName}`);
    } catch (error) {
        console.error("Error connecting to MongoDB : ",error);
    }
}
export default connectDB;