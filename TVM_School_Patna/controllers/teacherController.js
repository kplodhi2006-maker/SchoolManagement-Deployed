// // import Teacher from "../models/Teacher.js";
// // import { generateLoginId, generateRandomPassword } from "../utils/generateLoginId.js";
// // import bcrypt from "bcryptjs";

// // // Add Teacher with Auto ID and Password
// // export const addTeacher = async (req, res) => {
// //     try {
// //         const { name, email, phone, subject, qualification, experience, classTeacherOf, salary } = req.body;
        
// //         const existingTeacher = await Teacher.findOne({ email });
// //         if (existingTeacher) {
// //             return res.status(400).json({ message: "Teacher with this email already exists" });
// //         }
        
// //         const allTeachers = await Teacher.find({}, 'uniqueId');
// //         const existingIds = allTeachers.map(t => t.uniqueId);
        
// //         const uniqueId = generateLoginId('teacher', existingIds);
// //         const plainPassword = generateRandomPassword();
// //         const hashedPassword = await bcrypt.hash(plainPassword, 10);
        
// //         const teacher = new Teacher({
// //             uniqueId, name, email, phone, password: hashedPassword,
// //             subject, qualification, experience, classTeacherOf, salary: salary || 0, role: 'teacher'
// //         });
        
// //         await teacher.save();
        
// //         res.status(201).json({
// //             success: true,
// //             message: "Teacher added successfully",
// //             teacher: { id: teacher._id, uniqueId, name, email, subject },
// //             credentials: { uniqueId, password: plainPassword }
// //         });
// //     } catch (error) {
// //         res.status(500).json({ message: error.message });
// //     }
// // };

// // // Get All Teachers
// // export const getAllTeachers = async (req, res) => {
// //     try {
// //         const teachers = await Teacher.find({}, '-password');
// //         res.json(teachers);
// //     } catch (error) {
// //         res.status(500).json({ message: error.message });
// //     }
// // };

// // // Update Teacher
// // export const updateTeacher = async (req, res) => {
// //     try {
// //         const teacher = await Teacher.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true }).select('-password');
// //         if (!teacher) return res.status(404).json({ message: "Teacher not found" });
// //         res.json({ success: true, message: "Teacher updated successfully", teacher });
// //     } catch (error) {
// //         res.status(500).json({ message: error.message });
// //     }
// // };

// // // Delete Teacher
// // export const deleteTeacher = async (req, res) => {
// //     try {
// //         const teacher = await Teacher.findByIdAndDelete(req.params.id);
// //         if (!teacher) return res.status(404).json({ message: "Teacher not found" });
// //         res.json({ success: true, message: "Teacher deleted successfully" });
// //     } catch (error) {
// //         res.status(500).json({ message: error.message });
// //     }
// // };

// // // Search Teachers
// // export const searchTeachers = async (req, res) => {
// //     try {
// //         const { search, subject } = req.query;
// //         let query = {};
// //         if (search) {
// //             query.$or = [
// //                 { name: { $regex: search, $options: 'i' } },
// //                 { uniqueId: { $regex: search, $options: 'i' } },
// //                 { email: { $regex: search, $options: 'i' } }
// //             ];
// //         }
// //         if (subject) query.subject = subject;
        
// //         const teachers = await Teacher.find(query, '-password');
// //         res.json(teachers);
// //     } catch (error) {
// //         res.status(500).json({ message: error.message });
// //     }
// // };
// // export const getTeacherById = async (req, res) => {
// //     try {

// //         const teacher = await Teacher
// //             .findById(req.params.id)
// //             .select("-password");

// //         if (!teacher) {
// //             return res.status(404).json({
// //                 message: "Teacher not found"
// //             });
// //         }

// //         res.json(teacher);

// //     } catch (error) {

// //         res.status(500).json({
// //             message: error.message
// //         });

// //     }
// // };


// import Teacher from "../models/Teacher.js";
// import { generateLoginId, generateRandomPassword } from "../utils/generateLoginId.js";
// import bcrypt from "bcryptjs";

// // ================= ADD TEACHER =================
// export const addTeacher = async (req, res) => {
//     try {
//         const {
//             name,
//             email,
//             phone,
//             subject,
//             qualification,
//             experience,
//             classTeacherOf,
//             salary
//         } = req.body;

//         const existingTeacher = await Teacher.findOne({ email });

//         if (existingTeacher) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Teacher with this email already exists"
//             });
//         }

//         const allTeachers = await Teacher.find({}, "uniqueId");
//         const existingIds = allTeachers.map(t => t.uniqueId);

