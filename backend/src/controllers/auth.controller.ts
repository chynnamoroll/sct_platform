import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

import usersData from '../../../database/user.json';
import userInfosData from '../../../database/user_info.json';

// กำหนดคีย์ลับสำหรับ JWT (ความจริงควรเก็บใน .env แต่อันนี้ใส่เผื่อกรณีดึงค่าไม่เจอ)
const JWT_SECRET = process.env.JWT_SECRET || 'sct_secret_key_2026';

// ฟังก์ชันจำลองการอ่านไฟล์ JSON นอกโฟลเดอร์ Backend (Join Relation)
const getFullUserData = (username: string) => {
    try {
        // 🔗 ค้นหาข้อมูลจาก Object ที่อิมพอร์ตเข้ามาได้เลยทันที ไม่ต้องใช้ fs.readFileSync
        const userAuth = usersData.find((u: any) => u.username === username);
        if (!userAuth) return null;

        const userInfo = userInfosData.find((info: any) => info.userId === userAuth.userId);
        console.log('userAuth', userAuth)
        console.log('userInfo', userInfo)
        return { userAuth, userInfo };
    } catch (error) {
        console.error('Data processing error:', error);
        return null;
    }
};
// ==========================================
// 🔓 FUNCTION: LOGIN
// ==========================================
// ==========================================
// 🔓 FUNCTION: LOGIN (เวอร์ชันแก้ไขบั๊ก Payload)
// ==========================================
export const login = async (req: Request, res: Response): Promise<any> => {
    const { username, password } = req.body;

    // 1. ตรวจสอบข้อมูลขั้นต้น
    if (!username || !password) {
        return res.status(400).json({ message: 'กรุณากรอก username และ password' });
    }

    // 2. ดึงข้อมูลผู้ใช้พร้อมสิทธิ์และแผนกที่โยงกันไว้
    const fullData = getFullUserData(username);
    if (!fullData) {
        return res.status(401).json({ message: 'ไม่พบชื่อผู้ใช้งานในระบบ' });
    }

    const { userAuth, userInfo } = fullData;

    // หากค้นหาในไฟล์คู่ขนานแล้วไม่เจอโปรไฟล์ส่วนตัว
    if (!userInfo) {
        return res.status(404).json({ message: 'พบชื่อผู้ใช้ แต่ไม่พบข้อมูลโปรไฟล์ส่วนตัว' });
    }

    // ตรวจสอบว่าบัญชีถูกระงับอยู่หรือไม่
    if (!userAuth.isActive) {
        return res.status(403).json({ message: 'บัญชีผู้ใช้งานนี้ถูกระงับการเข้าใช้งาน' });
    }

    // 3. ตรวจสอบรหัสผ่าน
    const isPasswordMatch = await bcrypt.compare(password, userAuth.password_hash);

    if (!isPasswordMatch) {
        return res.status(401).json({ message: 'รหัสผ่านไม่ถูกต้อง' });
    }

    // 4. สร้าง JWT Token โดยเปลี่ยนมาดึงค่าจาก userInfo ที่ถูกคนแล้ว 🌟
    const tokenPayload = {
        userId: userAuth.userId,
        username: userAuth.username,
        roleId: userInfo.roleId,
        deptId: userInfo.deptId
    };

    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '1d' });

    // 5. ฝัง Token ลงใน HTTP-Only Cookie ปลอดภัยจากแฮกเกอร์
    res.cookie('sct_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000 // อายุ Cookie 1 วัน
    });

    // 6. ส่งข้อมูล Profile ไปให้หน้าบ้านใช้งาน
    return res.status(200).json({
        success: true,
        message: 'เข้าสู่ระบบสำเร็จ',
        user: {
            userId: userAuth.userId,
            role: userAuth.role,
            profile: userInfo
        }
    });
};

// ==========================================
// 🔒 FUNCTION: LOGOUT
// ==========================================
export const logout = (req: Request, res: Response) => {
    // ล้างค่าคุกกี้ทิ้งทันที
    res.clearCookie('sct_token');
    return res.status(200).json({ success: true, message: 'ออกจากระบบสำเร็จ' });
};

// ==========================================
// 🛡️ FUNCTION: GET ME (เช็กโปรไฟล์ผู้ใช้ปัจจุบัน)
// ==========================================
export const getMe = (req: Request, res: Response): any => {
    const token = req.cookies.sct_token;

    if (!token) {
        return res.status(401).json({ isAuthenticated: false, message: 'ไม่ได้เข้าสู่ระบบ' });
    }

    try {
        // ถอดรหัสลับโทเค็น
        const decoded = jwt.verify(token, JWT_SECRET) as any;

        // ดึงโปรไฟล์เพื่ออัปเดตหน้าบ้าน
        const fullData = getFullUserData(decoded.username);
        if (!fullData) return res.status(404).json({ message: 'ไม่พบผู้ใช้' });

        return res.status(200).json({
            isAuthenticated: true,
            user: {
                userId: decoded.userId,
                role: fullData.userAuth.role,
                profile: fullData.userInfo
            }
        });
    } catch (error) {
        return res.status(401).json({ isAuthenticated: false, message: 'โทเค็นหมดอายุหรือไม่มีสิทธิ์' });
    }
};