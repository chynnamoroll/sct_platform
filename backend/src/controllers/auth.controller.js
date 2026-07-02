import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

import usersData from '../../../database/user.json' with { type: 'json' }; // 🌟 เปลี่ยนมาใช้ with แทน
import userInfosData from '../../../database/user_info.json' with { type: 'json' };

const JWT_SECRET = process.env.JWT_SECRET || 'sct_secret_key_2026';

export const getFullUserData = (username) => {
    try {
        const userAuth = usersData.find((u) => u.username === username);
        if (!userAuth) return null;

        const userInfo = userInfosData.find((info) => info.userId === userAuth.userId);
        return { userAuth, userInfo };
    } catch (error) {
        console.error('Data processing error:', error);
        return null;
    }
};

export const login = async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'กรุณากรอก username และ password' });
    }

    const fullData = getFullUserData(username);
    if (!fullData) {
        return res.status(401).json({ message: 'ไม่พบชื่อผู้ใช้งานในระบบ' });
    }

    const { userAuth, userInfo } = fullData;

    if (!userAuth.isActive) {
        return res.status(403).json({ message: 'บัญชีผู้ใช้งานนี้ถูกระงับการเข้าใช้งาน' });
    }

    const isPasswordMatch = await bcrypt.compare(password, userAuth.password_hash);
    if (!isPasswordMatch) {
        return res.status(401).json({ message: 'รหัสผ่านไม่ถูกต้อง' });
    }

    const tokenPayload = {
        userId: userAuth.userId,
        username: userAuth.username,
        roleId: userInfo.roleId,
        deptId: userInfo.deptId
    };

    const token = jwt.sign(tokenPayload, JWT_SECRET, { expiresIn: '1d' });

    res.cookie('sct_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    });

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

export const logout = (req, res) => {
    // ล้างค่าคุกกี้ทิ้งทันที
    res.clearCookie('sct_token');
    return res.status(200).json({ success: true, message: 'ออกจากระบบสำเร็จ' });
};


// ==========================================
// 🛡️ FUNCTION: GET ME (เช็กโปรไฟล์ผู้ใช้ปัจจุบัน)
// ==========================================
export const getMe = (req, res) => {
    const token = req.cookies.sct_token;

    if (!token) {
        return res.status(401).json({ isAuthenticated: false, message: 'ไม่ได้เข้าสู่ระบบ' });
    }

    try {
        // ถอดรหัสลับโทเค็น
        const decoded = jwt.verify(token, JWT_SECRET);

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