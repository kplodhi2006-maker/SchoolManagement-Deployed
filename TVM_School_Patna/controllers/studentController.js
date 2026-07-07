// import Student from "../models/Student.js";
// import { generateLoginId, generateRandomPassword } from "../utils/generateLoginId.js";
// import bcrypt from "bcryptjs";

// // ==================== ADD STUDENT ====================
// export const addStudent = async (req, res) => {
//     try {
//         console.log("📝 Received student data:", req.body);
        
//         const { 
//             name, fatherName, motherName, dateOfBirth, email, phone, 
//             parentPhone, aadharCard, class: className, section, rollNumber, 
//             address, gender, batch 
//         } = req.body;
        
//         // Validation
//         if (!name || !fatherName || !motherName || !dateOfBirth || !email || 
//             !parentPhone || !rollNumber || !className || !section) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "All required fields must be filled" 
//             });
//         }
        
//         // Check if student already exists
//         const existingStudent = await Student.findOne({ 
//             $or: [{ email }, { rollNumber }] 
//         });
        
//         if (existingStudent) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "Student with this email or roll number already exists" 
//             });
//         }
        
//         // Get all existing unique IDs
//         const allStudents = await Student.find({}, 'uniqueId');
//         const existingIds = allStudents.map(s => s.uniqueId || '');
        
//         // Generate Unique ID and Password
//         const uniqueId = generateLoginId('student', existingIds);
//         const plainPassword = generateRandomPassword();
//         const hashedPassword = await bcrypt.hash(plainPassword, 10);
        
//         const student = new Student({
//             uniqueId,
//             name,
//             fatherName,
//             motherName,
//             dateOfBirth: new Date(dateOfBirth),
//             email,
//             phone: phone || '',
//             parentPhone,
//             aadharCard: aadharCard || '',
//             password: hashedPassword,
//             plainPassword: plainPassword,
//             class: className,
//             section,
//             rollNumber,
//             address: address || '',
//             gender: gender || 'Male',
//             batch: batch || '2026-27',
//             role: 'student',
//             status: 'Active',
//             classHistory: []
//         });
        
//         await student.save();
        
//         console.log("✅ Student saved:", student.uniqueId);
        
//         res.status(201).json({
//             success: true,
//             message: "Student added successfully",
//             student: {
//                 id: student._id,
//                 uniqueId,
//                 name,
//                 email,
//                 class: className,
//                 section,
//                 rollNumber
//             },
//             credentials: {
//                 uniqueId: uniqueId,
//                 password: plainPassword
//             }
//         });
        
//     } catch (error) {
//         console.error("❌ Add student error:", error);
//         res.status(500).json({ 
//             success: false, 
//             message: error.message 
//         });
//     }
// };

// // ==================== GET ALL STUDENTS ====================
// export const getAllStudents = async (req, res) => {
//     try {
//         const students = await Student.find({}, '-password')
//             .sort({ class: 1, section: 1, rollNumber: 1 });
//         res.json(students);
//     } catch (error) {
//         console.error("Get students error:", error);
//         res.status(500).json({ message: error.message });
//     }
// };

// // ==================== GET STUDENT BY ID ====================
// export const getStudentById = async (req, res) => {
//     try {
//         const student = await Student.findById(req.params.id).select("-password");
//         if (!student) {
//             return res.status(404).json({ message: "Student not found" });
//         }
//         res.json(student);
//     } catch (error) {
//         console.error("Get student error:", error);
//         res.status(500).json({ message: error.message });
//     }
// };

// // ==================== UPDATE STUDENT ====================
// export const updateStudent = async (req, res) => {
//     try {
//         const student = await Student.findByIdAndUpdate(
//             req.params.id, 
//             { $set: req.body }, 
//             { new: true, runValidators: true }
//         ).select('-password');
        
//         if (!student) return res.status(404).json({ message: "Student not found" });
//         res.json({ success: true, message: "Student updated successfully", student });
//     } catch (error) {
//         console.error("Update student error:", error);
//         res.status(500).json({ message: error.message });
//     }
// };

