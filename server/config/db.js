import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        // We handle connection pooling via default Mongoose settings
        const conn = await mongoose.connect(process.env.MONGO_URI, {
            // These modern options are often default in Mongoose 6+, but explicitly configuring them
            // keeps the code robust for standard Atlas deployments
        });
        console.log(`✅ MongoDB Connection SUCCESS: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ MongoDB Connection FAIL: ${error.message}`);
        // Exit process with failure code to prevent the application from running without DB
        process.exit(1);
    }
};

export default connectDB;
