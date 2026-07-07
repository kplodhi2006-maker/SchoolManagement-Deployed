import Timetable from "../models/Timetable.js";
import Teacher from "../models/Teacher.js";

// Add/Update Timetable
export const addTimetable = async (req, res) => {
    try {
        const { class: className, section, day, periods, academicYear } = req.body;
        
        const existing = await Timetable.findOne({ class: className, section, day, academicYear });
        if(existing){
            existing.periods = periods;
            await existing.save();
            res.json({ success: true, message: "Timetable updated successfully", timetable: existing });
        } else {
            const timetable = new Timetable({ class: className, section, day, periods, academicYear });
            await timetable.save();
            res.status(201).json({ success: true, message: "Timetable created successfully", timetable });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Timetable by Class/Section
export const getTimetable = async (req, res) => {
    try {
        const { class: className, section, academicYear } = req.query;
        const timetables = await Timetable.find({ class: className, section, academicYear })
            .populate('periods.teacherId', 'name subject');
        
        // Organize by day
        const organized = {
            Monday: null, Tuesday: null, Wednesday: null, Thursday: null, Friday: null, Saturday: null
        };
        timetables.forEach(tt => {
            organized[tt.day] = tt;
        });
        
        res.json(organized);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Timetables
export const getAllTimetables = async (req, res) => {
    try {
        const timetables = await Timetable.find().populate('periods.teacherId', 'name');
        res.json(timetables);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Timetable
export const deleteTimetable = async (req, res) => {
    try {
        await Timetable.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Timetable deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};