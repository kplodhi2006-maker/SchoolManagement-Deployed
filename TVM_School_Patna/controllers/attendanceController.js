// import Attendance from "../models/Attendance.js";
// import Student from "../models/Student.js";
// import Teacher from "../models/Teacher.js";

// // Get all attendance records with filters
// export const getAttendance = async (req, res) => {
//     try {
//         const { date, type, class: className, section, department } = req.query;
        
//         let query = {};
//         if (date) {
//             // Normalize date to start of day
//             const startDate = new Date(date);
//             startDate.setHours(0, 0, 0, 0);
//             const endDate = new Date(date);
//             endDate.setHours(23, 59, 59, 999);
//             query.date = { $gte: startDate, $lte: endDate };
//         }
//         if (type) query.attendanceType = type;
//         if (className) query.class = className;
//         if (section) query.section = section;
//         if (department) query.department = department;
        
//         const attendance = await Attendance.find(query).sort({ date: -1 });
//         res.json({ success: true, attendance });
        
//     } catch (error) {
//         console.error("Get attendance error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get attendance by specific date, type, class, section
// export const getAttendanceByDate = async (req, res) => {
//     try {
//         const { date, type, class: className, section } = req.params;
        
//         // Normalize date
//         const startDate = new Date(date);
//         startDate.setHours(0, 0, 0, 0);
//         const endDate = new Date(date);
//         endDate.setHours(23, 59, 59, 999);
        
//         const query = {
//             date: { $gte: startDate, $lte: endDate },
//             attendanceType: type
//         };
        
//         if (className && className !== 'all') query.class = className;
//         if (section && section !== 'all') query.section = section;
        
//         let attendance = await Attendance.findOne(query);
        
//         if (!attendance) {
//             return res.json({
//                 success: true,
//                 exists: false,
//                 date: date,
//                 attendanceType: type,
//                 records: []
//             });
//         }
        
//         res.json({
//             success: true,
//             exists: true,
//             attendance: attendance
//         });
        
//     } catch (error) {
//         console.error("Get attendance by date error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Mark student attendance - FIXED
// export const markStudentAttendance = async (req, res) => {
//     try {
//         const { date, class: className, section, records } = req.body;
        
//         // Validate required fields
//         if (!date || !className || !section || !records || !Array.isArray(records)) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Missing required fields: date, class, section, records"
//             });
//         }
        
//         // Normalize date to start of day
//         const attendanceDate = new Date(date);
//         if (isNaN(attendanceDate.getTime())) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid date format"
//             });
//         }
//         attendanceDate.setHours(0, 0, 0, 0);
        
//         // Use date range query to handle timezone issues
//         const nextDay = new Date(attendanceDate);
//         nextDay.setDate(nextDay.getDate() + 1);
        
//         // Find existing attendance record
//         let attendance = await Attendance.findOne({
//             date: { $gte: attendanceDate, $lt: nextDay },
//             attendanceType: 'Student',
//             class: className,
//             section: section
//         });
        
//         if (!attendance) {
//             attendance = new Attendance({
//                 date: attendanceDate,
//                 attendanceType: 'Student',
//                 class: className,
//                 section: section,
//                 records: [],
//                 markedBy: req.user?._id || null
//             });
//         }
        
//         // Update or add records
//         for (const record of records) {
//             if (!record.userId || !record.status) {
//                 console.warn("Skipping invalid record:", record);
//                 continue;
//             }
            
//             const existingIndex = attendance.records.findIndex(
//                 r => r.userId && r.userId.toString() === record.userId.toString()
//             );
            
//             const recordData = {
//                 userId: record.userId,
//                 userType: 'Student',
//                 name: record.name || 'Unknown',
//                 uniqueId: record.uniqueId || '',
//                 class: className,
//                 section: section,
//                 rollNumber: record.rollNumber || '',
//                 status: record.status,
//                 remarks: record.remarks || '',
//                 checkInTime: record.status === 'Present' || record.status === 'Late' ? new Date() : undefined
//             };
            
//             if (existingIndex >= 0) {
//                 attendance.records[existingIndex] = recordData;
//             } else {
//                 attendance.records.push(recordData);
//             }
//         }
        
//         attendance.updatedAt = new Date();
//         await attendance.save();
        
//         console.log("Attendance saved successfully:", attendance._id);
        
//         res.json({
//             success: true,
//             message: "Student attendance marked successfully",
//             attendance: attendance
//         });
        
//     } catch (error) {
//         console.error("Mark student attendance error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Mark teacher attendance - FIXED
// export const markTeacherAttendance = async (req, res) => {
//     try {
//         const { date, department, records } = req.body;
        
//         // Validate required fields
//         if (!date || !records || !Array.isArray(records)) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Missing required fields: date, records"
//             });
//         }
        
//         // Normalize date
//         const attendanceDate = new Date(date);
//         if (isNaN(attendanceDate.getTime())) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Invalid date format"
//             });
//         }
//         attendanceDate.setHours(0, 0, 0, 0);
        
//         const nextDay = new Date(attendanceDate);
//         nextDay.setDate(nextDay.getDate() + 1);
        
