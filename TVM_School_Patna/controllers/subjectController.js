import Subject from "../models/Subject.js";
import Teacher from "../models/Teacher.js";

// Add Subject
export const addSubject = async (req, res) => {
    try {
        const { name, code, type, maxTheoryMarks, maxPracticalMarks, classes, teachers } = req.body;
        
        const existing = await Subject.findOne({ $or: [{ name }, { code }] });
        if(existing) return res.status(400).json({ message: "Subject name or code already exists" });
        
        const subject = new Subject({ name, code, type, maxTheoryMarks, maxPracticalMarks, classes, teachers });
        await subject.save();
        
        res.status(201).json({ success: true, message: "Subject added successfully", subject });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Subjects
export const getAllSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find().populate('teachers', 'name subject');
        res.json(subjects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Subject by ID
export const getSubjectById = async (req, res) => {
    try {
        const subject = await Subject.findById(req.params.id).populate('teachers', 'name');
        if(!subject) return res.status(404).json({ message: "Subject not found" });
        res.json(subject);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Subject
export const updateSubject = async (req, res) => {
    try {
        const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(!subject) return res.status(404).json({ message: "Subject not found" });
        res.json({ success: true, message: "Subject updated successfully", subject });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Subject
export const deleteSubject = async (req, res) => {
    try {
        await Subject.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Subject deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Assign Teacher to Subject
export const assignTeacher = async (req, res) => {
    try {
        const { subjectId, teacherId } = req.body;
        const subject = await Subject.findById(subjectId);
        if(!subject) return res.status(404).json({ message: "Subject not found" });
        
        if(!subject.teachers.includes(teacherId)){
            subject.teachers.push(teacherId);
            await subject.save();
        }
        
        res.json({ success: true, message: "Teacher assigned successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Remove Teacher from Subject
export const removeTeacher = async (req, res) => {
    try {
        const { subjectId, teacherId } = req.body;
        await Subject.findByIdAndUpdate(subjectId, { $pull: { teachers: teacherId } });
        res.json({ success: true, message: "Teacher removed successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};