//         const uniqueId = generateLoginId("teacher", existingIds);
//         const plainPassword = generateRandomPassword();
//         const hashedPassword = await bcrypt.hash(plainPassword, 10);

//         const teacher = new Teacher({
//             uniqueId,
//             name,
//             email,
//             phone,

//             password: hashedPassword,
//             plainPassword,

//             subject,
//             qualification,
//             experience,
//             classTeacherOf,

//             salary: salary || 0,
//             role: "teacher"
//         });

//         await teacher.save();

//         res.status(201).json({
//             success: true,
//             message: "Teacher added successfully",

//             teacher: {
//                 id: teacher._id,
//                 uniqueId,
//                 name,
//                 email,
//                 subject
//             },

//             credentials: {
//                 uniqueId,
//                 password: plainPassword
//             }
//         });

//     } catch (error) {
//         console.error("Add Teacher Error:", error);

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// // ================= GET ALL TEACHERS =================
// export const getAllTeachers = async (req, res) => {
//     try {

//         const teachers = await Teacher
//             .find({})
//             .select("-password")
//             .sort({ createdAt: -1 });

//         res.json(teachers);

//     } catch (error) {

//         console.error("Get Teachers Error:", error);

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });

//     }
// };

// // ================= GET TEACHER BY ID =================
// export const getTeacherById = async (req, res) => {
//     try {

//         const teacher = await Teacher
//             .findById(req.params.id)
//             .select("-password");

//         if (!teacher) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Teacher not found"
//             });
//         }

//         res.json(teacher);

//     } catch (error) {

//         console.error("Get Teacher Error:", error);

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });

//     }
// };

// // ================= UPDATE TEACHER =================
// export const updateTeacher = async (req, res) => {
//     try {

//         const teacher = await Teacher.findByIdAndUpdate(
//             req.params.id,
//             { $set: req.body },
//             {
//                 new: true,
//                 runValidators: true
//             }
//         ).select("-password");

//         if (!teacher) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Teacher not found"
//             });
//         }

//         res.json({
//             success: true,
//             message: "Teacher updated successfully",
//             teacher
//         });

//     } catch (error) {

//         console.error("Update Teacher Error:", error);

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });

//     }
// };

// // ================= DELETE TEACHER =================
// export const deleteTeacher = async (req, res) => {
//     try {

//         const teacher = await Teacher.findByIdAndDelete(
//             req.params.id
//         );

//         if (!teacher) {
//             return res.status(404).json({
//                 success: false,
//                 message: "Teacher not found"
//             });
//         }

//         res.json({
//             success: true,
//             message: "Teacher deleted successfully"
//         });

//     } catch (error) {

//         console.error("Delete Teacher Error:", error);

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });

//     }
// };

// // ================= SEARCH TEACHERS =================
// export const searchTeachers = async (req, res) => {
//     try {

//         const { search, subject } = req.query;

//         let query = {};

//         if (search) {
//             query.$or = [
//                 {
//                     name: {
//                         $regex: search,
//                         $options: "i"
//                     }
//                 },
//                 {
//                     uniqueId: {
//                         $regex: search,
//                         $options: "i"
//                     }
//                 },
//                 {
//                     email: {
//                         $regex: search,
//                         $options: "i"
//                     }
//                 }
//             ];
//         }

//         if (subject) {
//             query.subject = subject;
//         }

//         const teachers = await Teacher
//             .find(query)
//             .select("-password");

//         res.json(teachers);

//     } catch (error) {

//         console.error("Search Teacher Error:", error);

//         res.status(500).json({
//             success: false,
//             message: error.message
//         });

//     }
// };

import Teacher from "../models/Teacher.js";
import { generateLoginId, generateRandomPassword } from "../utils/generateLoginId.js";
import bcrypt from "bcryptjs";

