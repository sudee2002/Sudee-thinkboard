import mongoose from 'mongoose';


//const connectDB = async () => {}
//can give a name to db by adding /NAMEOFDB_db before ? in the connection string
//await mongoose.connect("mongodb+srv://priyamalsudeera_db_user:iz8F7Fs0uA0vYK9h@cluster0.be8ad7q.mongodb.net/NAMEOFDB_db?retryWrites=true&w=majority&appName=Cluster0")

export const connectDB = async () => {
    try {
        //npm i dotenv
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB connected'); 
        }
    catch (error) {
        console.error('MongoDB connection error:', error); // Log the error for debugging
        process.exit(1); // Exit process with failure
    }
}