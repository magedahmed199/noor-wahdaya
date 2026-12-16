
const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// إعدادات السيرفر
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname, "..")));

// اختبار حالة السيرفر
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Islamic Website Server is running",
        service: "Quran Recitation System"
    });
});

// تشغيل السيرفر
app.listen(PORT, () => {
    console.log("--------------------------------");
    console.log("Islamic Website Server Started");
    console.log(`http://localhost:${PORT}`);
    console.log("--------------------------------");
});