//         // Find existing attendance record
//         let attendance = await Attendance.findOne({
//             date: { $gte: attendanceDate, $lt: nextDay },
//             attendanceType: 'Teacher',
//             department: department || ''
//         });
        
//         if (!attendance) {
//             attendance = new Attendance({
//                 date: attendanceDate,
//                 attendanceType: 'Teacher',
//                 department: department || '',
//                 records: [],
//                 markedBy: req.user?._id || null
//             });
//         }
        
//         // Update or add records
//         for (const record of records) {
//             if (!record.userId || !record.status) {
//                 console.warn("Skipping invalid record:", record);
//                 continue;
//             }
            
//             const existingIndex = attendance.records.findIndex(
//                 r => r.userId && r.userId.toString() === record.userId.toString()
//             );
            
//             const recordData = {
//                 userId: record.userId,
//                 userType: 'Teacher',
//                 name: record.name || 'Unknown',
//                 uniqueId: record.uniqueId || '',
//                 department: department || '',
//                 employeeId: record.employeeId || '',
//                 status: record.status,
//                 remarks: record.remarks || '',
//                 checkInTime: record.status === 'Present' || record.status === 'Late' ? new Date() : undefined
//             };
            
//             if (existingIndex >= 0) {
//                 attendance.records[existingIndex] = recordData;
//             } else {
//                 attendance.records.push(recordData);
//             }
//         }
        
//         attendance.updatedAt = new Date();
//         await attendance.save();
        
//         console.log("Teacher attendance saved successfully:", attendance._id);
        
//         res.json({
//             success: true,
//             message: "Teacher attendance marked successfully",
//             attendance: attendance
//         });
        
//     } catch (error) {
//         console.error("Mark teacher attendance error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get students for attendance marking
// export const getStudentsForAttendance = async (req, res) => {
//     try {
//         const { class: className, section } = req.query;
        
//         let query = {};
//         if (className) query.class = className;
//         if (section) query.section = section;
        
//         const students = await Student.find(query, '-password').sort({ name: 1 });
        
//         res.json({
//             success: true,
//             students: students.map(s => ({
//                 _id: s._id,
//                 name: s.name,
//                 uniqueId: s.uniqueId,
//                 rollNumber: s.rollNumber,
//                 class: s.class,
//                 section: s.section
//             }))
//         });
        
//     } catch (error) {
//         console.error("Get students for attendance error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get teachers for attendance marking
// export const getTeachersForAttendance = async (req, res) => {
//     try {
//         const { department } = req.query;
        
//         let query = {};
//         if (department) query.department = department;
        
//         const teachers = await Teacher.find(query, '-password -plainPassword').sort({ name: 1 });
        
//         res.json({
//             success: true,
//             teachers: teachers.map(t => ({
//                 _id: t._id,
//                 name: t.name,
//                 uniqueId: t.uniqueId,
//                 employeeId: t.employeeId,
//                 department: t.department
//             }))
//         });
        
//     } catch (error) {
//         console.error("Get teachers for attendance error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get attendance summary by date range
// export const getAttendanceSummary = async (req, res) => {
//     try {
//         const { type, startDate, endDate, class: className, section, department } = req.query;
        
//         // Validate dates
//         if (!startDate || !endDate) {
//             return res.status(400).json({
//                 success: false,
//                 message: "Start date and end date are required"
//             });
//         }
        
//         const start = new Date(startDate);
//         start.setHours(0, 0, 0, 0);
//         const end = new Date(endDate);
//         end.setHours(23, 59, 59, 999);
        
//         let query = {
//             attendanceType: type,
//             date: {
//                 $gte: start,
//                 $lte: end
//             }
//         };
        
//         if (className) query.class = className;
//         if (section) query.section = section;
//         if (department) query.department = department;
        
//         const attendances = await Attendance.find(query);
        
//         let totalPresent = 0;
//         let totalAbsent = 0;
//         let totalLate = 0;
//         let totalHalfDay = 0;
//         let totalDays = attendances.length;
        
//         attendances.forEach(att => {
//             if (att.records && Array.isArray(att.records)) {
//                 att.records.forEach(record => {
//                     if (record.status === 'Present') totalPresent++;
//                     else if (record.status === 'Absent') totalAbsent++;
//                     else if (record.status === 'Late') totalLate++;
//                     else if (record.status === 'Half Day') totalHalfDay++;
//                 });
//             }
//         });
        
//         const totalRecords = totalPresent + totalAbsent + totalLate + totalHalfDay;
//         const weightedPresent = totalPresent + (totalLate * 0.5) + (totalHalfDay * 0.5);
//         const attendancePercentage = totalRecords > 0 ? (weightedPresent / totalRecords * 100).toFixed(2) : 0;
        
//         res.json({
//             success: true,
//             summary: {
//                 totalDays,
//                 totalPresent,
//                 totalAbsent,
//                 totalLate,
//                 totalHalfDay,
//                 totalRecords,
//                 attendancePercentage
//             },
//             attendances
//         });
        
