import mongoose from "mongoose";

const connectdb = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongo Db connected successfully")
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

export default connectdb;