// // ==================== DELETE STUDENT ====================
// export const deleteStudent = async (req, res) => {
//     try {
//         const student = await Student.findByIdAndDelete(req.params.id);
//         if (!student) return res.status(404).json({ message: "Student not found" });
//         res.json({ success: true, message: "Student deleted successfully" });
//     } catch (error) {
//         console.error("Delete student error:", error);
//         res.status(500).json({ message: error.message });
//     }
// };

// // ==================== SEARCH STUDENTS ====================
// export const searchStudents = async (req, res) => {
//     try {
//         const { search, class: className, section, batch, status } = req.query;
//         let query = {};
        
//         if (className && className !== '') query.class = className;
//         if (section && section !== '') query.section = section;
//         if (batch && batch !== '') query.batch = batch;
//         if (status && status !== '') query.status = status;
        
//         if (search && search !== '') {
//             query.$or = [
//                 { name: { $regex: search, $options: 'i' } },
//                 { uniqueId: { $regex: search, $options: 'i' } },
//                 { rollNumber: { $regex: search, $options: 'i' } },
//                 { fatherName: { $regex: search, $options: 'i' } },
//                 { email: { $regex: search, $options: 'i' } }
//             ];
//         }
        
//         const students = await Student.find(query, '-password')
//             .sort({ class: 1, section: 1, rollNumber: 1 });
//         res.json(students);
//     } catch (error) {
//         console.error("Search students error:", error);
//         res.status(500).json({ message: error.message });
//     }
// };

// // ==================== STUDENT ACTION (Promote/Transfer/TC/Dropout/Passout) ====================
// export const studentAction = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const { action, data } = req.body;
        
//         const student = await Student.findById(id);
//         if (!student) {
//             return res.status(404).json({ success: false, message: "Student not found" });
//         }
        
//         let historyEntry = null;
//         let responseMessage = "";
        
//         switch(action) {
//             case 'promote':
//                 // Save current details in history
//                 historyEntry = {
//                     batch: student.batch,
//                     class: student.class,
//                     section: student.section,
//                     rollNumber: student.rollNumber,
//                     promotedOn: new Date(),
//                     promotedBy: req.user?.name || 'Admin'
//                 };
//                 student.classHistory.push(historyEntry);
                
//                 // Update to new class/section
//                 if (data.newClass) student.class = data.newClass;
//                 if (data.newSection) student.section = data.newSection;
//                 if (data.newRoll) student.rollNumber = data.newRoll;
//                 if (data.newBatch) student.batch = data.newBatch;
                
//                 student.status = 'Active';
//                 responseMessage = `✅ Student promoted to ${student.class}-${student.section}`;
//                 break;
                
//             case 'transfer':
//                 // Class Transfer or Section Transfer
//                 if (data.newClass) student.class = data.newClass;
//                 if (data.newSection) student.section = data.newSection;
//                 if (data.newBatch) student.batch = data.newBatch;
                
//                 student.status = 'Active';
//                 responseMessage = `🔄 Student transferred to ${student.class}-${student.section}`;
//                 break;
                
//             case 'tc':
//                 // Transfer Certificate
//                 student.status = 'Transferred';
//                 student.tcIssued = true;
//                 student.leavingDate = new Date();
//                 student.leavingReason = data.reason || 'TC Issued';
//                 responseMessage = `📄 TC issued for ${student.name}`;
//                 break;
                
//             case 'dropout':
//                 // Dropout
//                 student.status = 'Dropped';
//                 student.leavingDate = new Date();
//                 student.leavingReason = data.reason || 'Dropped out';
//                 responseMessage = `❌ ${student.name} marked as dropped out`;
//                 break;
                
//             case 'passout':
//                 // Pass Out
//                 student.status = 'Passed Out';
//                 student.leavingDate = new Date();
//                 student.leavingReason = data.year ? `Passed Out (${data.year})` : 'Passed Out';
//                 responseMessage = `🎓 ${student.name} passed out successfully`;
//                 break;
                
//             default:
//                 return res.status(400).json({ 
//                     success: false, 
//                     message: "Invalid action. Allowed: promote, transfer, tc, dropout, passout" 
//                 });
//         }
        
//         await student.save();
        
//         res.json({ 
//             success: true, 
//             message: responseMessage,
//             student: {
//                 id: student._id,
//                 name: student.name,
//                 class: student.class,
//                 section: student.section,
//                 status: student.status
//             }
//         });
        
