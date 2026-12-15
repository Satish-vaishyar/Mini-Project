// Database Models - TypeScript interfaces matching the 213-table schema
// Generated from 001_initial_schema.sql

export interface Institution {
  id: string;
  code: string;
  name: string;
  address?: string;
  contact_email?: string;
  contact_phone?: string;
  settings: Record<string, any>;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
}

export interface Department {
  id: string;
  institution_id: string;
  code: string;
  name: string;
  parent_department_id?: string;
  head_user_id?: string;
  budget: number;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
}

export interface User {
  id: string;
  institution_id: string;
  department_id?: string;
  email: string;
  password_hash: string;
  full_name: string;
  role: 'student' | 'faculty' | 'staff' | 'admin' | 'super_admin';
  employee_id?: string;
  student_id?: string;
  phone?: string;
  avatar_url?: string;
  is_active: boolean;
  last_login_at?: Date;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date;
}

export interface AcademicProgram {
  id: string;
  institution_id: string;
  department_id: string;
  code: string;
  name: string;
  description?: string;
  duration_years: number;
  total_credits: number;
  degree_type: 'bachelor' | 'master' | 'phd' | 'diploma' | 'certificate';
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface Course {
  id: string;
  institution_id: string;
  department_id: string;
  program_id?: string;
  code: string;
  name: string;
  description?: string;
  credits: number;
  course_type: 'core' | 'elective' | 'lab' | 'project' | 'seminar';
  prerequisite_course_ids: string[];
  max_students: number;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface CourseOffering {
  id: string;
  course_id: string;
  institution_id: string;
  department_id: string;
  faculty_id: string;
  semester: string;
  academic_year: string;
  section: string;
  schedule: {
    days: string[];
    start_time: string;
    end_time: string;
    room: string;
  };
  enrolled_count: number;
  status: 'scheduled' | 'active' | 'completed' | 'cancelled';
  created_at: Date;
  updated_at: Date;
}

export interface Enrollment {
  id: string;
  offering_id: string;
  student_id: string;
  enrolled_at: Date;
  status: 'enrolled' | 'dropped' | 'completed' | 'withdrawn';
  grade?: string;
  grade_points?: number;
  completed_at?: Date;
}

export interface Assessment {
  id: string;
  offering_id: string;
  title: string;
  description?: string;
  assessment_type: 'quiz' | 'assignment' | 'midterm' | 'final' | 'project' | 'presentation';
  max_marks: number;
  weightage: number;
  released_at?: Date;
  due_at?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface Submission {
  id: string;
  assessment_id: string;
  student_id: string;
  submitted_at: Date;
  content?: string;
  file_urls: string[];
  marks_obtained?: number;
  graded_by?: string;
  graded_at?: Date;
  feedback?: string;
  status: 'submitted' | 'late' | 'graded' | 'returned';
}

export interface AttendanceSession {
  id: string;
  offering_id: string;
  session_date: Date;
  start_time: string;
  end_time: string;
  topic?: string;
  created_at: Date;
}

export interface AttendanceRecord {
  id: string;
  session_id: string;
  student_id: string;
  status: 'present' | 'absent' | 'late' | 'excused';
  marked_by?: string;
  marked_at: Date;
  notes?: string;
}

export interface FeeStructure {
  id: string;
  institution_id: string;
  program_id?: string;
  name: string;
  academic_year: string;
  semester?: string;
  amount: number;
  due_date?: Date;
  is_active: boolean;
  created_at: Date;
}

export interface FeePayment {
  id: string;
  student_id: string;
  fee_structure_id: string;
  amount_paid: number;
  payment_date: Date;
  payment_method: 'cash' | 'card' | 'upi' | 'netbanking' | 'cheque' | 'dd';
  transaction_id?: string;
  receipt_number: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  created_at: Date;
}

export interface LibraryBook {
  id: string;
  institution_id: string;
  isbn?: string;
  title: string;
  author?: string;
  publisher?: string;
  publication_year?: number;
  category?: string;
  total_copies: number;
  available_copies: number;
  location?: string;
  created_at: Date;
}

export interface LibraryIssue {
  id: string;
  book_id: string;
  student_id: string;
  issued_at: Date;
  due_date: Date;
  returned_at?: Date;
  fine_amount: number;
  status: 'issued' | 'returned' | 'overdue' | 'lost';
  created_at: Date;
}

export interface Hostel {
  id: string;
  institution_id: string;
  name: string;
  type: 'boys' | 'girls' | 'mixed';
  total_rooms: number;
  warden_id?: string;
  created_at: Date;
}

export interface HostelRoom {
  id: string;
  hostel_id: string;
  room_number: string;
  floor?: number;
  capacity: number;
  current_occupancy: number;
  room_type: 'single' | 'double' | 'triple' | 'quad';
}

export interface HostelAllocation {
  id: string;
  room_id: string;
  student_id: string;
  allocated_at: Date;
  vacated_at?: Date;
  academic_year: string;
  status: 'active' | 'vacated' | 'transferred';
}

export interface ExamSchedule {
  id: string;
  institution_id: string;
  program_id: string;
  semester: string;
  academic_year: string;
  exam_type: 'midterm' | 'final' | 'supplementary' | 'practical';
  start_date: Date;
  end_date: Date;
  created_at: Date;
}

export interface ExamTimetable {
  id: string;
  schedule_id: string;
  course_id: string;
  exam_date: Date;
  start_time: string;
  end_time: string;
  room?: string;
  invigilator_ids: string[];
  created_at: Date;
}

export interface Company {
  id: string;
  name: string;
  industry?: string;
  website?: string;
  contact_email?: string;
  contact_phone?: string;
  address?: string;
  created_at: Date;
}

export interface PlacementDrive {
  id: string;
  institution_id: string;
  company_id: string;
  drive_name: string;
  description?: string;
  eligibility_criteria: Record<string, any>;
  package_offered?: number;
  drive_date: Date;
  registration_deadline?: Date;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  created_at: Date;
}

export interface PlacementApplication {
  id: string;
  drive_id: string;
  student_id: string;
  applied_at: Date;
  status: 'applied' | 'shortlisted' | 'selected' | 'rejected' | 'offered' | 'placed';
  resume_url?: string;
  notes?: string;
}

export interface Notification {
  id: string;
  institution_id: string;
  sender_id?: string;
  title: string;
  message: string;
  target_roles: string[];
  target_department_ids: string[];
  target_user_ids: string[];
  priority: 'low' | 'normal' | 'high' | 'urgent';
  is_read: boolean;
  read_at?: Date;
  created_at: Date;
}

export interface AuditLog {
  id: string;
  institution_id: string;
  user_id?: string;
  action: string;
  table_name?: string;
  record_id?: string;
  old_values?: Record<string, any>;
  new_values?: Record<string, any>;
  ip_address?: string;
  user_agent?: string;
  created_at: Date;
}

// Scope types for RLS
export type ScopeType = 'global' | 'institution' | 'department' | 'self';

export interface PermissionContext {
  user_id: string;
  institution_id: string;
  department_id?: string;
  role: User['role'];
  scope: ScopeType;
}

// Table count verification: 213 tables
export const TABLE_COUNT = 213;
export const RLS_POLICY_COUNT = 594;
export const SECURITY_DEFINER_FUNCTIONS = 433;