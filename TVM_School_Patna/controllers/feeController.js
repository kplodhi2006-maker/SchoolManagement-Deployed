

// import Fee from "../models/Fee.js";
// import Student from "../models/Student.js";

// // Generate Receipt Number
// function generateReceiptNumber() {
//     const year = new Date().getFullYear();
//     const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
//     return `RCP/${year}/${random}`;
// }

// // Initialize Fee Record for a Student
// export const initializeFeeRecord = async (req, res) => {
//     try {
//         const { studentId, totalFees, feesBreakdown, dueDate } = req.body;
        
//         const student = await Student.findById(studentId);
//         if (!student) {
//             return res.status(404).json({ success: false, message: "Student not found" });
//         }
        
//         // Check if fee record already exists
//         const existingFee = await Fee.findOne({ studentId });
//         if (existingFee) {
//             return res.status(400).json({ success: false, message: "Fee record already exists for this student" });
//         }
        
//         const feeRecord = new Fee({
//             studentId,
//             studentName: student.name,
//             studentClass: student.class,
//             studentSection: student.section,
//             rollNumber: student.rollNumber,
//             uniqueId: student.uniqueId,
//             totalFees: totalFees || 0,
//             feesBreakdown: feesBreakdown || {
//                 tuitionFees: 0,
//                 admissionFees: 0,
//                 examFees: 0,
//                 libraryFees: 0,
//                 sportsFees: 0,
//                 transportFees: 0,
//                 otherFees: 0
//             },
//             dueDate: dueDate || null,
//             academicYear: req.body.academicYear || "2024-2025"
//         });
        
//         await feeRecord.save();
        
//         res.json({
//             success: true,
//             message: "Fee record initialized successfully",
//             fee: feeRecord
//         });
        
//     } catch (error) {
//         console.error("Initialize fee error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Add Payment for a Student
// export const addPayment = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { amount, paymentMode, transactionId, remarks } = req.body;
        
//         const feeRecord = await Fee.findOne({ studentId: id });
//         if (!feeRecord) {
//             return res.status(404).json({ success: false, message: "Fee record not found" });
//         }
        
//         const receiptNumber = generateReceiptNumber();
        
//         const payment = {
//             amount: amount,
//             paymentDate: new Date(),
//             paymentMode: paymentMode || "Cash",
//             transactionId: transactionId || "",
//             receiptNumber: receiptNumber,
//             remarks: remarks || "",
//             collectedBy: req.user?._id
//         };
        
//         feeRecord.payments.push(payment);
//         feeRecord.totalPaid += amount;
        
//         // Update last payment date
//         feeRecord.lastPaymentDate = new Date();
        
//         await feeRecord.save();
        
//         res.json({
//             success: true,
//             message: "Payment added successfully",
//             payment: payment,
//             feeRecord: {
//                 totalPaid: feeRecord.totalPaid,
//                 pendingAmount: feeRecord.pendingAmount,
//                 status: feeRecord.status
//             }
//         });
        
//     } catch (error) {
//         console.error("Add payment error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get Fee Details by Student ID
// export const getFeeByStudentId = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const feeRecord = await Fee.findOne({ studentId: id })
//             .populate('payments.collectedBy', 'name email');
        
//         if (!feeRecord) {
//             return res.json({ success: true, exists: false, message: "No fee record found" });
//         }
        
//         res.json({ success: true, exists: true, fee: feeRecord });
        
//     } catch (error) {
//         console.error("Get fee error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get All Fees with Filters
// export const getAllFees = async (req, res) => {
//     try {
//         const { class: className, section, status, search } = req.query;
//         let query = {};
        
//         if (className && className !== '') query.studentClass = className;
//         if (section && section !== '') query.studentSection = section;
//         if (status && status !== '') query.status = status;
//         if (search && search !== '') {
//             query.$or = [
//                 { studentName: { $regex: search, $options: 'i' } },
//                 { uniqueId: { $regex: search, $options: 'i' } },
//                 { rollNumber: { $regex: search, $options: 'i' } }
//             ];
//         }
        
//         const fees = await Fee.find(query)
//             .sort({ studentClass: 1, studentSection: 1, studentName: 1 });
        
