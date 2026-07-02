import { Router } from 'express';
import { login, logout, getMe } from '../controllers/auth.controller.js';

const router = Router();

// POST: /api/auth/login
router.post('/login', login);

// POST: /api/auth/logout
router.post('/logout', logout);

// GET: /api/auth/me (เช็กสิทธิ์จาก Cookie เพื่อดึงข้อมูลช่างที่ล็อกอินอยู่มาใช้ในฟอร์ม)
router.get('/me', getMe);

export default router;