// import mongoose from "mongoose";
// const attendanceRecordSchema = new mongoose.Schema({
//     userId: { type: mongoose.Schema.Types.ObjectId, required: true, refPath: 'userType' },
//     userType: { type: String, required: true, enum: ['Student', 'Teacher'] },
//     name: { type: String, required: true },
//     uniqueId: { type: String, required: true },
//     class: { type: String, default: '' },
//     section: { type: String, default: '' },
//     department: { type: String, default: '' },
//     rollNumber: { type: String, default: '' },
//     employeeId: { type: String, default: '' },
//     status: { 
//         type: String, 
//         required: true, 
//         enum: ['Present', 'Absent', 'Late', 'Half Day'],
//         default: 'Absent'
//     },
//     checkInTime: { type: Date },
//     checkOutTime: { type: Date },
//     remarks: { type: String, default: '' }
// });

// const attendanceSchema = new mongoose.Schema({
//     date: { type: Date, required: true, default: Date.now },
//     attendanceType: { type: String, required: true, enum: ['Student', 'Teacher'] },
//     class: { type: String, default: '' },
//     section: { type: String, default: '' },
//     department: { type: String, default: '' },
//     records: [attendanceRecordSchema],
//     markedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//     createdAt: { type: Date, default: Date.now },
//     updatedAt: { type: Date, default: Date.now }
// });

// // Compound index for unique attendance per day per class/section
// // attendanceSchema.index({ date: 1, attendanceType: 1, class: 1, section: 1, department: 1 }, { unique: false });
// attendanceSchema.index(
//  {
//    date:1,
//    attendanceType:1,
//    class:1,
//    section:1,
//    department:1
// },
// { unique:false }
// );

// // Pre-save middleware to update timestamps
// attendanceSchema.pre("save", async function () {
//     this.updatedAt = new Date();
// });

// export default mongoose.model("Attendance", attendanceSchema);

import mongoose from "mongoose";

const attendanceRecordSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    required: true,
    refPath: 'userType'
  },
  userType: { 
    type: String, 
    required: true,
    enum: ['Student', 'Teacher']
  },
  name: { type: String, required: true },
  uniqueId: { type: String, required: true },
  class: { type: String },
  section: { type: String },
  rollNumber: { type: String },
  department: { type: String },
  employeeId: { type: String },
  status: { 
    type: String, 
    required: true,
    enum: ['Present', 'Absent', 'Late', 'Half Day']
  },
  remarks: { type: String, default: '' },
  checkInTime: { type: Date },
  checkOutTime: { type: Date }
}, { _id: true });

const attendanceSchema = new mongoose.Schema({
  date: { 
    type: Date, 
    required: true,
    index: true
  },
  attendanceType: { 
    type: String, 
    required: true,
    enum: ['Student', 'Teacher'],
    index: true
  },
  class: { 
    type: String,
    index: true
  },
  section: { 
    type: String,
    index: true
  },
  department: { 
    type: String,
    index: true
  },
  records: [attendanceRecordSchema],
  markedBy: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User'
  },
  totalPresent: { type: Number, default: 0 },
  totalAbsent: { type: Number, default: 0 },
  totalLate: { type: Number, default: 0 },
  totalHalfDay: { type: Number, default: 0 },
  attendancePercentage: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { 
  timestamps: true 
});

// Compound index for unique attendance
attendanceSchema.index(
  { 
    date: 1, 
    attendanceType: 1, 
    class: 1, 
    section: 1
  }, 
  { 
    unique: true,
    partialFilterExpression: { 
      class: { $exists: true },
      section: { $exists: true }
    }
  }
);

// Pre-save middleware to calculate totals
attendanceSchema.pre('save', function(next) {
  if (this.records && this.records.length > 0) {
    this.totalPresent = this.records.filter(r => r.status === 'Present').length;
    this.totalAbsent = this.records.filter(r => r.status === 'Absent').length;
    this.totalLate = this.records.filter(r => r.status === 'Late').length;
    this.totalHalfDay = this.records.filter(r => r.status === 'Half Day').length;
    
    const total = this.records.length;
    const weightedPresent = this.totalPresent + (this.totalLate * 0.5) + (this.totalHalfDay * 0.5);
    this.attendancePercentage = total > 0 ? (weightedPresent / total * 100) : 0;
  }
  next();
});

export default mongoose.model("Attendance", attendanceSchema);