//         res.json(fees);
        
//     } catch (error) {
//         console.error("Get all fees error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get Fee Summary by Class and Section
// export const getFeeSummary = async (req, res) => {
//     try {
//         const { class: className, section } = req.params;
//         let query = { studentClass: className };
//         if (section && section !== 'all') query.studentSection = section;
        
//         const fees = await Fee.find(query);
        
//         const summary = {
//             totalStudents: fees.length,
//             totalFees: fees.reduce((sum, f) => sum + f.totalFees, 0),
//             totalCollected: fees.reduce((sum, f) => sum + f.totalPaid, 0),
//             totalPending: fees.reduce((sum, f) => sum + f.pendingAmount, 0),
//             fullyPaid: fees.filter(f => f.status === "Paid").length,
//             partialPaid: fees.filter(f => f.status === "Partial").length,
//             pending: fees.filter(f => f.status === "Pending").length,
//             overdue: fees.filter(f => f.status === "Overdue").length
//         };
        
//         res.json(summary);
        
//     } catch (error) {
//         console.error("Get fee summary error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Update Fee Structure
// export const updateFeeStructure = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { totalFees, feesBreakdown, dueDate, discount, discountReason } = req.body;
        
//         const feeRecord = await Fee.findOne({ studentId: id });
//         if (!feeRecord) {
//             return res.status(404).json({ success: false, message: "Fee record not found" });
//         }
        
//         if (totalFees !== undefined) feeRecord.totalFees = totalFees;
//         if (feesBreakdown) feeRecord.feesBreakdown = feesBreakdown;
//         if (dueDate) feeRecord.dueDate = dueDate;
//         if (discount !== undefined) feeRecord.discount = discount;
//         if (discountReason) feeRecord.discountReason = discountReason;
        
//         await feeRecord.save();
        
//         res.json({
//             success: true,
//             message: "Fee structure updated successfully",
//             fee: feeRecord
//         });
        
//     } catch (error) {
//         console.error("Update fee structure error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get Payment History
// export const getPaymentHistory = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const feeRecord = await Fee.findOne({ studentId: id })
//             .populate('payments.collectedBy', 'name email')
//             .select('payments studentName studentClass studentSection');
        
//         if (!feeRecord) {
//             return res.json({ success: true, payments: [] });
//         }
        
//         res.json({
//             success: true,
//             studentName: feeRecord.studentName,
//             studentClass: feeRecord.studentClass,
//             studentSection: feeRecord.studentSection,
//             payments: feeRecord.payments.reverse()
//         });
        
//     } catch (error) {
//         console.error("Get payment history error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get Pending Fees Report
// export const getPendingFeesReport = async (req, res) => {
//     try {
//         const { class: className, section } = req.query;
//         let query = { status: { $in: ["Pending", "Partial", "Overdue"] } };
        
//         if (className && className !== '') query.studentClass = className;
//         if (section && section !== '') query.studentSection = section;
        
//         const fees = await Fee.find(query)
//             .sort({ pendingAmount: -1 });
        
//         res.json(fees);
        
//     } catch (error) {
//         console.error("Get pending fees error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

import Fee from "../models/Fee.js";
import Student from "../models/Student.js";

// Generate Receipt Number
function generateReceiptNumber() {
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
    return `RCP/${year}${month}/${random}`;
}

