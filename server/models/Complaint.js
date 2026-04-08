import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    evidenceURL: {
        type: String,
        required: false
    },
    status: {
        type: String,
        enum: ['Submitted', 'Under Review', 'Assigned', 'In Progress', 'Resolved'],
        default: 'Submitted'
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High', 'Critical'],
        default: 'Low'
    },
    dept: {
        type: String,
        required: [true, 'Please specify the department']
    },
    citizenId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});

const Complaint = mongoose.model('Complaint', complaintSchema);
export default Complaint;
