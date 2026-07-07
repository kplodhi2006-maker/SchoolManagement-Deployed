import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Database
import connectDB from "./config/db.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";

// Middleware
import { optionalAuth } from "./middleware/authMiddleware.js";

// Models
import Admin from "./models/Admin.js";

/* ================= MIDDLEWARES ================= */

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

/* ================= VIEW ENGINE ================= */

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ================= HOME ================= */

app.get("/", optionalAuth, (req, res) => {
  res.render("home/home", {
    user: req.user || null,
  });
});

/* ================= LOGIN ================= */

app.get("/login", (req, res) => {
  res.render("auth/login");
});

/* ================= TEACHER DASHBOARD ================= */

app.get("/teacher/dashboard", optionalAuth, (req, res) => {
  res.render("teacher/dashboard", {
    user: req.user || {
      name: "Teacher",
      role: "Teacher",
    },
    teacher: req.user || {
      teacherId: "T001",
      subject: "Computer Science",
    },
  });
});

/* ================= ADMIN DASHBOARD ================= */

app.get("/admin/admin", optionalAuth, (req, res) => {
  res.render("admin/admin", {
    title: "Admin Dashboard",
    currentPage: "dashboard",
    pageTitle: "Admin Dashboard",
    pageSubtitle: "Welcome to TVM School Management System",
    user: req.user || {
      name: "Super Admin",
      role: "Administrator",
    },
    body: "",
  });
});

/* ================= ROUTES ================= */

app.use("/api/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/student", studentRoutes);
app.use("/api/teacher", teacherRoutes);

/* ================= DEFAULT ADMIN ================= */

const createInitialAdmin = async () => {
  const adminExists = await Admin.findOne({ uniqueId: "kp123" });

  if (!adminExists) {
    const hashedPassword = await bcrypt.hash("rid123", 10);

    await Admin.create({
      name: "Super Admin",
      email: "kplodhi2006@gmail.com",
      uniqueId: "kp123",
      password: hashedPassword,
      role: "admin",
    });

    console.log("✅ Default Admin Created");
  }
};

/* ================= START SERVER ================= */

const PORT = process.env.PORT || 3001;

(async () => {
  try {
    await connectDB();
    await createInitialAdmin();

    app.listen(PORT, () => {
      console.log(`🚀 Server Running on PORT ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Server startup failed:", error);
    process.exit(1);
  }
})();