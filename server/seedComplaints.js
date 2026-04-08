import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Complaint from './models/Complaint.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const complaintsData = [
    { title: 'Severe Pothole on Main Street', description: 'Deep pothole causing vehicle damage near the central junction.', priority: 'High', dept: 'Public Works', status: 'Submitted' },
    { title: 'Garbage Collection Missed', description: 'Waste has not been collected for three weeks in Sector 4.', priority: 'Medium', dept: 'Sanitation', status: 'Under Review' },
    { title: 'Broken Traffic Light', description: 'Traffic signals at 5th Avenue and Oak Street are completely dead, causing chaos.', priority: 'Critical', dept: 'Traffic', status: 'Assigned' },
    { title: 'Noise Disturbance after Midnight', description: 'Loud construction noise reported late at night in residential zone.', priority: 'Low', dept: 'Law Enforcement', status: 'Resolved' },
    { title: 'Water Pipe Burst', description: 'Significant water leakage flooding the sidewalk on Elm Street.', priority: 'High', dept: 'Public Works', status: 'In Progress' },
    { title: 'Illegal Dumping in Park', description: 'Commercial waste dumped heavily near the eastern park zone.', priority: 'Medium', dept: 'Sanitation', status: 'Submitted' },
    { title: 'Missing Road Signs', description: 'Stop sign stolen from the corner of Maple and 2nd.', priority: 'Low', dept: 'Traffic', status: 'Submitted' },
    { title: 'Vandalism on Public Property', description: 'Graffiti and broken benches at the community center.', priority: 'Medium', dept: 'Law Enforcement', status: 'Under Review' },
    { title: 'Blocked Storm Drains', description: 'Debris completely blocking the storm drains before the monsoon season.', priority: 'High', dept: 'Public Works', status: 'Assigned' },
    { title: 'Abandoned Vehicle', description: 'Car left without license plates for two months in front of city hall.', priority: 'Medium', dept: 'Traffic', status: 'In Progress' }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/complaint-system');
        console.log('MongoDB Connected.');

        // Verify or create a standard Citizen account
        let citizen = await User.findOne({ role: 'Citizen' });
        if (!citizen) {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash('password123', salt);
            citizen = await User.create({
                name: 'John Citizen (Seeder)',
                email: 'citizen@gmail.com',
                password: hashedPassword,
                role: 'Citizen'
            });
            console.log('Created generic Citizen for seeding.');
        }

        // Wipe old seeded complaints to avoid duplicates
        await Complaint.deleteMany({});
        console.log('Cleared old complaints.');

        // Inject new complaints
        const docs = complaintsData.map(c => ({
            ...c,
            citizenId: citizen._id
        }));

        await Complaint.insertMany(docs);
        console.log(`Successfully seeded ${docs.length} robust complaints!`);

        process.exit();
    } catch (error) {
        console.error('Seeding Error:', error);
        process.exit(1);
    }
};

seedData();
