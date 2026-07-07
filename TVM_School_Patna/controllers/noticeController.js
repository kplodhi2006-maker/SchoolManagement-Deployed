import Notice from "../models/Notice.js";

export const addNotice = async (req, res) => {
    try {
        const { title, content, audience, targetClass, targetSection, validUntil } = req.body;
        const notice = new Notice({ title, content, audience, targetClass, targetSection, validUntil, createdBy: req.user?.name || 'Admin' });
        await notice.save();
        res.status(201).json({ success: true, message: "Notice published", notice });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllNotices = async (req, res) => {
    try {
        const { role, class: userClass, section } = req.query;
        let query = { $or: [{ audience: 'all' }] };
        if (role === 'student') {
            query.$or.push({ audience: 'students' }, { audience: 'class', targetClass: userClass, targetSection: section });
        } else if (role === 'teacher') {
            query.$or.push({ audience: 'teachers' });
        }
        const notices = await Notice.find(query).sort({ createdAt: -1 }).limit(50);
        res.json(notices);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteNotice = async (req, res) => {
    try {
        await Notice.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Notice deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};