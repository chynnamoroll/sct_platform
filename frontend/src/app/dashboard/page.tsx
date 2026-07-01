'use client';
import React from 'react';
import { Typography, Row, Col, Card, Statistic } from 'antd';
import { FileProtectOutlined, UserOutlined } from '@ant-design/icons';
import { useAuth } from '@/src/context/AuthContext';

const { Title, Paragraph } = Typography;

export default function DashboardPage() {
    const { user } = useAuth();

    return (
        <div>
            <Title level={2}>ยินดีต้อนรับกลับมา, {user?.profile?.firstName} 👋</Title>
            <Paragraph type="secondary">ระบบบริหารจัดการงานวิศวกรรมและบริการสยามเคมีเทค</Paragraph>

            <Row gutter={16} style={{ marginTop: 24 }}>
                <Col span={8}>
                    {/* 🌟 แก้ไข Card -> variant="borderless" และ Statistic -> styles={{ content: ... }} */}
                    <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                        <Statistic
                            title="งาน PM ที่รอดำเนินการ"
                            value={4}
                            prefix={<FileProtectOutlined />}
                            styles={{ content: { color: '#faad14' } }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                        <Statistic
                            title="งาน PM ที่อนุมัติแล้วเดือนนี้"
                            value={12}
                            prefix={<FileProtectOutlined />}
                            styles={{ content: { color: '#52c41a' } }}
                        />
                    </Card>
                </Col>
                <Col span={8}>
                    <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                        <Statistic
                            title="จำนวนช่างหน้างานในระบบ"
                            value={2}
                            prefix={<UserOutlined />}
                            styles={{ content: { color: '#1890ff' } }}
                        />
                    </Card>
                </Col>
            </Row>
        </div>
    );
}