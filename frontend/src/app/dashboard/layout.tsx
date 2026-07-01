'use client';
import React, { useState } from 'react';
import { Layout, Menu, Button, Avatar, Space, Typography, Spin } from 'antd';
import { DashboardOutlined, FileTextOutlined, LogoutOutlined, UserOutlined, MenuUnfoldOutlined, MenuFoldOutlined } from '@ant-design/icons';
import { useAuth } from '@/src/context/AuthContext';
import { useRouter } from 'next/navigation';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, loading, logout } = useAuth();
    const [collapsed, setCollapsed] = useState(false);
    const router = useRouter();

    if (loading) {
        return <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}><Spin size="large" /></div>;
    }

    if (!user) return null; // ป้องกันการหลุดเรนเดอร์ก่อนรีไดเรกต์

    const menuItems = [
        { key: '/dashboard', icon: <DashboardOutlined />, label: 'แผงควบคุม (Dashboard)' },
        { key: '/dashboard/preventive-maintenance', icon: <FileTextOutlined />, label: 'ฟอร์ม PM | Q House' },
    ];

    return (
        <Layout style={{ minHeight: '100vh' }}>
            {/* 🧭 SIDEBAR LEFT */}
            <Sider trigger={null} collapsible collapsed={collapsed} theme="light" style={{ boxShadow: '2px 0 8px 0 rgba(29,35,41,.05)' }}>
                <div style={{ height: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
                    <Text strong style={{ fontSize: collapsed ? 12 : 16, color: '#1890ff' }}>{collapsed ? 'SCT' : 'SCT PLATFORM'}</Text>
                </div>
                <Menu
                    theme="light"
                    mode="inline"
                    defaultSelectedKeys={['/dashboard']}
                    items={menuItems}
                    onClick={({ key }) => router.push(key)}
                />
            </Sider>

            <Layout>
                {/* 顶部 NAVBAR HEADER */}
                <Header style={{ background: '#fff', padding: '0 24px 0 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f0f0f0' }}>
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{ fontSize: '16px', width: 64, height: 64 }}
                    />

                    {/* ข้อมูลโปรไฟล์ของผู้ใช้ที่ล็อกอิน ดึงมาจากไฟล์ JSON หลังบ้านผ่าน Cookie */}
                    <Space size="middle">
                        <Space orientation="vertical" size={0} style={{ textAlign: 'right', lineHeight: '1.2' }}>
                            <Text strong>{user.profile.firstName} {user.profile.lastName}</Text>
                            <Text type="secondary" style={{ fontSize: 12 }}>{user.profile.position}</Text>
                        </Space>
                        <Avatar src={user.profile.avatarUrl} icon={<UserOutlined />} />
                        <Button type="text" danger icon={<LogoutOutlined />} onClick={logout}>ออกจากระบบ</Button>
                    </Space>
                </Header>

                {/* 📄 CONTENT พื้นที่สำหรับเนื้อหาแต่ละหน้าหน้า */}
                <Content style={{ margin: '24px 16px', padding: 24, background: '#fff', borderRadius: 8, minHeight: 280 }}>
                    {children}
                </Content>
            </Layout>
        </Layout>
    );
}