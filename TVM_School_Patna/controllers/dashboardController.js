import Student from "../models/Student.js";
import Teacher from "../models/Teacher.js";
import Fee from "../models/Fee.js";
import Attendance from "../models/Attendance.js";

export const getDashboardStats = async (req, res) => {
    try {
        const totalStudents = await Student.countDocuments();
        const totalTeachers = await Teacher.countDocuments();
        const totalClasses = ['LKG', 'UKG', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];
        const totalSubjects = ['Math', 'Science', 'English', 'Hindi', 'Social Studies', 'Computer'];
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayAttendance = await Attendance.countDocuments({ date: { $gte: today }, type: 'student', status: 'present' });
        
        const currentMonth = new Date().getMonth() + 1;
        const currentYear = new Date().getFullYear();
        const monthlyFees = await Fee.aggregate([
            { $match: { month: currentMonth, year: currentYear } },
            { $group: { _id: null, total: { $sum: "$amount" } } }
        ]);
        
        res.json({
            totalStudents, totalTeachers, totalClasses: totalClasses.length, totalSubjects: totalSubjects.length,
            todayAttendance, monthlyFees: monthlyFees[0]?.total || 0
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getRecentActivities = async (req, res) => {
    try {
        const recentStudents = await Student.find().sort({ createdAt: -1 }).limit(5);
        const recentFees = await Fee.find().populate('studentId', 'name').sort({ paymentDate: -1 }).limit(5);
        res.json({ recentStudents, recentFees });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};