import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Complaint from './models/Complaint.js';

dotenv.config();

import fs from 'fs';

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        let output = '--- MongoDB Check ---\n';
        
        const userCount = await User.countDocuments();
        const complaintCount = await Complaint.countDocuments();
        
        output += `Total Users: ${userCount}\n`;
        output += `Total Complaints: ${complaintCount}\n`;
        
        const authorities = await User.find({ role: 'Authority' });
        output += '\nAuthorities in DB:\n';
        authorities.forEach(a => output += `- ${a.name} (${a.email}), Dept: ${a.dept}\n`);
        
        const complaints = await Complaint.find().populate('citizenId', 'name');
        output += '\nComplaints in DB (all):\n';
        complaints.forEach(c => output += `- ${c.title}, Dept: ${c.dept}, Citizen: ${c.citizenId?.name || 'Unknown'}\n`);
        
        fs.writeFileSync('db_full_check.txt', output, 'utf8');
        console.log('Results written to db_full_check.txt');
        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

checkDB();
