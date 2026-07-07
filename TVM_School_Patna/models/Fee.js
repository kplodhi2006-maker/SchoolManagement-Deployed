// import mongoose from "mongoose";

// const paymentSchema = new mongoose.Schema({
//     amount: { type: Number, required: true },
//     paymentDate: { type: Date, default: Date.now },
//     paymentMode: { 
//         type: String, 
//         enum: ["Cash", "Cheque", "Online Transfer", "Card", "UPI"],
//         default: "Cash"
//     },
//     transactionId: { type: String, default: "" },
//     receiptNumber: { type: String, unique: true },
//     remarks: { type: String, default: "" },
//     collectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
// });

// const feeSchema = new mongoose.Schema({
//     // Student Reference
//     studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true, unique: true },
//     studentName: { type: String, required: true },
//     studentClass: { type: String, required: true },
//     studentSection: { type: String, required: true },
//     rollNumber: { type: String },
//     uniqueId: { type: String },
    
//     // Fee Structure
//     totalFees: { type: Number, required: true, default: 0 },
//     feesBreakdown: {
//         tuitionFees: { type: Number, default: 0 },
//         admissionFees: { type: Number, default: 0 },
//         examFees: { type: Number, default: 0 },
//         libraryFees: { type: Number, default: 0 },
//         sportsFees: { type: Number, default: 0 },
//         transportFees: { type: Number, default: 0 },
//         otherFees: { type: Number, default: 0 }
//     },
    
//     // Payment Tracking
//     totalPaid: { type: Number, default: 0 },
//     pendingAmount: { type: Number, default: 0 },
    
//     // Individual Payments
//     payments: [paymentSchema],
    
//     // Fee Status
//     status: {
//         type: String,
//         enum: ["Paid", "Partial", "Pending", "Overdue"],
//         default: "Pending"
//     },
    
//     // Due Date
//     dueDate: { type: Date },
//     lateFee: { type: Number, default: 0 },
    
//     // Discount
//     discount: { type: Number, default: 0 },
//     discountReason: { type: String, default: "" },
    
//     // Academic Year
//     academicYear: { type: String, required: true, default: "2024-2025" },
    
//     // Timestamps
//     lastPaymentDate: { type: Date },
//     createdAt: { type: Date, default: Date.now },
//     updatedAt: { type: Date, default: Date.now }
// });

// // Update pending amount before saving
// feeSchema.pre('save', function(next) {
//     this.pendingAmount = this.totalFees - this.totalPaid - this.discount;
    
//     if (this.pendingAmount <= 0) {
//         this.status = "Paid";
//     } else if (this.totalPaid > 0) {
//         this.status = "Partial";
//     } else {
//         this.status = "Pending";
//     }
    
//     // Check for overdue
//     if (this.dueDate && new Date() > this.dueDate && this.pendingAmount > 0) {
//         this.status = "Overdue";
//     }
    
//     this.updatedAt = new Date();
//     next();
// });

// export default mongoose.model("Fee", feeSchema);

import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
    amount: { type: Number, required: true },
    paymentDate: { type: Date, default: Date.now },
    paymentMode: { 
        type: String, 
        enum: ["Cash", "Cheque", "Online Transfer", "Card", "UPI"],
        default: "Cash"
    },
    transactionId: { type: String, default: "" },
    receiptNumber: { type: String, unique: true },
    remarks: { type: String, default: "" },
    collectedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
});

const feeSchema = new mongoose.Schema({
    // Student Reference
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true, unique: true },
    studentName: { type: String, required: true },
    studentClass: { type: String, required: true },
    studentSection: { type: String, required: true },
    rollNumber: { type: String },
    uniqueId: { type: String },
    
    // Fee Structure
    totalFees: { type: Number, required: true, default: 0 },
    feesBreakdown: {
        tuitionFees: { type: Number, default: 0 },
        admissionFees: { type: Number, default: 0 },
        examFees: { type: Number, default: 0 },
        libraryFees: { type: Number, default: 0 },
        sportsFees: { type: Number, default: 0 },
        transportFees: { type: Number, default: 0 },
        otherFees: { type: Number, default: 0 }
    },
    
    // Payment Tracking
    totalPaid: { type: Number, default: 0 },
    pendingAmount: { type: Number, default: 0 },
    
    // Individual Payments
    payments: [paymentSchema],
    
    // Fee Status
    status: {
        type: String,
        enum: ["Paid", "Partial", "Pending", "Overdue"],
        default: "Pending"
    },
    
    // Due Date
    dueDate: { type: Date },
    lateFee: { type: Number, default: 0 },
    
    // Discount
    discount: { type: Number, default: 0 },
    discountReason: { type: String, default: "" },
    
    // Academic Year
    academicYear: { type: String, required: true, default: "2024-2025" },
    
    // Timestamps
    lastPaymentDate: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

// Update pending amount before saving
feeSchema.pre('save', function(next) {
    this.pendingAmount = this.totalFees - this.totalPaid - this.discount;
    
    if (this.pendingAmount <= 0) {
        this.status = "Paid";
    } else if (this.totalPaid > 0) {
        this.status = "Partial";
    } else {
        this.status = "Pending";
    }
    
    // Check for overdue
    if (this.dueDate && new Date() > this.dueDate && this.pendingAmount > 0) {
        this.status = "Overdue";
    }
    
    this.updatedAt = new Date();
    next();
});

// Update pending amount before update
feeSchema.pre('findOneAndUpdate', function(next) {
    this.options.runValidators = true;
    next();
});

export default mongoose.model("Fee", feeSchema);