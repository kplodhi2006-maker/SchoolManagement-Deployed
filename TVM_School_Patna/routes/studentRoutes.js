// studentRoutes
// import express from "express";
// import { protect } from "../middleware/authMiddleware.js";
// const router = express.Router();
// router.use(protect);
// router.get("/profile", async (req, res) => {
//   res.json({ success: true, data: req.user });
// });
// export default router;


import express from "express";
import Student from "../models/Student.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Student Dashboard
router.get("/dashboard", protect, async (req, res) => {
    try {
        const student = await Student.findById(req.user._id).select("-password");

        if (!student) {
            return res.redirect("/login");
        }

        res.render("student/dashboard", {
            student
        });

    } catch (error) {
        console.error(error);
        res.redirect("/login");
    }
});

// Student Profile
router.get("/profile", protect, async (req, res) => {
    try {
        const student = await Student.findById(req.user._id).select("-password");

        res.render("student/profile", {
            student
        });

    } catch (error) {
        console.error(error);
        res.redirect("/student/dashboard");
    }
});

export default router;