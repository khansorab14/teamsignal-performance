import mongoose from "mongoose";

export const connectDB = async () => {
    try{
        mongoose.connect(process.env.MONGODB_URL as string);
        const connection = mongoose.connection;

        connection.on("connected", () => {
            console.log("Connected to MongoDB");
        });

        connection.on("error", (err) => {
            console.log("Error connecting to MongoDB");
            console.log(err);
            process.exit();
        });
    }
    catch(err){
        console.log("Error connecting to database");
        console.log(err);
    }
}