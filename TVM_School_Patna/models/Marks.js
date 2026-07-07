const mongoose = require('mongoose');

const markSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    studentName: {
        type: String,
        required: true
    },
    class: {
        type: String,
        required: true
    },
    section: {
        type: String,
        required: true
    },
    rollNumber: {
        type: String,
        required: true
    },
    examType: {
        type: String,
        enum: ['Weekly Test', 'Monthly Test', 'Half Yearly', 'Final Exam'],
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    maxMarks: {
        type: Number,
        required: true,
        default: 100
    },
    obtainedMarks: {
        type: Number,
        required: true,
        default: 0
    },
    percentage: {
        type: Number,
        default: 0
    },
    grade: {
        type: String,
        default: 'F'
    },
    academicYear: {
        type: String,
        default: '2024-2025'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Calculate percentage and grade before saving
markSchema.pre('save', function(next) {
    this.percentage = (this.obtainedMarks / this.maxMarks) * 100;
    
    if (this.percentage >= 90) this.grade = 'A+';
    else if (this.percentage >= 80) this.grade = 'A';
    else if (this.percentage >= 70) this.grade = 'B+';
    else if (this.percentage >= 60) this.grade = 'B';
    else if (this.percentage >= 50) this.grade = 'C';
    else if (this.percentage >= 40) this.grade = 'D';
    else this.grade = 'F';
    
    next();
});

module.exports = mongoose.model('Mark', markSchema);