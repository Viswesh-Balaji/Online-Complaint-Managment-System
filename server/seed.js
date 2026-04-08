import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';
import Complaint from './models/Complaint.js';

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/complaint-system');
        console.log('DB Connected for Seeding');
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

const seedData = async () => {
    try {
        await connectDB();
        
        await User.deleteMany();
        await Complaint.deleteMany();
        
        console.log('Creating users...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);
        
        const citizen = await User.create({
            name: 'John Citizen',
            email: 'citizen@cisco.com',
            password: hashedPassword,
            role: 'Citizen'
        });

        const authority = await User.create({
            name: 'Sarah Authority',
            email: 'authority@cisco.com',
            password: hashedPassword,
            role: 'Authority',
            department: 'Public Works'
        });

        const admin = await User.create({
            name: 'Admin System',
            email: 'admin@cisco.com',
            password: hashedPassword,
            role: 'Admin'
        });

        console.log('Creating complaints...');
        await Complaint.create([
            {
                title: 'Massive Pothole on Main Street',
                description: 'There is a huge pothole causing traffic and vehicle damage right outside the central library.',
                status: 'Under Review',
                priority: 'High',
                dept: 'Public Works',
                citizenId: citizen._id
            },
            {
                title: 'Water pipe leak near school',
                description: 'Fresh water is leaking onto the pavement, creating a huge puddle near the elementary school crossing.',
                status: 'Assigned',
                priority: 'High',
                dept: 'Public Works',
                citizenId: citizen._id
            },
            {
                title: 'Broken Streetlight',
                description: 'Streetlight is completely out, making the corner very dark and dangerous at night.',
                status: 'Submitted',
                priority: 'Medium',
                dept: 'Electrical',
                citizenId: citizen._id
            },
            {
                title: 'Graffiti on park bench',
                description: 'New benches installed last week have been covered in spray paint.',
                status: 'Resolved',
                priority: 'Low',
                dept: 'Parks',
                citizenId: citizen._id
            }
        ]);

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error('Error importing data:', error);
        process.exit(1);
    }
};

seedData();
