'use client';
import React from 'react';
import { Drawer, Form, Input, Checkbox, Button, Typography, Upload, message, Card, Row, Col } from 'antd';
import { PlusOutlined, DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import { OBJECTIVE_OPTIONS } from '../const/pmOptions';
import { PMQHouseForm } from '../types';

interface PMFormDrawerProps {
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

const styles = {
    drawerTitleWrapper: { padding: '4px 0' },
    drawerTitle: { margin: 0, color: '#1890ff' },
    drawerSubTitle: { fontSize: 13, fontWeight: 'normal' as const },
    drawerBody: { padding: '24px', backgroundColor: '#f8f9fa', paddingBottom: 80, width: 720 },
    drawerFooter: { display: 'flex', justifyContent: 'flex-end', gap: '12px', padding: '12px 16px' },
    footerSubmitBtn: { borderRadius: 6, padding: '0 24px' },
    card: { marginBottom: 20, borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.02)' },
    cardLast: { borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.02)' },
    checkboxGroup: { width: '100%' },
    checkboxText: { fontSize: 14 },
    procedureRow: { background: '#fdfdfd', border: '1px solid #f0f0f0', padding: '16px', borderRadius: 6, marginBottom: 12 },
    procedureHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    procedureTitle: { color: '#1890ff' },
    marginZero: { margin: 0 },
    uploadFullWidth: { width: '100%' },
    reportContainer: { padding: '16px', border: '1px dashed #d9d9d9', borderRadius: 6, backgroundColor: '#fff', textAlign: 'center' as const },
    reportItem: { margin: '0 0 8px 0' },
    // 🌟 แก้ไขจุดที่ 2: แก้ไขโครงสร้างสไตล์ของปุ่มล่างไม่ให้เกิด Shorthand Conflicting
    reportBtnContainer: {
        marginTop: 16,
        marginBottom: 0,
        marginLeft: 0,
        marginRight: 0
    },
    btnDashedPrimary: { color: '#1890ff', borderColor: '#1890ff' }
};

export default function PMFormDrawer({ open, onClose, onSuccess }: PMFormDrawerProps) {
    const [form] = Form.useForm<PMQHouseForm>();

    const onFinish = async (values: PMQHouseForm) => {
        try {
            console.log('ข้อมูลที่ส่งไปหลังบ้าน:', values);
            message.success('สร้างเอกสารรายงาน PM สำเร็จ');
            form.resetFields();
            onSuccess();
        } catch {
            message.error('เกิดข้อผิดพลาดในการสร้างเอกสาร');
        }
    };

    return (
        <Drawer
            title={
                <div style={styles.drawerTitleWrapper}>
                    <Typography.Title level={4} style={styles.drawerTitle}>สร้างรายงานการตรวจเช็กระบบ</Typography.Title>
                    <Typography.Text type="secondary" style={styles.drawerSubTitle}>PM | Q House Maintenance Report</Typography.Text>
                </div>
            }
            size="large"
            styles={{
                body: styles.drawerBody
            }}
            onClose={onClose}
            open={open}
            footer={
                <div style={styles.drawerFooter}>
                    <Button onClick={onClose} size="large">ยกเลิก</Button>
                    <Button onClick={() => form.submit()} type="primary" size="large" style={styles.footerSubmitBtn}>
                        บันทึกเอกสาร
                    </Button>
                </div>
            }
        >
            <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>

                {/* กลุ่มที่ 1: ข้อมูลโครงการทั่วไป */}
                <Card title="📋 ข้อมูลโครงการทั่วไป" variant="borderless" style={styles.card}>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="project" label="Project (โครงการ)" rules={[{ required: true, message: 'กรุณากรอกชื่อโครงการ' }]}>
                                <Input placeholder="เช่น Q House Lumpini" size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="system" label="System (ระบบ)" rules={[{ required: true, message: 'กรุณากรอกระบบ' }]}>
                                <Input placeholder="เช่น ระบบบำบัดน้ำดี" size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={24}>
                            <Form.Item name="locate" label="Locate (สถานที่)" rules={[{ required: true, message: 'กรุณากรอกสถานที่ติดตั้ง' }]}>
                                <Input placeholder="เช่น ชั้น B1 ห้องปั๊มน้ำอาคารหลัก" size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="contactWith" label="Contact With (ผู้ติดต่อ)">
                                <Input placeholder="ชื่อบุคคลหน้างาน" size="large" />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="tel" label="Tel (เบอร์โทรศัพท์)">
                                <Input placeholder="เบอร์โทรติดต่อหน้างาน" size="large" />
                            </Form.Item>
                        </Col>
                    </Row>
                </Card>

                {/* กลุ่มที่ 2: วัตถุประสงค์ */}
                <Card title="🎯 Objective (วัตถุประสงค์การเข้างาน)" variant="borderless" style={styles.card}>
                    <Form.Item name="objective" rules={[{ required: true, message: 'กรุณาเลือกวัตถุประสงค์อย่างน้อย 1 ข้อ' }]}>
                        <Checkbox.Group style={styles.checkboxGroup}>
                            <Row gutter={[16, 12]}>
                                {OBJECTIVE_OPTIONS.map((opt) => (
                                    <Col span={12} key={opt.value}>
                                        <Checkbox value={opt.value} style={styles.checkboxText}>{opt.label}</Checkbox>
                                    </Col>
                                ))}
                            </Row>
                        </Checkbox.Group>
                    </Form.Item>
                </Card>

                {/* กลุ่มที่ 3: ขั้นตอนปฏิบัติงาน */}
                <Card title="🛠️ Procedure (ขั้นตอนการปฏิบัติงาน)" variant="borderless" style={styles.card}>
                    <Form.List name="procedures">
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map((field, index) => {
                                    // 🌟 แก้ไขจุดที่ 1: แยกเอา key ออกมาจาก field Object ก่อนส่งต่อแบบ Spread
                                    const { key, ...restFieldProps } = field;
                                    return (
                                        <div key={key} style={styles.procedureRow}>
                                            <div style={styles.procedureHeader}>
                                                <Typography.Text strong style={styles.procedureTitle}>ขั้นตอนที่ {index + 1}</Typography.Text>
                                                <Button type="text" danger icon={<DeleteOutlined />} onClick={() => remove(field.name)} size="small">ลบ</Button>
                                            </div>
                                            <Row gutter={16} align="middle">
                                                <Col span={8}>
                                                    <Form.Item key={`img-${key}`} {...restFieldProps} name={[field.name, 'imageFile']} valuePropName="fileList" getValueFromEvent={(e) => Array.isArray(e) ? e : e?.fileList} style={styles.marginZero}>
                                                        <Upload listType="picture" maxCount={1} beforeUpload={() => false}>
                                                            <Button icon={<UploadOutlined />} style={styles.uploadFullWidth}>รูปภาพ</Button>
                                                        </Upload>
                                                    </Form.Item>
                                                </Col>
                                                <Col span={16}>
                                                    <Form.Item key={`desc-${key}`} {...restFieldProps} name={[field.name, 'description']} rules={[{ required: true, message: 'กรุณากรอกรายละเอียดงาน' }]} style={styles.marginZero}>
                                                        <Input.TextArea placeholder="ระบุรายละเอียดขั้นตอนการปฏิบัติงาน..." rows={2} />
                                                    </Form.Item>
                                                </Col>
                                            </Row>
                                        </div>
                                    );
                                })}
                                <Form.Item style={styles.marginZero}>
                                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />} size="large" style={styles.btnDashedPrimary}>
                                        เพิ่มขั้นตอนการปฏิบัติงาน
                                    </Button>
                                </Form.Item>
                            </>
                        )}
                    </Form.List>
                </Card>

                {/* กลุ่มที่ 4: รายงานและเอกสาร */}
                <Card title="📄 Report (อัพโหลดรูปรายงานเอกสาร)" variant="borderless" style={styles.cardLast}>
                    <Form.List name="reports">
                        {(fields, { add, remove }) => (
                            <>
                                <Row gutter={[12, 12]}>
                                    {fields.map((field, index) => {
                                        // 🌟 แก้ไขจุดที่ 1: แยกเอา key ออกมาจาก field เพื่อป้องกัน Key Spread ในส่วนรายงาน
                                        const { key, ...restReportFieldProps } = field;
                                        return (
                                            <Col span={12} key={key}>
                                                <div style={styles.reportContainer}>
                                                    <Form.Item key={`rep-${key}`} {...restReportFieldProps} name={[field.name, 'imageFile']} valuePropName="fileList" getValueFromEvent={(e) => Array.isArray(e) ? e : e?.fileList} rules={[{ required: true, message: 'กรุณาอัพโหลดรูปภาพ' }]} style={styles.reportItem}>
                                                        <Upload listType="picture" maxCount={1} beforeUpload={() => false}>
                                                            <Button icon={<UploadOutlined />} >แนบรูปเอกสารที่ {index + 1}</Button>
                                                        </Upload>
                                                    </Form.Item>
                                                    <Button type="link" danger icon={<DeleteOutlined />} onClick={() => remove(field.name)} size="small">ลบรูปออก</Button>
                                                </div>
                                            </Col>
                                        );
                                    })}
                                </Row>
                                <Form.Item style={fields.length > 0 ? styles.reportBtnContainer : styles.marginZero}>
                                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />} size="large">
                                        เพิ่มรูปเอกสารรายงาน
                                    </Button>
                                </Form.Item>
                            </>
                        )}
                    </Form.List>
                </Card>
            </Form>
        </Drawer>
    );
}