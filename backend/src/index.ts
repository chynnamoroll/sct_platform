import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes';

// โหลดค่าจากไฟล์ .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// 1. ตั้งค่า CORS เพื่อแชร์ข้อมูลกับ Next.js (พอร์ต 3000) และยอมรับ Cookie
app.use(cors({
    origin: 'http://localhost:3000',
    credentials: true
}));

// 2. ขยายให้รองรับการอ่าน JSON Body และ Cookie หน้าบ้าน
app.use(express.json());
app.use(cookieParser());

// 3. เส้นทางหลักของระบบ API
app.use('/api/auth', authRoutes);

// ตรวจสอบความพร้อมของ Server
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// เปิดรัน Server
app.listen(PORT, () => {
    console.log(`🚀 SCT-Platform Backend running on http://localhost:${PORT}`);
});