// Initialize Fee Record for a Student
export const initializeFeeRecord = async (req, res) => {
    try {
        const { studentId, totalFees, feesBreakdown, dueDate, academicYear } = req.body;
        
        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }
        
        // Check if fee record already exists
        const existingFee = await Fee.findOne({ studentId });
        if (existingFee) {
            return res.status(400).json({ success: false, message: "Fee record already exists for this student" });
        }
        
        const feeRecord = new Fee({
            studentId,
            studentName: student.name,
            studentClass: student.class,
            studentSection: student.section,
            rollNumber: student.rollNumber,
            uniqueId: student.uniqueId,
            totalFees: totalFees || 0,
            feesBreakdown: feesBreakdown || {
                tuitionFees: 0,
                admissionFees: 0,
                examFees: 0,
                libraryFees: 0,
                sportsFees: 0,
                transportFees: 0,
                otherFees: 0
            },
            dueDate: dueDate || null,
            academicYear: academicYear || "2024-2025"
        });
        
        await feeRecord.save();
        
        res.status(201).json({
            success: true,
            message: "Fee record initialized successfully",
            fee: feeRecord
        });
        
    } catch (error) {
        console.error("Initialize fee error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Add Payment for a Student
export const addPayment = async (req, res) => {
    try {
        const { id } = req.params;
        const { amount, paymentMode, transactionId, remarks } = req.body;
        
        const feeRecord = await Fee.findOne({ studentId: id });
        if (!feeRecord) {
            return res.status(404).json({ success: false, message: "Fee record not found" });
        }
        
        // Check if amount is valid
        if (amount <= 0) {
            return res.status(400).json({ success: false, message: "Invalid amount" });
        }
        
        if (amount > feeRecord.pendingAmount) {
            return res.status(400).json({ success: false, message: `Amount cannot exceed pending amount of ₹${feeRecord.pendingAmount}` });
        }
        
        const receiptNumber = generateReceiptNumber();
        
        const payment = {
            amount: amount,
            paymentDate: new Date(),
            paymentMode: paymentMode || "Cash",
            transactionId: transactionId || "",
            receiptNumber: receiptNumber,
            remarks: remarks || "",
            collectedBy: req.user?._id
        };
        
        feeRecord.payments.push(payment);
        feeRecord.totalPaid += amount;
        
        // Update last payment date
        feeRecord.lastPaymentDate = new Date();
        
        await feeRecord.save();
        
        res.json({
            success: true,
            message: "Payment added successfully",
            payment: payment,
            receiptNumber: receiptNumber,
            feeRecord: {
                totalPaid: feeRecord.totalPaid,
                pendingAmount: feeRecord.pendingAmount,
                status: feeRecord.status
            }
        });
        
    } catch (error) {
        console.error("Add payment error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Fee Details by Student ID
export const getFeeByStudentId = async (req, res) => {
    try {
        const { id } = req.params;
        const feeRecord = await Fee.findOne({ studentId: id })
            .populate('payments.collectedBy', 'name email');
        
        if (!feeRecord) {
            return res.json({ success: true, exists: false, message: "No fee record found" });
        }
        
        res.json({ success: true, exists: true, fee: feeRecord });
        
    } catch (error) {
        console.error("Get fee error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Fees with Filters
export const getAllFees = async (req, res) => {
    try {
        const { class: className, section, status, search, academicYear } = req.query;
        let query = {};
        
        if (className && className !== '') query.studentClass = className;
        if (section && section !== '') query.studentSection = section;
        if (status && status !== '') query.status = status;
        if (academicYear && academicYear !== '') query.academicYear = academicYear;
        if (search && search !== '') {
            query.$or = [
                { studentName: { $regex: search, $options: 'i' } },
                { uniqueId: { $regex: search, $options: 'i' } },
                { rollNumber: { $regex: search, $options: 'i' } }
            ];
        }
        
        const fees = await Fee.find(query)
            .sort({ studentClass: 1, studentSection: 1, studentName: 1 });
        
        res.json(fees);
        
    } catch (error) {
        console.error("Get all fees error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Fee Summary by Class and Section
export const getFeeSummary = async (req, res) => {
    try {
        const { class: className, section } = req.params;
        let query = { studentClass: className };
        if (section && section !== 'all') query.studentSection = section;
        
        const fees = await Fee.find(query);
        
        const summary = {
            totalStudents: fees.length,
            totalFees: fees.reduce((sum, f) => sum + f.totalFees, 0),
            totalCollected: fees.reduce((sum, f) => sum + f.totalPaid, 0),
            totalPending: fees.reduce((sum, f) => sum + f.pendingAmount, 0),
            fullyPaid: fees.filter(f => f.status === "Paid").length,
            partialPaid: fees.filter(f => f.status === "Partial").length,
            pending: fees.filter(f => f.status === "Pending").length,
            overdue: fees.filter(f => f.status === "Overdue").length
        };
        
        res.json(summary);
        
    } catch (error) {
        console.error("Get fee summary error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update Fee Structure
export const updateFeeStructure = async (req, res) => {
    try {
        const { id } = req.params;
        const { totalFees, feesBreakdown, dueDate, discount, discountReason } = req.body;
        
        const feeRecord = await Fee.findOne({ studentId: id });
        if (!feeRecord) {
            return res.status(404).json({ success: false, message: "Fee record not found" });
        }
        
        if (totalFees !== undefined) feeRecord.totalFees = totalFees;
        if (feesBreakdown) feeRecord.feesBreakdown = feesBreakdown;
        if (dueDate) feeRecord.dueDate = dueDate;
        if (discount !== undefined) feeRecord.discount = discount;
        if (discountReason) feeRecord.discountReason = discountReason;
        
        await feeRecord.save();
        
        res.json({
            success: true,
            message: "Fee structure updated successfully",
            fee: feeRecord
        });
        
    } catch (error) {
        console.error("Update fee structure error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Payment History
export const getPaymentHistory = async (req, res) => {
    try {
        const { id } = req.params;
        const feeRecord = await Fee.findOne({ studentId: id })
            .populate('payments.collectedBy', 'name email')
            .select('payments studentName studentClass studentSection uniqueId');
        
        if (!feeRecord) {
            return res.json({ success: true, payments: [] });
        }
        
        res.json({
            success: true,
            studentName: feeRecord.studentName,
            studentClass: feeRecord.studentClass,
            studentSection: feeRecord.studentSection,
            uniqueId: feeRecord.uniqueId,
            payments: [...feeRecord.payments].reverse()
        });
        
    } catch (error) {
        console.error("Get payment history error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Pending Fees Report
export const getPendingFeesReport = async (req, res) => {
    try {
        const { class: className, section } = req.query;
        let query = { status: { $in: ["Pending", "Partial", "Overdue"] } };
        
        if (className && className !== '') query.studentClass = className;
        if (section && section !== '') query.studentSection = section;
        
        const fees = await Fee.find(query)
            .sort({ pendingAmount: -1 });
        
        res.json(fees);
        
    } catch (error) {
        console.error("Get pending fees error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete Fee Record
export const deleteFeeRecord = async (req, res) => {
    try {
        const { id } = req.params;
        const feeRecord = await Fee.findOneAndDelete({ studentId: id });
        
        if (!feeRecord) {
            return res.status(404).json({ success: false, message: "Fee record not found" });
        }
        
        res.json({
            success: true,
            message: "Fee record deleted successfully"
        });
        
    } catch (error) {
        console.error("Delete fee error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get Dashboard Statistics
export const getFeeStatistics = async (req, res) => {
    try {
        const totalFees = await Fee.aggregate([
            { $group: { _id: null, total: { $sum: "$totalFees" } } }
        ]);
        
        const totalCollected = await Fee.aggregate([
            { $group: { _id: null, total: { $sum: "$totalPaid" } } }
        ]);
        
        const totalPending = await Fee.aggregate([
            { $group: { _id: null, total: { $sum: "$pendingAmount" } } }
        ]);
        
        const statusCounts = await Fee.aggregate([
            { $group: { _id: "$status", count: { $sum: 1 } } }
        ]);
        
        const monthlyCollection = await Fee.aggregate([
            { $unwind: "$payments" },
            {
                $group: {
                    _id: {
                        year: { $year: "$payments.paymentDate" },
                        month: { $month: "$payments.paymentDate" }
                    },
                    total: { $sum: "$payments.amount" }
                }
            },
            { $sort: { "_id.year": -1, "_id.month": -1 } },
            { $limit: 6 }
        ]);
        
        res.json({
            success: true,
            statistics: {
                totalFees: totalFees[0]?.total || 0,
                totalCollected: totalCollected[0]?.total || 0,
                totalPending: totalPending[0]?.total || 0,
                statusCounts: statusCounts,
                monthlyCollection: monthlyCollection
            }
        });
        
    } catch (error) {
        console.error("Get fee statistics error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};