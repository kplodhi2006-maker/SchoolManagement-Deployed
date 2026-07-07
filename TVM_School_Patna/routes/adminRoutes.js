

import express from "express";
const router = express.Router();

// Controllers
// import {
//   addStudent,
//   getAllStudents,
//   getStudentById,
//   updateStudent,
//   deleteStudent,
//   searchStudents
// } from "../controllers/studentController.js";
import {
  addStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
  searchStudents,
  bulkPromote,
  batchTransfer,
  regenerateRollNumbers,
  studentAction,
  getStatistics,
  getPromotionHistory,
  getStudentHistory,
  getStudentsByClass
} from "../controllers/studentController.js";


//add thse routes to your routes file
import { 
    addTeacher, 
    getAllTeachers, 
    getTeacherById, 
    updateTeacher, 
    deleteTeacher, 
    searchTeachers,
    getTeachersByDepartment 
} from "../controllers/teacherController.js"

import { 
    getAttendance,
    getAttendanceByDate,
    markStudentAttendance,
    markTeacherAttendance,
    getStudentsForAttendance,
    getTeachersForAttendance,
    getAttendanceSummary,
    getStudentAttendanceReport,
    getTeacherAttendanceReport,
    deleteAttendance,
    getMonthlyAttendanceReport
} from "../controllers/attendanceController.js";


import { 
    initializeFeeRecord,
    addPayment,
    getFeeByStudentId,
    getAllFees,
    getFeeSummary,
    updateFeeStructure,
    getPaymentHistory,
    getPendingFeesReport
} from "../controllers/feeController.js";

import {
  addNotice,
  getAllNotices,
  deleteNotice
} from "../controllers/noticeController.js";

import {
  getDashboardStats,
  getRecentActivities
} from "../controllers/dashboardController.js";

import { isAuthenticated, isAdmin } from "../middleware/authMiddleware.js";

// Middleware
// router.use(isAuthenticated, isAdmin);

// ================= PAGE ROUTES =================
router.get("/students", (req, res) => {
  res.render("admin/student", {
    title: "Students",
    currentPage: "students",
    pageTitle: "Student Management",
    pageSubtitle: "Manage all students",
    user: req.user || {
      name: "Admin",
      role: "Administrator"
    }
  });
});

router.get("/results", (req, res) => {
  res.render("admin/result", {
    title: "Results",
    currentPage: "results",
    pageTitle: "Result Management",
    pageSubtitle: "Manage results",
    user: req.user || {
      name: "Admin",
      role: "Administrator"
    }
  });
});

router.get("/dashboard", (req, res) => {
  res.render("admin/Dashboard", {
    title: "Dashboard",
    currentPage: "dashboard",
    pageTitle: "Dashboard",
    pageSubtitle: "Welcome to TVM School Management System",
    user: req.user
  });
});


router.get("/teachers", (req, res) => {
  res.render("admin/teacher", {
    title: "Teachers",
    currentPage: "teachers",
    pageTitle: "Teacher Management",
    pageSubtitle: "Manage all teachers",
    user: req.user || {
      name: "Admin",
      role: "Administrator"
    }
  });
});

router.get("/subjects", (req, res) => {
  res.render("admin/subject", {
    title: "Subjects",
    currentPage: "subjects",
    pageTitle: "Subject Management",
    pageSubtitle: "Manage all subjects",
    user: req.user
  });
});

router.get("/attendance", (req, res) => {
  res.render("admin/attendence", {
    title: "Attendance",
    currentPage: "attendance",
    pageTitle: "Attendance Management",
    pageSubtitle: "Manage attendance",
    user: req.user
  });
});

router.get("/marks", (req, res) => {
  res.render("admin/marks", {
    title: "Marks",
    currentPage: "marks",
    pageTitle: "Marks Management",
    pageSubtitle: "Manage student marks",
    user: req.user
  });
});

router.get("/result", (req, res) => {
  res.render("admin/result", {
    title: "Results",
    currentPage: "result",
    pageTitle: "Result Management",
    pageSubtitle: "Manage results",
    user: req.user
  });
});

