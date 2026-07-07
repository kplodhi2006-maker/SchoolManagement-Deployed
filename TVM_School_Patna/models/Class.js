
import mongoose from "mongoose";

const classSchema = new mongoose.Schema({
  className: { type: String, required: true },
  section: { type: String, required: true },
  classTeacher: { type: mongoose.Schema.Types.ObjectId, ref: "Teacher" },
  subjects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Subject" }],
  totalStudents: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Class", classSchema);