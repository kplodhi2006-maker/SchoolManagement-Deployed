

// Dashboard Statistics
export const getDashboardStats = async (req, res) => {
  try {
    const Student = (await import("../models/Student.js")).default;
    const Teacher = (await import("../models/Teacher.js")).default;
    const Class = (await import("../models/Class.js")).default;
    const Subject = (await import("../models/Subject.js")).default;
    const Notice = (await import("../models/Notice.js")).default;
    
    const totalStudents = await Student.countDocuments();
    const totalTeachers = await Teacher.countDocuments();
    const totalClasses = await Class.countDocuments();
    const totalSubjects = await Subject.countDocuments();
    
    const recentStudents = await Student.find().select("-password").sort("-createdAt").limit(5);
    const recentNotices = await Notice.find().populate("createdBy", "name").sort("-createdAt").limit(5);
    
    res.json({
      success: true,
      data: {
        stats: { totalStudents, totalTeachers, totalClasses, totalSubjects },
        recentStudents,
        recentNotices
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all classes
export const getAllClasses = async (req, res) => {
  try {
    const Class = (await import("../models/Class.js")).default;
    const classes = await Class.find().populate("classTeacher", "name");
    res.json({ success: true, data: classes });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all subjects
export const getAllSubjects = async (req, res) => {
  try {
    const Subject = (await import("../models/Subject.js")).default;
    const subjects = await Subject.find();
    res.json({ success: true, data: subjects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all notices
export const getAllNotices = async (req, res) => {
  try {
    const Notice = (await import("../models/Notice.js")).default;
    const notices = await Notice.find().populate("createdBy", "name").sort("-createdAt");
    res.json({ success: true, data: notices });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// School Statistics
export const getSchoolStatistics = async (req, res) => {
  try {
    const Student = (await import("../models/Student.js")).default;
    const Attendance = (await import("../models/Attendance.js")).default;
    
    const maleStudents = await Student.countDocuments({ gender: "Male" });
    const femaleStudents = await Student.countDocuments({ gender: "Female" });
    
    const monthlyAttendance = await Attendance.aggregate([
      {
        $group: {
          _id: { year: { $year: "$date" }, month: { $month: "$date" } },
          present: { $sum: { $cond: [{ $eq: ["$status", "present"] }, 1, 0] } }
        }
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
      { $limit: 6 }
    ]);
    
    res.json({
      success: true,
      data: {
        genderStats: { male: maleStudents, female: femaleStudents },
        monthlyAttendance
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};