import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema({
    class: { type: String, required: true },
    section: { type: String, required: true },
    day: { type: String, enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], required: true },
    periods: [{
        periodNo: { type: Number, required: true },
        startTime: { type: String, required: true },
        endTime: { type: String, required: true },
        subject: { type: String, required: true },
        teacherName: { type: String },
        teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' },
        roomNo: { type: String }
    }],
    academicYear: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Timetable", timetableSchema);