//     } catch (error) {
//         console.error("Get attendance summary error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get student individual attendance report
// export const getStudentAttendanceReport = async (req, res) => {
//     try {
//         const { studentId, startDate, endDate } = req.query;
        
//         if (!studentId || !startDate || !endDate) {
//             return res.status(400).json({
//                 success: false,
//                 message: "studentId, startDate, and endDate are required"
//             });
//         }
        
//         const start = new Date(startDate);
//         start.setHours(0, 0, 0, 0);
//         const end = new Date(endDate);
//         end.setHours(23, 59, 59, 999);
        
//         const query = {
//             attendanceType: 'Student',
//             date: {
//                 $gte: start,
//                 $lte: end
//             },
//             'records.userId': studentId
//         };
        
//         const attendances = await Attendance.find(query).sort({ date: 1 });
        
//         const report = attendances.map(att => {
//             const record = att.records.find(r => r.userId && r.userId.toString() === studentId);
//             return {
//                 date: att.date,
//                 status: record?.status || 'Not Marked',
//                 checkInTime: record?.checkInTime,
//                 remarks: record?.remarks
//             };
//         });
        
//         // Calculate statistics
//         const totalDays = report.length;
//         const present = report.filter(r => r.status === 'Present').length;
//         const absent = report.filter(r => r.status === 'Absent').length;
//         const late = report.filter(r => r.status === 'Late').length;
//         const halfDay = report.filter(r => r.status === 'Half Day').length;
//         const attendancePercentage = totalDays > 0 ? ((present + (late * 0.5) + (halfDay * 0.5)) / totalDays * 100).toFixed(2) : 0;
        
//         res.json({
//             success: true,
//             report,
//             statistics: {
//                 totalDays,
//                 present,
//                 absent,
//                 late,
//                 halfDay,
//                 attendancePercentage
//             }
//         });
        
//     } catch (error) {
//         console.error("Get student attendance report error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get teacher individual attendance report
// export const getTeacherAttendanceReport = async (req, res) => {
//     try {
//         const { teacherId, startDate, endDate } = req.query;
        
//         if (!teacherId || !startDate || !endDate) {
//             return res.status(400).json({
//                 success: false,
//                 message: "teacherId, startDate, and endDate are required"
//             });
//         }
        
//         const start = new Date(startDate);
//         start.setHours(0, 0, 0, 0);
//         const end = new Date(endDate);
//         end.setHours(23, 59, 59, 999);
        
//         const query = {
//             attendanceType: 'Teacher',
//             date: {
//                 $gte: start,
//                 $lte: end
//             },
//             'records.userId': teacherId
//         };
        
//         const attendances = await Attendance.find(query).sort({ date: 1 });
        
//         const report = attendances.map(att => {
//             const record = att.records.find(r => r.userId && r.userId.toString() === teacherId);
//             return {
//                 date: att.date,
//                 status: record?.status || 'Not Marked',
//                 checkInTime: record?.checkInTime,
//                 remarks: record?.remarks
//             };
//         });
        
//         // Calculate statistics
//         const totalDays = report.length;
//         const present = report.filter(r => r.status === 'Present').length;
//         const absent = report.filter(r => r.status === 'Absent').length;
//         const late = report.filter(r => r.status === 'Late').length;
//         const halfDay = report.filter(r => r.status === 'Half Day').length;
//         const attendancePercentage = totalDays > 0 ? ((present + (late * 0.5) + (halfDay * 0.5)) / totalDays * 100).toFixed(2) : 0;
        
//         res.json({
//             success: true,
//             report,
//             statistics: {
//                 totalDays,
//                 present,
//                 absent,
//                 late,
//                 halfDay,
//                 attendancePercentage
//             }
//         });
        
//     } catch (error) {
//         console.error("Get teacher attendance report error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Delete attendance record
// export const deleteAttendance = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const attendance = await Attendance.findByIdAndDelete(id);
        
//         if (!attendance) {
//             return res.status(404).json({ success: false, message: "Attendance record not found" });
//         }
        
//         res.json({ success: true, message: "Attendance record deleted successfully" });
        
//     } catch (error) {
//         console.error("Delete attendance error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };

// // Get monthly attendance report
// export const getMonthlyAttendanceReport = async (req, res) => {
//     try {
//         const { year, month, type, class: className, section } = req.query;
        
//         if (!year || !month) {
//             return res.status(400).json({
//                 success: false,
//                 message: "year and month are required"
//             });
//         }
        
//         const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
//         startDate.setHours(0, 0, 0, 0);
//         const endDate = new Date(parseInt(year), parseInt(month), 0);
//         endDate.setHours(23, 59, 59, 999);
        
//         let query = {
//             attendanceType: type,
//             date: {
//                 $gte: startDate,
//                 $lte: endDate
//             }
//         };
        
//         if (className) query.class = className;
//         if (section) query.section = section;
        
//         const attendances = await Attendance.find(query).sort({ date: 1 });
        