//     } catch (error) {
//         console.error("Student action error:", error);
//         res.status(500).json({ 
//             success: false, 
//             message: error.message 
//         });
//     }
// };

// // ==================== BULK PROMOTION ====================
// export const bulkPromote = async (req, res) => {
//     try {
//         const { fromClass, fromSection, toClass, toSection, batch } = req.body;
        
//         if (!fromClass || !toClass) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "From Class and To Class are required" 
//             });
//         }
        
//         // Build query
//         const query = { 
//             class: fromClass, 
//             status: 'Active' 
//         };
//         if (fromSection && fromSection !== '') {
//             query.section = fromSection;
//         }
        
//         const students = await Student.find(query);
        
//         if (students.length === 0) {
//             return res.status(404).json({ 
//                 success: false, 
//                 message: `No active students found in ${fromClass}${fromSection ? ' - '+fromSection : ''}` 
//             });
//         }
        
//         let promotedCount = 0;
//         let errors = [];
        
//         for (const student of students) {
//             try {
//                 // Save history
//                 student.classHistory.push({
//                     batch: student.batch,
//                     class: student.class,
//                     section: student.section,
//                     rollNumber: student.rollNumber,
//                     promotedOn: new Date(),
//                     promotedBy: req.user?.name || 'Admin'
//                 });
                
//                 // Update
//                 student.class = toClass;
//                 if (toSection) student.section = toSection;
//                 if (batch) student.batch = batch;
                
//                 // Auto-generate new roll number if needed
//                 // (Will be handled by regenerate function separately)
                
//                 await student.save();
//                 promotedCount++;
//             } catch (err) {
//                 errors.push({ 
//                     student: student.name, 
//                     error: err.message 
//                 });
//             }
//         }
        
//         res.json({
//             success: true,
//             message: `✅ ${promotedCount} students promoted from ${fromClass} to ${toClass}`,
//             promotedCount,
//             errors: errors.length > 0 ? errors : undefined
//         });
        
//     } catch (error) {
//         console.error("Bulk promotion error:", error);
//         res.status(500).json({ 
//             success: false, 
//             message: error.message 
//         });
//     }
// };

// // ==================== BATCH TRANSFER ====================
// export const batchTransfer = async (req, res) => {
//     try {
//         const { fromBatch, toBatch, class: className, section } = req.body;
        
//         if (!fromBatch || !toBatch) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "From Batch and To Batch are required" 
//             });
//         }
        
//         if (fromBatch === toBatch) {
//             return res.status(400).json({ 
//                 success: false, 
//                 message: "From and To batches cannot be same" 
//             });
//         }
        
//         const query = { 
//             batch: fromBatch,
//             status: 'Active'
//         };
//         if (className && className !== '') query.class = className;
//         if (section && section !== '') query.section = section;
        
//         const students = await Student.find(query);
        
//         if (students.length === 0) {
//             return res.status(404).json({ 
//                 success: false, 
//                 message: `No active students found in batch ${fromBatch}` 
//             });
//         }
        
//         let transferredCount = 0;
        
//         for (const student of students) {
//             student.batch = toBatch;
//             await student.save();
//             transferredCount++;
//         }
        
//         res.json({
//             success: true,
//             message: `✅ ${transferredCount} students transferred from batch ${fromBatch} to ${toBatch}`,
//             transferredCount
//         });
        
//     } catch (error) {
//         console.error("Batch transfer error:", error);
//         res.status(500).json({ 
//             success: false, 
//             message: error.message 
//         });
//     }
// };

// // ==================== REGENERATE ROLL NUMBERS ====================
// export const regenerateRollNumbers = async (req, res) => {
//     try {
//         const { class: className, section } = req.query;
        
//         const query = { status: 'Active' };
//         if (className && className !== '') query.class = className;
//         if (section && section !== '') query.section = section;
        
//         const students = await Student.find(query)
//             .sort({ class: 1, section: 1, name: 1 });
        
//         if (students.length === 0) {
//             return res.status(404).json({ 
//                 success: false, 
//                 message: "No active students found" 
//             });
//         }
        
//         // Group by class and section
//         const groups = {};
//         for (const student of students) {
//             const key = `${student.class}-${student.section}`;
//             if (!groups[key]) groups[key] = [];
//             groups[key].push(student);
//         }
        
