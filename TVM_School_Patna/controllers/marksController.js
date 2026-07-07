const Mark = require('../models/Mark');
const Student = require('../models/Student');

exports.getMarks = async (req, res) => {
    try {
        const { studentId, examType, class: className, section } = req.query;
        let query = {};
        
        if (studentId) query.studentId = studentId;
        if (examType) query.examType = examType;
        if (className) query.class = className;
        if (section) query.section = section;
        
        const marks = await Mark.find(query).sort({ createdAt: -1 });
        res.json({ success: true, marks });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.addMarks = async (req, res) => {
    try {
        const mark = new Mark(req.body);
        await mark.save();
        res.status(201).json({ success: true, mark, message: 'Marks added successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.updateMarks = async (req, res) => {
    try {
        const mark = await Mark.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!mark) {
            return res.status(404).json({ success: false, message: 'Marks record not found' });
        }
        res.json({ success: true, mark, message: 'Marks updated successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.deleteMarks = async (req, res) => {
    try {
        const mark = await Mark.findByIdAndDelete(req.params.id);
        if (!mark) {
            return res.status(404).json({ success: false, message: 'Marks record not found' });
        }
        res.json({ success: true, message: 'Marks deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getStudentMarks = async (req, res) => {
    try {
        const studentId = req.params.studentId;
        const marks = await Mark.find({ studentId }).sort({ examType: 1, subject: 1 });
        
        // Group by exam type
        const grouped = marks.reduce((acc, mark) => {
            if (!acc[mark.examType]) acc[mark.examType] = [];
            acc[mark.examType].push(mark);
            return acc;
        }, {});
        
        res.json({ success: true, marks: grouped });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};