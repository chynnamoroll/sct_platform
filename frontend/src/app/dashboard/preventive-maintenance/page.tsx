'use client';
import React, { useState } from 'react';
import { Table, Button, Tag, Typography, Card } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { useAuth } from '@/src/context/AuthContext';
import PMFormDrawer from './components/PMFormDrawer';

const { Title, Paragraph } = Typography;

const mockupReports = [
    {
        key: '1',
        reportId: 'PM-20260701-001',
        project: 'Q House Lumpini',
        system: 'ระบบบำบัดน้ำดี',
        date: '2026-07-01',
        status: 'pending',
        investigateBy: 'วิชัย เก่งงาน'
    }
];

export default function PreventiveMaintenancePage() {
    const { user } = useAuth();
    const [drawerOpen, setDrawerOpen] = useState(false);

    const columns = [
        { title: 'เลขที่เอกสาร', dataIndex: 'reportId', key: 'reportId' },
        { title: 'โครงการ (Project)', dataIndex: 'project', key: 'project' },
        { title: 'ระบบ (System)', dataIndex: 'system', key: 'system' },
        { title: 'วันที่เข้าทำ', dataIndex: 'date', key: 'date' },
        { title: 'ผู้ตรวจสอบ', dataIndex: 'investigateBy', key: 'investigateBy' },
        {
            title: 'สถานะ',
            dataIndex: 'status',
            key: 'status',
            render: (status: string) => (
                <Tag color={status === 'approved' ? 'green' : 'orange'}>
                    {status === 'approved' ? 'อนุมัติแล้ว' : 'รอตรวจสอบ'}
                </Tag>
            ),
        },
    ];

    const isFieldEngineer = user?.profile?.deptId === 'dept_field_eng';

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <div>
                    <Title level={3} style={{ margin: 0 }}>รายการเอกสารบำรุงรักษาเชิงป้องกัน (PM)</Title>
                    <Paragraph type="secondary">ตารางสรุปสถานะการเข้าตรวจเช็กระบบน้ำโครงการ Q House ทั้งหมด</Paragraph>
                </div>

                {isFieldEngineer && (
                    <Button type="primary" icon={<PlusOutlined />} size="large" onClick={() => setDrawerOpen(true)}>
                        สร้างเอกสารรายงาน PM
                    </Button>
                )}
            </div>

            {/* 🌟 แก้ไขตรงนี้: เปลี่ยนจาก bordered={false} เป็น variant="borderless" */}
            <Card variant="borderless" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                <Table columns={columns} dataSource={mockupReports} />
            </Card>

            <PMFormDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                onSuccess={() => setDrawerOpen(false)}
            />
        </div>
    );
}