import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    code: { type: String, required: true, unique: true },
    type: { type: String, enum: ['Theory', 'Practical', 'Both'], default: 'Theory' },
    maxTheoryMarks: { type: Number, default: 100 },
    maxPracticalMarks: { type: Number, default: 50 },
    classes: [{ type: String }], // Which classes have this subject
    teachers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' }],
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Subject", subjectSchema);