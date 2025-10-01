import mongoose from 'mongoose';


export async function connectToDB() {
    try{
        await mongoose.connect(process.env.MONGO_URI!);
        const connection = mongoose.connection;
        connection.on('connected',()=>{
            console.log("MongoDB connected successfully",mongoose.connection.name);
        })
        connection.on('error',(err)=>{
            console.log("Error while connecting to MongoDB", err);
            process.exit();
        })

    }
    catch(error){
        console.log("Error while connecting to the database", error);
    }
}