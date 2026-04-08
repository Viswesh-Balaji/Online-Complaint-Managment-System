import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const fixAuthorities = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        
        // Update Sarah Authority to Public Works
        const res1 = await User.updateOne(
            { email: 'authority@cisco.com' },
            { $set: { dept: 'Public Works' } }
        );
        console.log(`Updated Sarah Authority: ${res1.modifiedCount} document(s)`);
        
        // Update Viswesh Balaji (if authority) to Sanitation
        const res2 = await User.updateOne(
            { email: 'visweshbalajivs@gmail.com', role: 'Authority' },
            { $set: { dept: 'Sanitation' } }
        );
        console.log(`Updated Viswesh Balaji: ${res2.modifiedCount} document(s)`);

        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

fixAuthorities();
