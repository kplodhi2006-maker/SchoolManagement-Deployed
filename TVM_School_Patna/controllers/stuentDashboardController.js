
const Student = require('../models/Student');

exports.getStudentDashboard = async (req, res) => {
    try {
        const student = await Student.findOne({ uniqueId: req.user.uniqueId }).select('-password');
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        
        res.json({
            success: true,
            data: {
                profile: student
            }
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};