//         // Group by date
//         const dailyReport = {};
//         attendances.forEach(att => {
//             const dateStr = att.date.toISOString().split('T')[0];
//             if (!dailyReport[dateStr]) {
//                 dailyReport[dateStr] = {
//                     date: dateStr,
//                     present: 0,
//                     absent: 0,
//                     late: 0,
//                     halfDay: 0,
//                     total: 0
//                 };
//             }
            
//             if (att.records && Array.isArray(att.records)) {
//                 att.records.forEach(record => {
//                     dailyReport[dateStr].total++;
//                     if (record.status === 'Present') dailyReport[dateStr].present++;
//                     else if (record.status === 'Absent') dailyReport[dateStr].absent++;
//                     else if (record.status === 'Late') dailyReport[dateStr].late++;
//                     else if (record.status === 'Half Day') dailyReport[dateStr].halfDay++;
//                 });
//             }
//         });
        
//         const dailyData = Object.values(dailyReport);
//         const totalDays = dailyData.length;
//         let totalPresent = 0, totalAbsent = 0, totalLate = 0, totalHalfDay = 0, totalRecords = 0;
        
//         dailyData.forEach(day => {
//             totalPresent += day.present;
//             totalAbsent += day.absent;
//             totalLate += day.late;
//             totalHalfDay += day.halfDay;
//             totalRecords += day.total;
//         });
        
//         const weightedPresent = totalPresent + (totalLate * 0.5) + (totalHalfDay * 0.5);
//         const averageAttendance = totalRecords > 0 ? (weightedPresent / totalRecords * 100).toFixed(2) : 0;
        
//         res.json({
//             success: true,
//             dailyReport: dailyData,
//             summary: {
//                 totalDays,
//                 totalRecords,
//                 totalPresent,
//                 totalAbsent,
//                 totalLate,
//                 totalHalfDay,
//                 averageAttendance
//             }
//         });
        
//     } catch (error) {
//         console.error("Get monthly attendance error:", error);
//         res.status(500).json({ success: false, message: error.message });
//     }
// };









import Attendance from "../models/Attendance.js";
import Student from "../models/Student.js";
import Teacher from "../models/Teacher.js";
import mongoose from "mongoose";
import ExcelJS from 'exceljs';
import PDFDocument from 'pdfkit';

