import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js'; 

// 🌟 เรียกใช้งานตั้งค่าตัวแปรจากไฟล์ .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Config ตัวกรองข้อมูล (Middlewares)
app.use(cors({
    origin: 'http://localhost:3000', // หน้าบ้าน Next.js ของเรา
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());

app.get('/health', (req, res) => {
    return res.status(200).json({ status: 'OK', message: 'SIAM-CHEMIETECH API Is Ready' });
});

app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
    console.log(`🚀 Server Express กำลังรันอย่างปลอดภัยที่พอร์ต ${PORT}`);
});