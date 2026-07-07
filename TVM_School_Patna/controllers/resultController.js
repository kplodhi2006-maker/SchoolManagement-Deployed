import Result from "../models/Result.js";
import Student from "../models/Student.js";

// Add/Upload Result
export const addResult = async (req, res) => {
    try {
        const { studentId, examType, examMonth, examYear, subjects, remarks } = req.body;
        
        const student = await Student.findById(studentId);
        if (!student) return res.status(404).json({ message: "Student not found" });
        
        let totalMarks = 0, totalMaxMarks = 0;
        subjects.forEach(sub => {
            sub.obtainedMarks = (sub.theoryMarks || 0) + (sub.practicalMarks || 0);
            sub.maxMarks = sub.maxMarks || 100;
            sub.percentage = (sub.obtainedMarks / sub.maxMarks) * 100;
            
            if (sub.percentage >= 90) sub.grade = 'A+';
            else if (sub.percentage >= 80) sub.grade = 'A';
            else if (sub.percentage >= 70) sub.grade = 'B+';
            else if (sub.percentage >= 60) sub.grade = 'B';
            else if (sub.percentage >= 50) sub.grade = 'C+';
            else if (sub.percentage >= 40) sub.grade = 'C';
            else if (sub.percentage >= 33) sub.grade = 'D';
            else sub.grade = 'F';
            
            sub.status = sub.obtainedMarks >= (sub.maxMarks * 0.33) ? 'Pass' : 'Fail';
            totalMarks += sub.obtainedMarks;
            totalMaxMarks += sub.maxMarks;
        });
        
        const percentage = (totalMarks / totalMaxMarks) * 100;
        const result = percentage >= 33 ? 'Pass' : 'Fail';
        
        const newResult = new Result({
            studentId, studentName: student.name, rollNumber: student.rollNumber,
            class: student.class, section: student.section, examType, examMonth, examYear,
            subjects, totalMarks, totalMaxMarks, percentage: percentage.toFixed(2), result,
            remarks, publishedBy: req.user?.name || 'Admin'
        });
        
        await newResult.save();
        res.status(201).json({ success: true, message: "Result published successfully", result: newResult });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Results by Class/Section/Exam
export const getResultsByClass = async (req, res) => {
    try {
        const { class: className, section, examType, examYear } = req.query;
        let query = {};
        if (className) query.class = className;
        if (section) query.section = section;
        if (examType) query.examType = examType;
        if (examYear) query.examYear = parseInt(examYear);
        
        const results = await Result.find(query).populate('studentId', 'name rollNumber').sort({ percentage: -1 });
        
        // Assign ranks
        results.forEach((result, index) => { result.rank = index + 1; });
        
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Student Result (for Student/Parent Dashboard)
export const getStudentResult = async (req, res) => {
    try {
        const { studentId } = req.params;
        const results = await Result.find({ studentId }).sort({ examYear: -1, examMonth: -1 });
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Single Result by ID
export const getResultById = async (req, res) => {
    try {
        const result = await Result.findById(req.params.id).populate('studentId', 'name rollNumber class section');
        if (!result) return res.status(404).json({ message: "Result not found" });
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Result
export const updateResult = async (req, res) => {
    try {
        const result = await Result.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!result) return res.status(404).json({ message: "Result not found" });
        res.json({ success: true, message: "Result updated successfully", result });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Result
export const deleteResult = async (req, res) => {
    try {
        await Result.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Result deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Generate Result Card (PDF style data)
export const generateResultCard = async (req, res) => {
    try {
        const { class: className, section, examType, examYear } = req.query;
        const results = await Result.find({ class: className, section, examType, examYear })
            .populate('studentId', 'name rollNumber')
            .sort({ percentage: -1 });
        
        // Assign ranks
        results.forEach((result, index) => { result.rank = index + 1; });
        
        const summary = {
            className, section, examType, examYear,
            totalStudents: results.length,
            passCount: results.filter(r => r.result === 'Pass').length,
            failCount: results.filter(r => r.result === 'Fail').length,
            passPercentage: (results.filter(r => r.result === 'Pass').length / results.length * 100).toFixed(2),
            topRank: results[0] || null,
            results
        };
        
        res.json(summary);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};