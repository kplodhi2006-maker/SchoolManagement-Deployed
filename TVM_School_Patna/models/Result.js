import mongoose from "mongoose";

const resultSchema = new mongoose.Schema({
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    studentName: { type: String, required: true },
    rollNumber: { type: String, required: true },
    class: { type: String, required: true },
    section: { type: String, required: true },
    examType: { type: String, enum: ['Unit Test', 'Half Yearly', 'Annual', 'Pre-Board', 'Final'], required: true },
    examMonth: { type: String, required: true },
    examYear: { type: Number, required: true },
    subjects: [{
        subjectName: { type: String, required: true },
        theoryMarks: { type: Number, default: 0 },
        practicalMarks: { type: Number, default: 0 },
        totalMarks: { type: Number, default: 0 },
        maxMarks: { type: Number, default: 100 },
        obtainedMarks: { type: Number, default: 0 },
        grade: { type: String, enum: ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F'], default: 'F' },
        status: { type: String, enum: ['Pass', 'Fail'], default: 'Fail' }
    }],
    totalMarks: { type: Number, default: 0 },
    totalMaxMarks: { type: Number, default: 0 },
    percentage: { type: Number, default: 0 },
    result: { type: String, enum: ['Pass', 'Fail'], default: 'Fail' },
    rank: { type: Number },
    remarks: { type: String },
    publishedBy: { type: String },
    publishedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Result", resultSchema);