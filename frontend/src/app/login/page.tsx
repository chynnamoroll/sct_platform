'use client';
import React, { useState } from 'react';
import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useAuth } from '@/src/context/AuthContext';

const { Title, Text } = Typography;

export default function LoginPage() {
    const { login } = useAuth();
    const [submitting, setSubmitting] = useState(false);

    const onFinish = async (values: any) => {
        setSubmitting(true);
        try {
            await login(values.username, values.password);
            message.success('เข้าสู่ระบบสำเร็จ');
        } catch (error: any) {
            message.error(error.response?.data?.message || 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
            <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: 8 }}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <Title level={3} style={{ margin: 0, color: '#1890ff' }}>SCT PLATFORM</Title>
                    <Text type="secondary">Siam Chemietech Smart Hub</Text>
                </div>

                <Form name="login_form" onFinish={onFinish} layout="vertical" requiredMark={false}>
                    <Form.Item name="username" rules={[{ required: true, message: 'กรุณากรอกชื่อผู้ใช้งาน' }]}>
                        <Input prefix={<UserOutlined />} placeholder="Username" size="large" />
                    </Form.Item>

                    <Form.Item name="password" rules={[{ required: true, message: 'กรุณากรอกรหัสผ่าน' }]}>
                        <Input.Password prefix={<LockOutlined />} placeholder="Password" size="large" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" size="large" block loading={submitting}>
                            เข้าสู่ระบบ
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
}