//         let regeneratedCount = 0;
        
//         for (const key in groups) {
//             const groupStudents = groups[key];
//             let rollCounter = 1;
            
//             for (const student of groupStudents) {
//                 // Format: 2-digit number (01, 02, 03, ...)
//                 student.rollNumber = rollCounter.toString().padStart(2, '0');
//                 await student.save();
//                 rollCounter++;
//                 regeneratedCount++;
//             }
//         }
        
//         res.json({
//             success: true,
//             message: `✅ Roll numbers regenerated for ${regeneratedCount} students`,
//             count: regeneratedCount
//         });
        
//     } catch (error) {
//         console.error("Regenerate roll numbers error:", error);
//         res.status(500).json({ 
//             success: false, 
//             message: error.message 
//         });
//     }
// };

// // ==================== GET STUDENT HISTORY ====================
// export const getStudentHistory = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const student = await Student.findById(id)
//             .select('name uniqueId classHistory status')
//             .lean();
        
//         if (!student) {
//             return res.status(404).json({ message: "Student not found" });
//         }
        
//         res.json({
//             success: true,
//             student: {
//                 name: student.name,
//                 uniqueId: student.uniqueId,
//                 currentStatus: student.status,
//                 currentClass: student.class,
//                 currentSection: student.section
//             },
//             history: student.classHistory || []
//         });
        
//     } catch (error) {
//         console.error("Get student history error:", error);
//         res.status(500).json({ message: error.message });
//     }
// };

// // ==================== GET PROMOTION HISTORY (All Students) ====================
// export const getPromotionHistory = async (req, res) => {
//     try {
//         const { class: className, section, batch } = req.query;
        
//         const query = {};
//         if (className) query.class = className;
//         if (section) query.section = section;
//         if (batch) query.batch = batch;
        
//         const students = await Student.find(query)
//             .select('name uniqueId class section batch classHistory')
//             .lean();
        
//         const history = [];
        
//         for (const student of students) {
//             if (student.classHistory && student.classHistory.length > 0) {
//                 for (const entry of student.classHistory) {
//                     history.push({
//                         studentName: student.name,
//                         uniqueId: student.uniqueId,
//                         fromClass: entry.class,
//                         fromSection: entry.section,
//                         fromBatch: entry.batch,
//                         toClass: student.class,
//                         toSection: student.section,
//                         toBatch: student.batch,
//                         promotedOn: entry.promotedOn,
//                         promotedBy: entry.promotedBy || 'Admin'
//                     });
//                 }
//             }
//         }
        
//         // Sort by promotedOn (newest first)
//         history.sort((a, b) => new Date(b.promotedOn) - new Date(a.promotedOn));
        
//         res.json({
//             success: true,
//             count: history.length,
//             history
//         });
        
//     } catch (error) {
//         console.error("Get promotion history error:", error);
//         res.status(500).json({ message: error.message });
//     }
// };

// // ==================== GET STUDENTS BY CLASS ====================
// export const getStudentsByClass = async (req, res) => {
//     try {
//         const { class: className, section } = req.params;
//         const query = { class: className };
//         if (section) query.section = section;
        
//         const students = await Student.find(query, '-password')
//             .sort({ rollNumber: 1 });
        
//         res.json(students);
//     } catch (error) {
//         console.error("Get students by class error:", error);
//         res.status(500).json({ message: error.message });
//     }
// };

// // ==================== GET STATISTICS ====================
// export const getStatistics = async (req, res) => {
//     try {
//         const totalStudents = await Student.countDocuments();
//         const activeStudents = await Student.countDocuments({ status: 'Active' });
//         const transferred = await Student.countDocuments({ status: 'Transferred' });
//         const dropped = await Student.countDocuments({ status: 'Dropped' });
//         const passedOut = await Student.countDocuments({ status: 'Passed Out' });
        
//         const classWise = await Student.aggregate([
//             { $match: { status: 'Active' } },
//             { $group: { _id: '$class', count: { $sum: 1 } } },
//             { $sort: { _id: 1 } }
//         ]);
        
//         res.json({
//             success: true,
//             statistics: {
//                 total: totalStudents,
//                 active: activeStudents,
//                 transferred,
//                 dropped,
//                 passedOut,
//                 classWise
//             }
//         });
        