router.get("/fees", (req, res) => {
  res.render("admin/fees", {
    title: "Fees",
    currentPage: "fees",
    pageTitle: "Fee Management",
    pageSubtitle: "Manage fees",
    user: req.user
  });
});

router.get("/timetable", (req, res) => {
  res.render("admin/timetable", {
    title: "Timetable",
    currentPage: "timetable",
    pageTitle: "Timetable Management",
    pageSubtitle: "Manage timetable",
    user: req.user
  });
});

router.get("/notices", (req, res) => {
  res.render("admin/notices", {
    title: "Notices",
    currentPage: "notices",
    pageTitle: "Notice Board",
    pageSubtitle: "School notices",
    user: req.user
  });
});

// ================= API ROUTES =================

// Students
router.post("/api/students/add", addStudent);
router.get("/api/students", getAllStudents);
router.get("/api/students/search", searchStudents);
router.get("/api/students/:id", getStudentById);
router.put("/api/students/:id", updateStudent);
router.delete("/api/students/:id", deleteStudent);


// Student Advanced Routes
//yah 
router.post("/api/students/bulk-promote", bulkPromote);
router.post("/api/students/batch-transfer", batchTransfer);
router.post("/api/students/action/:id", studentAction);
router.post("/api/students/regenerate-roll", regenerateRollNumbers);
router.get("/api/students/history/:id", getStudentHistory);
router.get("/api/students/promotion-history", getPromotionHistory);
router.get("/api/students/statistics", getStatistics);
router.get("/api/students/class/:class/:section", getStudentsByClass);


router.post("/api/teachers/add", addTeacher);
router.get("/api/teachers", getAllTeachers);
router.get("/api/teachers/search", searchTeachers);
router.get("/api/teachers/department/:department", getTeachersByDepartment);
router.get("/api/teachers/:id", getTeacherById);
router.put("/api/teachers/:id", updateTeacher);
router.delete("/api/teachers/:id", deleteTeacher)




// ============ ATTENDANCE MANAGEMENT ROUTES ============

// Get all attendance records
router.get("/api/attendance", getAttendance);
// Get attendance by date, type, class, section
router.get("/api/attendance/date/:date/:type/:class/:section", getAttendanceByDate);
// Mark student attendance
router.post("/api/attendance/student/mark", markStudentAttendance);
// Mark teacher attendance
router.post("/api/attendance/teacher/mark", markTeacherAttendance);
// Get students list for attendance
router.get("/api/attendance/students", getStudentsForAttendance);
// Get teachers list for attendance
router.get("/api/attendance/teachers", getTeachersForAttendance);
// Get attendance summary
router.get("/api/attendance/summary", getAttendanceSummary);
// Get student individual report
router.get("/api/attendance/student/report", getStudentAttendanceReport);
// Get teacher individual report
router.get("/api/attendance/teacher/report", getTeacherAttendanceReport);
// Get monthly attendance report
router.get("/api/attendance/monthly/report", getMonthlyAttendanceReport);
// Delete attendance record
router.delete("/api/attendance/:id", deleteAttendance);
// Render attendance management page
router.get("/attendance", (req, res) => {
    res.render("admin/attendance");
});


// Fees

router.post("/api/fees/init", initializeFeeRecord);
router.post("/api/fees/payment/:id", addPayment);
router.get("/api/fees/student/:id", getFeeByStudentId);
router.get("/api/fees", getAllFees);
router.get("/api/fees/summary/:class/:section", getFeeSummary);
router.put("/api/fees/update/:id", updateFeeStructure);
router.get("/api/fees/history/:id", getPaymentHistory);
router.get("/api/fees/pending/report", getPendingFeesReport);

// Notices
router.post("/api/notices/add", addNotice);
router.get("/api/notices", getAllNotices);
router.delete("/api/notices/:id", deleteNotice);

// Dashboard
router.get("/api/dashboard/stats", getDashboardStats);
router.get("/api/dashboard/recent", getRecentActivities);


router.get("/students", (req, res) => {
  res.render("admin/student", {
    title: "Students",
    currentPage: "students",
    pageTitle: "Student Management",
    pageSubtitle: "Manage all students",
    user: req.user || {
      name: "Admin",
      role: "Administrator"
    }
  });
});
export default router;