// Add Teacher with Auto ID and Password
export const addTeacher = async (req, res) => {
    try {
        console.log("📝 Received teacher data:", req.body);
        
        const { 
            name, employeeId, department, subjects, qualification, experience,
            dateOfBirth, gender, email, phone, alternatePhone, address,
            joiningDate
        } = req.body;
        
        // Validation
        if (!name || !employeeId || !department || !subjects || !subjects.length ||
            !qualification || !dateOfBirth || !email || !phone || !joiningDate) {
            return res.status(400).json({ 
                success: false, 
                message: "All required fields must be filled" 
            });
        }
        
        // Check if teacher already exists
        const existingTeacher = await Teacher.findOne({ 
            $or: [{ email }, { employeeId }] 
        });
        
        if (existingTeacher) {
            return res.status(400).json({ 
                success: false, 
                message: "Teacher with this email or employee ID already exists" 
            });
        }
        
        // Get all existing unique IDs
        const allTeachers = await Teacher.find({}, 'uniqueId');
        const existingIds = allTeachers.map(t => t.uniqueId || '');
        
        // Generate Unique ID and Password
        const uniqueId = generateLoginId('teacher', existingIds);
        const plainPassword = generateRandomPassword();
        const hashedPassword = await bcrypt.hash(plainPassword, 10);
        
        // Create teacher
        const teacher = new Teacher({
            uniqueId,
            name,
            employeeId,
            department,
            subjects: Array.isArray(subjects) ? subjects : [subjects],
            qualification,
            experience: experience || 0,
            dateOfBirth: new Date(dateOfBirth),
            gender: gender || 'Male',
            email,
            phone,
            alternatePhone: alternatePhone || '',
            address: address || '',
            password: hashedPassword,
            plainPassword: plainPassword,
            joiningDate: new Date(joiningDate),
            role: 'teacher'
        });
        
        await teacher.save();
        
        console.log("✅ Teacher saved:", teacher.uniqueId);
        
        res.status(201).json({
            success: true,
            message: "Teacher added successfully",
            teacher: {
                id: teacher._id,
                uniqueId,
                name,
                email,
                department,
                employeeId
            },
            credentials: {
                uniqueId: uniqueId,
                password: plainPassword
            }
        });
        
    } catch (error) {
        console.error("❌ Add teacher error:", error);
        res.status(500).json({ 
            success: false, 
            message: error.message 
        });
    }
};

// Get All Teachers
export const getAllTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find({}, '-password').sort({ department: 1, name: 1 });
        res.json(teachers);
    } catch (error) {
        console.error("Get teachers error:", error);
        res.status(500).json({ message: error.message });
    }
};

// Get Teacher by ID
export const getTeacherById = async (req, res) => {
    try {
        const teacher = await Teacher.findById(req.params.id).select("-password");

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher not found"
            });
        }

        res.json(teacher);

    } catch (error) {
        console.error("Get teacher error:", error);
        res.status(500).json({
            message: error.message
        });
    }
};

// Update Teacher
export const updateTeacher = async (req, res) => {
    try {
        // If subjects is a string, convert to array
        let updateData = { ...req.body };
        if (updateData.subjects && typeof updateData.subjects === 'string') {
            updateData.subjects = updateData.subjects.split(',').map(s => s.trim());
        }
        
        // Don't allow password update through this endpoint
        delete updateData.password;
        delete updateData.plainPassword;
        
        const teacher = await Teacher.findByIdAndUpdate(
            req.params.id, 
            { $set: updateData }, 
            { new: true, runValidators: true }
        ).select('-password -plainPassword');
        
        if (!teacher) return res.status(404).json({ message: "Teacher not found" });
        
        res.json({ success: true, message: "Teacher updated successfully", teacher });
    } catch (error) {
        console.error("Update teacher error:", error);
        res.status(500).json({ message: error.message });
    }
};

// Delete Teacher
export const deleteTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findByIdAndDelete(req.params.id);
        if (!teacher) return res.status(404).json({ message: "Teacher not found" });
        res.json({ success: true, message: "Teacher deleted successfully" });
    } catch (error) {
        console.error("Delete teacher error:", error);
        res.status(500).json({ message: error.message });
    }
};

// Search Teachers
export const searchTeachers = async (req, res) => {
    try {
        const { search, department, qualification } = req.query;
        let query = {};
        
        if (search && search !== '') {
            query.$or = [
                { name: { $regex: search, $options: 'i' } },
                { uniqueId: { $regex: search, $options: 'i' } },
                { employeeId: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
                { phone: { $regex: search, $options: 'i' } },
                { subjects: { $regex: search, $options: 'i' } }
            ];
        }
        if (department && department !== '') query.department = department;
        if (qualification && qualification !== '') query.qualification = qualification;
        
        const teachers = await Teacher.find(query, '-password -plainPassword').sort({ department: 1, name: 1 });
        res.json(teachers);
    } catch (error) {
        console.error("Search teachers error:", error);
        res.status(500).json({ message: error.message });
    }
};

// Get Teachers by Department
export const getTeachersByDepartment = async (req, res) => {
    try {
        const { department } = req.params;
        const teachers = await Teacher.find({ department, isActive: true }, '-password -plainPassword');
        res.json(teachers);
    } catch (error) {
        console.error("Get teachers by department error:", error);
        res.status(500).json({ message: error.message });
    }
};