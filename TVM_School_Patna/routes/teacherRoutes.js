


// routes/teacherRoutes.js
import express from "express";
import jwt from "jsonwebtoken";
import Teacher from "../models/Teacher.js";
import Student from "../models/Student.js";

const router = express.Router();

const verifyTeacher = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your_secret_key");
    if (decoded.role !== "teacher") {
      return res.status(403).json({ message: "Teacher access required" });
    }

    const teacher = await Teacher.findById(decoded.id);
    if (!teacher) {
      return res.status(401).json({ message: "Teacher not found" });
    }

    req.teacher = teacher;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Not authorized" });
  }
};

router.get("/teacher/dashboard", verifyTeacher, async (req, res) => {
  try {
    const students = await Student.find({ 
      class: req.teacher.classTeacher 
    }).select("-password");
    
    res.json({
      success: true,
      data: {
        profile: {
          name: req.teacher.name,
          uniqueId: req.teacher.uniqueId,
          email: req.teacher.email,
          mobile: req.teacher.mobile,
          classTeacher: req.teacher.classTeacher
        },
        students
      }
    });
    // Add these routes after the existing student routes

// Student details page
router.get('/student/:id', teacherController.getStudentDetails);

// Update student
router.post('/student/:id/update', teacherController.updateStudent);

// Delete student
router.post('/student/:id/delete', teacherController.deleteStudent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// ================= ATTENDANCE PAGE =================
router.get("/attendance", async (req, res) => {
  try {
    const date =
      req.query.date || new Date().toISOString().split("T")[0];

    const students = await Student.find({}).select("-password");

    res.render("teacher/attendance", {
      title: "Attendance",
      currentPage: "attendance",
      pageTitle: "Attendance Management",
      pageSubtitle: "Manage student attendance",

      user: req.user || {
        name: "Teacher",
        role: "Teacher"
      },

      date,
      students,
      records: [],

      messages: {
        success: "",
        error: ""
      }
    });
  } catch (error) {
    console.error("Attendance Error:", error);
    res.status(500).send("Server Error");
  }
});
// ================= SUBJECTS PAGE =================
router.get("/subjects", async (req, res) => {
  try {
    res.render("teacher/subjects", {
      title: "Subjects",
      currentPage: "subjects",

      user: req.user || {
        name: "Teacher",
        role: "Teacher"
      },

      subjects: [],

      messages: {
        success: "",
        error: ""
      }
    });

  } catch (error) {
    console.error("Subjects Error:", error);
    res.status(500).send("Server Error");
  }
});
// ================= MARKS PAGE =================
router.get("/marks", async (req, res) => {
  try {
    const students = await Student.find({}).select("-password");

    res.render("teacher/marks", {
      title: "Marks",
      currentPage: "marks",
      pageTitle: "Marks Management",
      pageSubtitle: "Manage student marks",

      user: req.user || {
        name: "Teacher",
        role: "Teacher"
      },

      students,
      subjects: [],
      marks: [],
      messages: {
        success: "",
        error: ""
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});


// ================= MARKS REPORT PAGE =================
// ================= MARKS REPORT PAGE =================
router.get("/marks/report", async (req, res) => {
  try {
    res.render("teacher/marks-report", {
      title: "Marks Report",
      currentPage: "marks-report",
      pageTitle: "Marks Report",
      pageSubtitle: "View all student marks",

      user: req.user || {
        name: "Teacher",
        role: "Teacher"
      },

      // EJS ke liye required
      marks: []
    });

  } catch (error) {
    console.error("Marks Report Error:", error);
    res.status(500).send("Server Error");
  }
});


// ================= SUBJECTS PAGE =================
router.get("/subjects", async (req, res) => {
  try {
    res.render("teacher/subjects", {
      title: "Subjects",
      currentPage: "subjects",
      pageTitle: "Subjects",
      pageSubtitle: "Manage subjects",

      user: req.user || {
        name: "Teacher",
        role: "Teacher"
      },

      subjects: [],
      messages: {
        success: "",
        error: ""
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});


// ================= PROFILE PAGE =================
// ================= PROFILE PAGE =================
router.get("/profile", async (req, res) => {
  try {
    const teacher = req.user || {
      teacherId: "T001",
      subject: "Computer Science",
      department: "",
      qualification: "",
      phone: ""
    };

    res.render("teacher/profile", {
      title: "Profile",
      currentPage: "profile",
      pageTitle: "Teacher Profile",
      pageSubtitle: "View and update your profile",

      user: {
        name: teacher.name || "Teacher",
        email: teacher.email || "",
        role: teacher.role || "Teacher",
        createdAt: teacher.createdAt || new Date()
      },

      teacher,

      messages: {
        success: "",
        error: ""
      }
    });

  } catch (error) {
    console.error("Profile Error:", error);
    res.status(500).send("Server Error");
  }
});


// ================= STUDENT DETAILS PAGE =================
router.get("/student/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    res.render("teacher/student", {
      title: "Student Details",
      currentPage: "students",
      pageTitle: "Student Details",
      pageSubtitle: "View student information",

      user: req.user || {
        name: "Teacher",
        role: "Teacher"
      },

      student,
      messages: {
        success: "",
        error: ""
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

// ================= STUDENTS PAGE =================
router.get("/students", async (req, res) => {
  try {
    const students = await Student.find({}).select("-password");

    res.render("teacher/student", {
      title: "Students",
      currentPage: "students",

      user: req.user || {
        name: "Teacher",
        role: "Teacher"
      },

      students,

      messages: {
        success: "",
        error: ""
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});
// ================= TEACHER PAGE =================
router.get("/teacher", async (req, res) => {
  try {
    res.render("teacher/teacher", {
      title: "Teacher",
      currentPage: "teacher",
      pageTitle: "Teacher Information",
      pageSubtitle: "Teacher details",

      user: req.user || {
        name: "Teacher",
        role: "Teacher"
      },

      teacher: req.user || {},
      messages: {
        success: "",
        error: ""
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});
// ✅ IMPORTANT
export default router;