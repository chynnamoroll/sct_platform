'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import axios from 'axios';

// ตั้งค่า Axios ให้ส่งคุกกี้ไปด้วยทุกรอบ
axios.defaults.withCredentials = true;

interface AuthContextType {
    user: any;
    loading: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    // เช็กสถานะการ Login จากคุกกี้หลังบ้านตอนเปิดเว็บ
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/auth/me');
                if (res.data.isAuthenticated) {
                    setUser(res.data.user);
                }
            } catch (err) {
                setUser(null);
                if (pathname !== '/login') router.push('/login');
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, [pathname, router]);

    const login = async (username: string, password: string) => {
        const res = await axios.post('http://localhost:5000/api/auth/login', { username, password });
        if (res.data.success) {
            setUser(res.data.user);
            router.push('/dashboard');
        }
    };

    const logout = async () => {
        await axios.post('http://localhost:5000/api/auth/logout');
        setUser(null);
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};