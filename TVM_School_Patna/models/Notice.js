import mongoose from "mongoose";

const noticeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    audience: { type: String, enum: ['all', 'students', 'teachers', 'class'], default: 'all' },
    targetClass: String,
    targetSection: String,
    validUntil: Date,
    createdBy: String,
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Notice", noticeSchema);