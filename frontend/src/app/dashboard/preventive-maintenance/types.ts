import type { UploadFile } from 'antd'; // 🌟 นำเข้า Type ของ Ant Design

export type ObjectiveOption = 
  | 'Delivery' 
  | 'Installation' 
  | 'Training' 
  | 'Repairing' 
  | 'Commissioning' 
  | 'PM' 
  | 'Other';

export interface ProcedureRow {
  imageFile?: UploadFile[]; // 🌟 เปลี่ยนจาก any เป็น UploadFile[] (เพราะ Upload จะเก็บเป็น Array ของไฟล์)
  description: string;
}

export interface ReportRow {
  imageFile?: UploadFile[]; // 🌟 เปลี่ยนจาก any เป็น UploadFile[]
}

export interface PMQHouseForm {
  project: string;
  system: string;
  locate: string;
  contactWith?: string;
  tel?: string;
  objective: ObjectiveOption[];
  procedures?: ProcedureRow[];
  reports?: ReportRow[];
}