//     } catch (error) {
//         console.error("Get statistics error:", error);
//         res.status(500).json({ message: error.message });
//     }
// };

import Student from "../models/Student.js";
import { generateLoginId, generateRandomPassword } from "../utils/generateLoginId.js";
import bcrypt from "bcryptjs";

// ==================== ADD STUDENT ====================
export const addStudent = async (req, res) => {
    try {
        console.log("📝 Received student data:", req.body);
        
        const { 
            name, fatherName, motherName, dateOfBirth, email, phone, 
            parentPhone, aadharCard, class: className, section, rollNumber, 
            address, gender, batch 
        } = req.body;
        
        // Validation
        if (!name || !fatherName || !motherName || !dateOfBirth || !email || 
            !parentPhone || !rollNumber || !className || !section) {
            return res.status(400).json({ 
                success: false, 
                message: "All required fields must be filled" 
            });
        }
        
        // Check if student already exists
        const existingStudent = await Student.findOne({ 
            $or: [{ email }, { rollNumber }] 
        });
        
        if (existingStudent) {
            return res.status(400).json({ 
                success: false, 
                message: "Student with this email or roll number already exists" 
            });
        }
        
        // Get all existing unique IDs
        const allStudents = await Student.find({}, 'uniqueId');
        const existingIds = allStudents.map(s => s.uniqueId || '');
        
        // Generate Unique ID and Password
        const uniqueId = generateLoginId('student', existingIds);
        const plainPassword = generateRandomPassword();
        const hashedPassword = await bcrypt.hash(plainPassword, 10);
        
        const student = new Student({
            uniqueId,
            name,
            fatherName,
            motherName,
            dateOfBirth: new Date(dateOfBirth),
            email,
            phone: phone || '',
            parentPhone,
            aadharCard: aadharCard || '',
            password: hashedPassword,
            plainPassword: plainPassword,
            class: className,
            section,
            rollNumber,
            address: address || '',
            gender: gender || 'Male',
            batch: batch || '2026-27',
            role: 'student',
            status: 'Active',
            classHistory: []
        });
        
        await student.save();
        
        console.log("✅ Student saved:", student.uniqueId);
        
        res.status(201).json({
            success: true,
            message: "Student added successfully",
            student: {
                id: student._id,
                uniqueId,
                name,
                email,
                class: className,
                section,
                rollNumber
            },
            credentials: {
                uniqueId: uniqueId,
                password: plainPassword
            }
        });
        
    } catch (error) {
        console.error("❌ Add student error:", error);
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
};

// ==================== GET ALL STUDENTS ====================
export const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find({}, '-password')
            .sort({ class: 1, section: 1, rollNumber: 1 });
        res.json(students);
    } catch (error) {
        console.error("Get students error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==================== GET STUDENT BY ID ====================
export const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).select("-password");
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        res.json(student);
    } catch (error) {
        console.error("Get student error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==================== UPDATE STUDENT ====================
export const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id, 
            { $set: req.body }, 
            { new: true, runValidators: true }
        ).select('-password');
        
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json({ success: true, message: "Student updated successfully", student });
    } catch (error) {
        console.error("Update student error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==================== DELETE STUDENT ====================
export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).json({ message: "Student not found" });
        res.json({ success: true, message: "Student deleted successfully" });
    } catch (error) {
        console.error("Delete student error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==================== SEARCH STUDENTS ====================
export const searchStudents = async (req, res) => {
    try {
        const { search, class: className, section, batch, status } = req.query;
        let query = {};
        
        if (className && className !== '') query.class = className;
        if (section && section !== '') query.section = section;
        if (batch && batch !== '') query.batch = batch;
        if (status && status !== '') query.status = status;
        
        if (search && search !== '') {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { uniqueId: { $regex: search, $options: 'i' } },
                { rollNumber: { $regex: search, $options: 'i' } },
                { fatherName: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } }
            ];
        }
        
        const students = await Student.find(query, '-password')
            .sort({ class: 1, section: 1, rollNumber: 1 });
        res.json(students);
    } catch (error) {
        console.error("Search students error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==================== STUDENT ACTION (Promote/Transfer/TC/Dropout/Passout) ====================
export const studentAction = async (req, res) => {
    try {
        const { id } = req.params;
        const { action, data } = req.body;
        
        console.log(`🔄 Student Action: ${action} for student ${id}`, data);
        
        const student = await Student.findById(id);
        if (!student) {
            return res.status(404).json({ success: false, message: "Student not found" });
        }
        
        let responseMessage = "";
        
        switch(action) {
            case 'promote':
                // Save current details in history
                if (!student.classHistory) student.classHistory = [];
                
                student.classHistory.push({
                    batch: student.batch || '',
                    class: student.class,
                    section: student.section,
                    rollNumber: student.rollNumber,
                    promotedOn: new Date(),
                    promotedBy: req.user?.name || 'Admin',
                    reason: data.reason || 'Promoted'
                });
                
                // Update to new class/section
                if (data.newClass) student.class = data.newClass;
                if (data.newSection) student.section = data.newSection;
                if (data.newRoll) student.rollNumber = data.newRoll;
                if (data.newBatch) student.batch = data.newBatch;
                
                student.status = 'Active';
                responseMessage = `✅ Student promoted to ${student.class}-${student.section}`;
                break;
                
            case 'transfer':
                // Class Transfer or Section Transfer
                if (!data.newClass) {
                    return res.status(400).json({ 
                        success: false, 
                        message: "Please select a class to transfer to" 
                    });
                }
                
                // Save current details in history
                if (!student.classHistory) student.classHistory = [];
                
                student.classHistory.push({
                    batch: student.batch || '',
                    class: student.class,
                    section: student.section,
                    rollNumber: student.rollNumber,
                    promotedOn: new Date(),
                    promotedBy: req.user?.name || 'Admin',
                    reason: data.reason || 'Class Transfer'
                });
                
                // Update to new class/section
                student.class = data.newClass;
                if (data.newSection) student.section = data.newSection;
                if (data.newBatch) student.batch = data.newBatch;
                if (data.newRoll) student.rollNumber = data.newRoll;
                
                student.status = 'Active';
                student.transferReason = data.reason || 'Class Transfer';
                student.lastTransferredOn = new Date();
                
                responseMessage = `🔄 Student transferred to ${student.class}-${student.section}`;
                break;
                
            case 'tc':
                // Transfer Certificate
                if (!student.classHistory) student.classHistory = [];
                
                student.classHistory.push({
                    batch: student.batch || '',
                    class: student.class,
                    section: student.section,
                    rollNumber: student.rollNumber,
                    promotedOn: new Date(),
                    promotedBy: req.user?.name || 'Admin',
                    reason: data.reason || 'TC Issued'
                });
                
                student.status = 'Transferred';
                student.tcIssued = true;
                student.tcIssuedOn = new Date();
                student.tcReason = data.reason || 'TC Issued';
                student.leavingDate = new Date();
                student.leavingReason = data.reason || 'TC Issued';
                
                responseMessage = `📄 TC issued for ${student.name}`;
                break;
                
            case 'dropout':
                // Dropout
                if (!student.classHistory) student.classHistory = [];
                
                student.classHistory.push({
                    batch: student.batch || '',
                    class: student.class,
                    section: student.section,
                    rollNumber: student.rollNumber,
                    promotedOn: new Date(),
                    promotedBy: req.user?.name || 'Admin',
                    reason: data.reason || 'Dropped Out'
                });
                
                student.status = 'Dropped';
                student.leavingDate = new Date();
                student.leavingReason = data.reason || 'Dropped out';
                student.dropoutReason = data.reason || 'Dropped out';
                student.droppedOn = new Date();
                
                responseMessage = `❌ ${student.name} marked as dropped out`;
                break;
                
            case 'passout':
                // Pass Out
                if (!student.classHistory) student.classHistory = [];
                
                student.classHistory.push({
                    batch: student.batch || '',
                    class: student.class,
                    section: student.section,
                    rollNumber: student.rollNumber,
                    promotedOn: new Date(),
                    promotedBy: req.user?.name || 'Admin',
                    reason: data.year ? `Passed Out (${data.year})` : 'Passed Out'
                });
                
                student.status = 'Passed Out';
                student.leavingDate = new Date();
                student.leavingReason = data.year ? `Passed Out (${data.year})` : 'Passed Out';
                student.passoutYear = data.year || new Date().getFullYear().toString();
                student.passedOn = new Date();
                
                responseMessage = `🎓 ${student.name} passed out successfully`;
                break;
                
            default:
                return res.status(400).json({ 
                    success: false, 
                    message: "Invalid action. Allowed: promote, transfer, tc, dropout, passout" 
                });
        }
        
        await student.save();
        
        res.json({ 
            success: true, 
            message: responseMessage,
            student: {
                id: student._id,
                name: student.name,
                class: student.class,
                section: student.section,
                status: student.status
            }
        });
        
    } catch (error) {
        console.error("Student action error:", error);
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
};

// ==================== BULK PROMOTION ====================
export const bulkPromote = async (req, res) => {
    try {
        const { fromClass, fromSection, toClass, toSection, batch } = req.body;
        
        if (!fromClass || !toClass) {
            return res.status(400).json({ 
                success: false, 
                message: "From Class and To Class are required" 
            });
        }
        
        // Build query
        const query = { 
            class: fromClass, 
            status: 'Active' 
        };
        if (fromSection && fromSection !== '') {
            query.section = fromSection;
        }
        
        const students = await Student.find(query);
        
        if (students.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: `No active students found in ${fromClass}${fromSection ? ' - '+fromSection : ''}` 
            });
        }
        
        let promotedCount = 0;
        let errors = [];
        
        for (const student of students) {
            try {
                // Save history
                if (!student.classHistory) student.classHistory = [];
                
                student.classHistory.push({
                    batch: student.batch || '',
                    class: student.class,
                    section: student.section,
                    rollNumber: student.rollNumber,
                    promotedOn: new Date(),
                    promotedBy: req.user?.name || 'Admin',
                    reason: `Bulk Promotion from ${fromClass} to ${toClass}`
                });
                
                // Update
                student.class = toClass;
                if (toSection) student.section = toSection;
                if (batch) student.batch = batch;
                
                await student.save();
                promotedCount++;
            } catch (err) {
                errors.push({ 
                    student: student.name, 
                    error: err.message 
                });
            }
        }
        
        res.json({
            success: true,
            message: `✅ ${promotedCount} students promoted from ${fromClass} to ${toClass}`,
            promotedCount,
            errors: errors.length > 0 ? errors : undefined
        });
        
    } catch (error) {
        console.error("Bulk promotion error:", error);
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
};

// ==================== BATCH TRANSFER ====================
export const batchTransfer = async (req, res) => {
    try {
        const { fromBatch, toBatch, class: className, section } = req.body;
        
        if (!fromBatch || !toBatch) {
            return res.status(400).json({ 
                success: false, 
                message: "From Batch and To Batch are required" 
            });
        }
        
        if (fromBatch === toBatch) {
            return res.status(400).json({ 
                success: false, 
                message: "From and To batches cannot be same" 
            });
        }
        
        const query = { 
            batch: fromBatch,
            status: 'Active'
        };
        if (className && className !== '') query.class = className;
        if (section && section !== '') query.section = section;
        
        const students = await Student.find(query);
        
        if (students.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: `No active students found in batch ${fromBatch}` 
            });
        }
        
        let transferredCount = 0;
        
        for (const student of students) {
            // Save to history
            if (!student.classHistory) student.classHistory = [];
            
            student.classHistory.push({
                batch: student.batch || '',
                class: student.class,
                section: student.section,
                rollNumber: student.rollNumber,
                promotedOn: new Date(),
                promotedBy: req.user?.name || 'Admin',
                reason: `Batch Transfer from ${fromBatch} to ${toBatch}`
            });
            
            student.batch = toBatch;
            await student.save();
            transferredCount++;
        }
        
        res.json({
            success: true,
            message: `✅ ${transferredCount} students transferred from batch ${fromBatch} to ${toBatch}`,
            transferredCount
        });
        
    } catch (error) {
        console.error("Batch transfer error:", error);
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
};

// ==================== REGENERATE ROLL NUMBERS ====================
export const regenerateRollNumbers = async (req, res) => {
    try {
        const { class: className, section } = req.query;
        
        const query = { status: 'Active' };
        if (className && className !== '') query.class = className;
        if (section && section !== '') query.section = section;
        
        const students = await Student.find(query)
            .sort({ class: 1, section: 1, name: 1 });
        
        if (students.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: "No active students found" 
            });
        }
        
        // Group by class and section
        const groups = {};
        for (const student of students) {
            const key = `${student.class}-${student.section}`;
            if (!groups[key]) groups[key] = [];
            groups[key].push(student);
        }
        
        let regeneratedCount = 0;
        
        for (const key in groups) {
            const groupStudents = groups[key];
            let rollCounter = 1;
            
            for (const student of groupStudents) {
                // Format: 2-digit number (01, 02, 03, ...)
                student.rollNumber = rollCounter.toString().padStart(2, '0');
                await student.save();
                rollCounter++;
                regeneratedCount++;
            }
        }
        
        res.json({
            success: true,
            message: `✅ Roll numbers regenerated for ${regeneratedCount} students`,
            count: regeneratedCount
        });
        
    } catch (error) {
        console.error("Regenerate roll numbers error:", error);
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
};

// ==================== GET STUDENT HISTORY ====================
export const getStudentHistory = async (req, res) => {
    try {
        const { id } = req.params;
        const student = await Student.findById(id)
            .select('name uniqueId class section batch status classHistory')
            .lean();
        
        if (!student) {
            return res.status(404).json({ message: "Student not found" });
        }
        
        res.json({
            success: true,
            student: {
                name: student.name,
                uniqueId: student.uniqueId,
                currentStatus: student.status,
                currentClass: student.class,
                currentSection: student.section,
                currentBatch: student.batch
            },
            history: student.classHistory || []
        });
        
    } catch (error) {
        console.error("Get student history error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==================== GET PROMOTION HISTORY (All Students) ====================
export const getPromotionHistory = async (req, res) => {
    try {
        const { class: className, section, batch } = req.query;
        
        const query = {};
        if (className) query.class = className;
        if (section) query.section = section;
        if (batch) query.batch = batch;
        
        const students = await Student.find(query)
            .select('name uniqueId class section batch classHistory')
            .lean();
        
        const history = [];
        
        for (const student of students) {
            if (student.classHistory && student.classHistory.length > 0) {
                for (const entry of student.classHistory) {
                    history.push({
                        studentName: student.name,
                        uniqueId: student.uniqueId,
                        fromClass: entry.class,
                        fromSection: entry.section,
                        fromBatch: entry.batch || '',
                        toClass: student.class,
                        toSection: student.section,
                        toBatch: student.batch || '',
                        promotedOn: entry.promotedOn,
                        promotedBy: entry.promotedBy || 'Admin',
                        reason: entry.reason || 'Promoted'
                    });
                }
            }
        }
        
        // Sort by promotedOn (newest first)
        history.sort((a, b) => new Date(b.promotedOn) - new Date(a.promotedOn));
        
        res.json({
            success: true,
            count: history.length,
            history
        });
        
    } catch (error) {
        console.error("Get promotion history error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==================== GET STUDENTS BY CLASS ====================
export const getStudentsByClass = async (req, res) => {
    try {
        const { class: className, section } = req.params;
        const query = { class: className };
        if (section) query.section = section;
        
        const students = await Student.find(query, '-password')
            .sort({ rollNumber: 1 });
        
        res.json(students);
    } catch (error) {
        console.error("Get students by class error:", error);
        res.status(500).json({ message: error.message });
    }
};

// ==================== GET STATISTICS ====================
export const getStatistics = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();
        const activeStudents = await Student.countDocuments({ status: 'Active' });
        const transferred = await Student.countDocuments({ status: 'Transferred' });
        const dropped = await Student.countDocuments({ status: 'Dropped' });
        const passedOut = await Student.countDocuments({ status: 'Passed Out' });
        
        const classWise = await Student.aggregate([
            { $match: { status: 'Active' } },
            { $group: { _id: '$class', count: { $sum: 1 } } },
            { $sort: { _id: 1 } }
        ]);
        
        res.json({
            success: true,
            statistics: {
                total: totalStudents,
                active: activeStudents,
                transferred,
                dropped,
                passedOut,
                classWise
            }
        });
        
    } catch (error) {
        console.error("Get statistics error:", error);
        res.status(500).json({ message: error.message });
    }
};