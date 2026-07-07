const Teacher = require('../models/Teacher');
const Student = require('../models/Student');

exports.getTeacherDashboard = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ uniqueId: req.user.uniqueId });
        if (!teacher) {
            return res.status(404).json({ message: 'Teacher not found' });
        }
        
        const students = await Student.find({ class: teacher.classTeacher }).select('-password');
        
        res.json({
            success: true,
            data: {
                profile: teacher,
                students
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};