// Get all attendance records with filters
export const getAttendance = async (req, res) => {
    try {
        const { date, type, class: className, section, department, page = 1, limit = 50 } = req.query;
        
        let query = {};
        if (date) {
            const startDate = new Date(date);
            startDate.setHours(0, 0, 0, 0);
            const endDate = new Date(date);
            endDate.setHours(23, 59, 59, 999);
            query.date = { $gte: startDate, $lte: endDate };
        }
        if (type) query.attendanceType = type;
        if (className) query.class = className;
        if (section) query.section = section;
        if (department) query.department = department;
        
        const skip = (parseInt(page) - 1) * parseInt(limit);
        const total = await Attendance.countDocuments(query);
        
        const attendance = await Attendance.find(query)
            .sort({ date: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .populate('markedBy', 'name email');
        
        res.json({
            success: true,
            attendance,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                totalPages: Math.ceil(total / parseInt(limit))
            }
        });
        
    } catch (error) {
        console.error("Get attendance error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get attendance by specific date, type, class, section
export const getAttendanceByDate = async (req, res) => {
    try {
        const { date, type, class: className, section } = req.params;
        
        const startDate = new Date(date);
        startDate.setHours(0, 0, 0, 0);
        const endDate = new Date(date);
        endDate.setHours(23, 59, 59, 999);
        
        const query = {
            date: { $gte: startDate, $lte: endDate },
            attendanceType: type
        };
        
        if (className && className !== 'all') query.class = className;
        if (section && section !== 'all') query.section = section;
        
        let attendance = await Attendance.findOne(query);
        
        if (!attendance) {
            return res.json({
                success: true,
                exists: false,
                date: date,
                attendanceType: type,
                records: []
            });
        }
        
        res.json({
            success: true,
            exists: true,
            attendance: attendance
        });
        
    } catch (error) {
        console.error("Get attendance by date error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Mark student attendance
export const markStudentAttendance = async (req, res) => {
    try {
        const { date, class: className, section, records } = req.body;
        
        if (!date || !className || !section || !records || !Array.isArray(records)) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields: date, class, section, records"
            });
        }
        
        const attendanceDate = new Date(date);
        attendanceDate.setHours(0, 0, 0, 0);
        
        const nextDay = new Date(attendanceDate);
        nextDay.setDate(nextDay.getDate() + 1);
        
        let attendance = await Attendance.findOne({
            date: { $gte: attendanceDate, $lt: nextDay },
            attendanceType: 'Student',
            class: className,
            section: section
        });
        
        if (!attendance) {
            attendance = new Attendance({
                date: attendanceDate,
                attendanceType: 'Student',
                class: className,
                section: section,
                records: [],
                markedBy: req.user?._id || null
            });
        }
        
        let recordsAdded = 0;
        let recordsUpdated = 0;
        
        for (const record of records) {
            if (!record.userId || !record.status) continue;
            
            const existingIndex = attendance.records.findIndex(
                r => r.userId && r.userId.toString() === record.userId.toString()
            );
            
            const recordData = {
                userId: record.userId,
                userType: 'Student',
                name: record.name || 'Unknown',
                uniqueId: record.uniqueId || '',
                class: className,
                section: section,
                rollNumber: record.rollNumber || '',
                status: record.status,
                remarks: record.remarks || '',
                checkInTime: (record.status === 'Present' || record.status === 'Late') ? new Date() : undefined
            };
            
            if (existingIndex >= 0) {
                attendance.records[existingIndex] = recordData;
                recordsUpdated++;
            } else {
                attendance.records.push(recordData);
                recordsAdded++;
            }
        }
        
        attendance.updatedAt = new Date();
        await attendance.save();
        
        res.json({
            success: true,
            message: "Student attendance marked successfully",
            attendance: attendance,
            debug: { recordsAdded, recordsUpdated, totalRecords: attendance.records.length }
        });
        
    } catch (error) {
        console.error("Mark student attendance error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Mark teacher attendance
export const markTeacherAttendance = async (req, res) => {
    try {
        const { date, department, records } = req.body;
        
        if (!date || !records || !Array.isArray(records)) {
            return res.status(400).json({
                success: false,
                message: "Missing required fields: date, records"
            });
        }
        
        const attendanceDate = new Date(date);
        attendanceDate.setHours(0, 0, 0, 0);
        
        const nextDay = new Date(attendanceDate);
        nextDay.setDate(nextDay.getDate() + 1);
        
        let attendance = await Attendance.findOne({
            date: { $gte: attendanceDate, $lt: nextDay },
            attendanceType: 'Teacher',
            department: department || ''
        });
        
        if (!attendance) {
            attendance = new Attendance({
                date: attendanceDate,
                attendanceType: 'Teacher',
                department: department || '',
                records: [],
                markedBy: req.user?._id || null
            });
        }
        
        for (const record of records) {
            if (!record.userId || !record.status) continue;
            
            const existingIndex = attendance.records.findIndex(
                r => r.userId && r.userId.toString() === record.userId.toString()
            );
            
            const recordData = {
                userId: record.userId,
                userType: 'Teacher',
                name: record.name || 'Unknown',
                uniqueId: record.uniqueId || '',
                department: department || '',
                employeeId: record.employeeId || '',
                status: record.status,
                remarks: record.remarks || '',
                checkInTime: (record.status === 'Present' || record.status === 'Late') ? new Date() : undefined
            };
            
            if (existingIndex >= 0) {
                attendance.records[existingIndex] = recordData;
            } else {
                attendance.records.push(recordData);
            }
        }
        
        attendance.updatedAt = new Date();
        await attendance.save();
        
        res.json({
            success: true,
            message: "Teacher attendance marked successfully",
            attendance: attendance
        });
        
    } catch (error) {
        console.error("Mark teacher attendance error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get students for attendance marking
export const getStudentsForAttendance = async (req, res) => {
    try {
        const { class: className, section } = req.query;
        
        let query = {};
        if (className) query.class = className;
        if (section) query.section = section;
        
        const students = await Student.find(query, '-password').sort({ name: 1 });
        
        res.json({
            success: true,
            students: students.map(s => ({
                _id: s._id,
                name: s.name,
                uniqueId: s.uniqueId,
                rollNumber: s.rollNumber,
                class: s.class,
                section: s.section
            }))
        });
        
    } catch (error) {
        console.error("Get students for attendance error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get teachers for attendance marking
export const getTeachersForAttendance = async (req, res) => {
    try {
        const { department } = req.query;
        
        let query = {};
        if (department) query.department = department;
        
        const teachers = await Teacher.find(query, '-password -plainPassword').sort({ name: 1 });
        
        res.json({
            success: true,
            teachers: teachers.map(t => ({
                _id: t._id,
                name: t.name,
                uniqueId: t.uniqueId,
                employeeId: t.employeeId,
                department: t.department
            }))
        });
        
    } catch (error) {
        console.error("Get teachers for attendance error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get attendance summary by date range
export const getAttendanceSummary = async (req, res) => {
    try {
        const { type, startDate, endDate, class: className, section, department } = req.query;
        
        if (!startDate || !endDate) {
            return res.status(400).json({
                success: false,
                message: "Start date and end date are required"
            });
        }
        
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        
        let query = {
            attendanceType: type,
            date: { $gte: start, $lte: end }
        };
        
        if (className) query.class = className;
        if (section) query.section = section;
        if (department) query.department = department;
        
        const attendances = await Attendance.find(query);
        
        let totalPresent = 0, totalAbsent = 0, totalLate = 0, totalHalfDay = 0;
        let totalRecords = 0;
        
        attendances.forEach(att => {
            if (att.records) {
                att.records.forEach(record => {
                    totalRecords++;
                    if (record.status === 'Present') totalPresent++;
                    else if (record.status === 'Absent') totalAbsent++;
                    else if (record.status === 'Late') totalLate++;
                    else if (record.status === 'Half Day') totalHalfDay++;
                });
            }
        });
        
        const weightedPresent = totalPresent + (totalLate * 0.5) + (totalHalfDay * 0.5);
        const attendancePercentage = totalRecords > 0 ? (weightedPresent / totalRecords * 100).toFixed(2) : 0;
        
        res.json({
            success: true,
            summary: {
                totalDays: attendances.length,
                totalRecords,
                totalPresent,
                totalAbsent,
                totalLate,
                totalHalfDay,
                attendancePercentage
            },
            attendances
        });
        
    } catch (error) {
        console.error("Get attendance summary error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get student individual attendance report
export const getStudentAttendanceReport = async (req, res) => {
    try {
        const { studentId, startDate, endDate } = req.query;
        
        if (!studentId || !startDate || !endDate) {
            return res.status(400).json({
                success: false,
                message: "studentId, startDate, and endDate are required"
            });
        }
        
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        
        const query = {
            attendanceType: 'Student',
            date: { $gte: start, $lte: end },
            'records.userId': studentId
        };
        
        const attendances = await Attendance.find(query).sort({ date: 1 });
        
        const report = attendances.map(att => {
            const record = att.records.find(r => r.userId && r.userId.toString() === studentId);
            return {
                date: att.date,
                status: record?.status || 'Not Marked',
                checkInTime: record?.checkInTime,
                remarks: record?.remarks
            };
        });
        
        const totalDays = report.length;
        const present = report.filter(r => r.status === 'Present').length;
        const absent = report.filter(r => r.status === 'Absent').length;
        const late = report.filter(r => r.status === 'Late').length;
        const halfDay = report.filter(r => r.status === 'Half Day').length;
        const attendancePercentage = totalDays > 0 ? ((present + (late * 0.5) + (halfDay * 0.5)) / totalDays * 100).toFixed(2) : 0;
        
        res.json({
            success: true,
            report,
            statistics: {
                totalDays,
                present,
                absent,
                late,
                halfDay,
                attendancePercentage
            }
        });
        
    } catch (error) {
        console.error("Get student attendance report error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get teacher individual attendance report
export const getTeacherAttendanceReport = async (req, res) => {
    try {
        const { teacherId, startDate, endDate } = req.query;
        
        if (!teacherId || !startDate || !endDate) {
            return res.status(400).json({
                success: false,
                message: "teacherId, startDate, and endDate are required"
            });
        }
        
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        
        const query = {
            attendanceType: 'Teacher',
            date: { $gte: start, $lte: end },
            'records.userId': teacherId
        };
        
        const attendances = await Attendance.find(query).sort({ date: 1 });
        
        const report = attendances.map(att => {
            const record = att.records.find(r => r.userId && r.userId.toString() === teacherId);
            return {
                date: att.date,
                status: record?.status || 'Not Marked',
                checkInTime: record?.checkInTime,
                remarks: record?.remarks
            };
        });
        
        const totalDays = report.length;
        const present = report.filter(r => r.status === 'Present').length;
        const absent = report.filter(r => r.status === 'Absent').length;
        const late = report.filter(r => r.status === 'Late').length;
        const halfDay = report.filter(r => r.status === 'Half Day').length;
        const attendancePercentage = totalDays > 0 ? ((present + (late * 0.5) + (halfDay * 0.5)) / totalDays * 100).toFixed(2) : 0;
        
        res.json({
            success: true,
            report,
            statistics: {
                totalDays,
                present,
                absent,
                late,
                halfDay,
                attendancePercentage
            }
        });
        
    } catch (error) {
        console.error("Get teacher attendance report error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete attendance record
export const deleteAttendance = async (req, res) => {
    try {
        const { id } = req.params;
        const attendance = await Attendance.findByIdAndDelete(id);
        
        if (!attendance) {
            return res.status(404).json({ success: false, message: "Attendance record not found" });
        }
        
        res.json({ success: true, message: "Attendance record deleted successfully" });
        
    } catch (error) {
        console.error("Delete attendance error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get monthly attendance report
export const getMonthlyAttendanceReport = async (req, res) => {
    try {
        const { year, month, type, class: className, section } = req.query;
        
        if (!year || !month) {
            return res.status(400).json({
                success: false,
                message: "year and month are required"
            });
        }
        
        const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
        startDate.setHours(0, 0, 0, 0);
        const endDate = new Date(parseInt(year), parseInt(month), 0);
        endDate.setHours(23, 59, 59, 999);
        
        let query = {
            attendanceType: type,
            date: { $gte: startDate, $lte: endDate }
        };
        
        if (className) query.class = className;
        if (section) query.section = section;
        
        const attendances = await Attendance.find(query).sort({ date: 1 });
        
        // Group by date
        const dailyReport = {};
        attendances.forEach(att => {
            const dateStr = att.date.toISOString().split('T')[0];
            if (!dailyReport[dateStr]) {
                dailyReport[dateStr] = {
                    date: dateStr,
                    present: 0,
                    absent: 0,
                    late: 0,
                    halfDay: 0,
                    total: 0
                };
            }
            
            if (att.records) {
                att.records.forEach(record => {
                    dailyReport[dateStr].total++;
                    if (record.status === 'Present') dailyReport[dateStr].present++;
                    else if (record.status === 'Absent') dailyReport[dateStr].absent++;
                    else if (record.status === 'Late') dailyReport[dateStr].late++;
                    else if (record.status === 'Half Day') dailyReport[dateStr].halfDay++;
                });
            }
        });
        
        const dailyData = Object.values(dailyReport);
        const totalDays = dailyData.length;
        let totalPresent = 0, totalAbsent = 0, totalLate = 0, totalHalfDay = 0, totalRecords = 0;
        
        dailyData.forEach(day => {
            totalPresent += day.present;
            totalAbsent += day.absent;
            totalLate += day.late;
            totalHalfDay += day.halfDay;
            totalRecords += day.total;
        });
        
        const weightedPresent = totalPresent + (totalLate * 0.5) + (totalHalfDay * 0.5);
        const averageAttendance = totalRecords > 0 ? (weightedPresent / totalRecords * 100).toFixed(2) : 0;
        
        res.json({
            success: true,
            dailyReport: dailyData,
            summary: {
                totalDays,
                totalRecords,
                totalPresent,
                totalAbsent,
                totalLate,
                totalHalfDay,
                averageAttendance
            }
        });
        
    } catch (error) {
        console.error("Get monthly attendance error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get class-wise attendance report
export const getClassWiseReport = async (req, res) => {
    try {
        const { startDate, endDate } = req.query;
        
        if (!startDate || !endDate) {
            return res.status(400).json({
                success: false,
                message: "startDate and endDate are required"
            });
        }
        
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        
        const query = {
            attendanceType: 'Student',
            date: { $gte: start, $lte: end }
        };
        
        const attendances = await Attendance.find(query);
        
        // Group by class and section
        const classWise = {};
        attendances.forEach(att => {
            const key = `${att.class}-${att.section}`;
            if (!classWise[key]) {
                classWise[key] = {
                    class: att.class,
                    section: att.section,
                    totalDays: 0,
                    totalStudents: 0,
                    present: 0,
                    absent: 0,
                    late: 0,
                    halfDay: 0,
                    records: []
                };
            }
            classWise[key].totalDays++;
            if (att.records) {
                att.records.forEach(record => {
                    classWise[key].totalStudents++;
                    if (record.status === 'Present') classWise[key].present++;
                    else if (record.status === 'Absent') classWise[key].absent++;
                    else if (record.status === 'Late') classWise[key].late++;
                    else if (record.status === 'Half Day') classWise[key].halfDay++;
                });
            }
        });
        
        // Calculate percentages
        Object.keys(classWise).forEach(key => {
            const data = classWise[key];
            const total = data.totalStudents;
            const weightedPresent = data.present + (data.late * 0.5) + (data.halfDay * 0.5);
            data.attendancePercentage = total > 0 ? (weightedPresent / total * 100).toFixed(2) : 0;
        });
        
        res.json({
            success: true,
            classWise: Object.values(classWise)
        });
        
    } catch (error) {
        console.error("Get class-wise report error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get calendar view data
export const getCalendarView = async (req, res) => {
    try {
        const { year, month, type, class: className, section } = req.query;
        
        if (!year || !month) {
            return res.status(400).json({
                success: false,
                message: "year and month are required"
            });
        }
        
        const startDate = new Date(parseInt(year), parseInt(month) - 1, 1);
        startDate.setHours(0, 0, 0, 0);
        const endDate = new Date(parseInt(year), parseInt(month), 0);
        endDate.setHours(23, 59, 59, 999);
        
        let query = {
            attendanceType: type,
            date: { $gte: startDate, $lte: endDate }
        };
        
        if (className) query.class = className;
        if (section) query.section = section;
        
        const attendances = await Attendance.find(query);
        
        const calendarData = {};
        attendances.forEach(att => {
            const dateStr = att.date.toISOString().split('T')[0];
            if (!calendarData[dateStr]) {
                calendarData[dateStr] = {
                    date: dateStr,
                    present: 0,
                    absent: 0,
                    late: 0,
                    halfDay: 0,
                    total: 0,
                    percentage: 0
                };
            }
            
            if (att.records) {
                att.records.forEach(record => {
                    calendarData[dateStr].total++;
                    if (record.status === 'Present') calendarData[dateStr].present++;
                    else if (record.status === 'Absent') calendarData[dateStr].absent++;
                    else if (record.status === 'Late') calendarData[dateStr].late++;
                    else if (record.status === 'Half Day') calendarData[dateStr].halfDay++;
                });
            }
            
            const data = calendarData[dateStr];
            const weightedPresent = data.present + (data.late * 0.5) + (data.halfDay * 0.5);
            data.percentage = data.total > 0 ? (weightedPresent / data.total * 100) : 0;
        });
        
        res.json({
            success: true,
            calendarData: Object.values(calendarData)
        });
        
    } catch (error) {
        console.error("Get calendar view error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Export to Excel
export const exportToExcel = async (req, res) => {
    try {
        const { startDate, endDate, type, class: className, section } = req.query;
        
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        
        let query = {
            attendanceType: type,
            date: { $gte: start, $lte: end }
        };
        
        if (className) query.class = className;
        if (section) query.section = section;
        
        const attendances = await Attendance.find(query).sort({ date: 1 });
        
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Attendance Report');
        
        // Add headers
        worksheet.columns = [
            { header: 'Date', key: 'date', width: 15 },
            { header: 'Student/Teacher', key: 'name', width: 25 },
            { header: 'ID', key: 'id', width: 15 },
            { header: 'Class', key: 'class', width: 10 },
            { header: 'Section', key: 'section', width: 10 },
            { header: 'Status', key: 'status', width: 15 },
            { header: 'Check In', key: 'checkIn', width: 20 },
            { header: 'Remarks', key: 'remarks', width: 25 }
        ];
        
        // Add data
        attendances.forEach(att => {
            if (att.records) {
                att.records.forEach(record => {
                    worksheet.addRow({
                        date: att.date.toISOString().split('T')[0],
                        name: record.name,
                        id: record.uniqueId || record.employeeId || '',
                        class: record.class || '',
                        section: record.section || '',
                        status: record.status,
                        checkIn: record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : '',
                        remarks: record.remarks || ''
                    });
                });
            }
        });
        
        // Style header row
        worksheet.getRow(1).font = { bold: true };
        worksheet.getRow(1).fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: 'FF4F81BD' }
        };
        worksheet.getRow(1).font = { color: { argb: 'FFFFFFFF' } };
        
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', `attachment; filename=attendance-report-${new Date().toISOString().split('T')[0]}.xlsx`);
        
        await workbook.xlsx.write(res);
        res.end();
        
    } catch (error) {
        console.error("Export to Excel error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Export to PDF
export const exportToPDF = async (req, res) => {
    try {
        const { startDate, endDate, type, class: className, section } = req.query;
        
        const start = new Date(startDate);
        start.setHours(0, 0, 0, 0);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        
        let query = {
            attendanceType: type,
            date: { $gte: start, $lte: end }
        };
        
        if (className) query.class = className;
        if (section) query.section = section;
        
        const attendances = await Attendance.find(query).sort({ date: 1 });
        
        const doc = new PDFDocument();
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename=attendance-report-${new Date().toISOString().split('T')[0]}.pdf`);
        
        doc.pipe(res);
        
        // Add title
        doc.fontSize(18).text('Attendance Report', { align: 'center' });
        doc.moveDown();
        doc.fontSize(12).text(`Date Range: ${startDate} to ${endDate}`, { align: 'center' });
        doc.moveDown();
        
        // Summary
        let totalPresent = 0, totalAbsent = 0, totalLate = 0, totalHalfDay = 0;
        let totalRecords = 0;
        
        attendances.forEach(att => {
            if (att.records) {
                att.records.forEach(record => {
                    totalRecords++;
                    if (record.status === 'Present') totalPresent++;
                    else if (record.status === 'Absent') totalAbsent++;
                    else if (record.status === 'Late') totalLate++;
                    else if (record.status === 'Half Day') totalHalfDay++;
                });
            }
        });
        
        doc.fontSize(14).text('Summary', { underline: true });
        doc.moveDown();
        doc.fontSize(10).text(`Total Days: ${attendances.length}`);
        doc.text(`Total Records: ${totalRecords}`);
        doc.text(`Present: ${totalPresent}`);
        doc.text(`Absent: ${totalAbsent}`);
        doc.text(`Late: ${totalLate}`);
        doc.text(`Half Day: ${totalHalfDay}`);
        const weightedPresent = totalPresent + (totalLate * 0.5) + (totalHalfDay * 0.5);
        const percentage = totalRecords > 0 ? (weightedPresent / totalRecords * 100).toFixed(2) : 0;
        doc.text(`Attendance Percentage: ${percentage}%`);
        doc.moveDown();
        
        // Add table
        const tableTop = 350;
        let y = tableTop;
        
        // Headers
        doc.fontSize(10).text('Date', 50, y, { width: 80 });
        doc.text('Name', 130, y, { width: 150 });
        doc.text('ID', 280, y, { width: 80 });
        doc.text('Status', 360, y, { width: 80 });
        doc.text('Check In', 440, y, { width: 100 });
        y += 20;
        
        attendances.forEach(att => {
            if (att.records) {
                att.records.forEach(record => {
                    if (y > 700) {
                        doc.addPage();
                        y = 50;
                    }
                    doc.text(att.date.toISOString().split('T')[0], 50, y, { width: 80 });
                    doc.text(record.name || '', 130, y, { width: 150 });
                    doc.text(record.uniqueId || record.employeeId || '', 280, y, { width: 80 });
                    doc.text(record.status || '', 360, y, { width: 80 });
                    doc.text(record.checkInTime ? new Date(record.checkInTime).toLocaleTimeString() : '', 440, y, { width: 100 });
                    y += 20;
                });
            }
        });
        
        doc.end();
        
    } catch (error) {
        console.error("Export to PDF error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};