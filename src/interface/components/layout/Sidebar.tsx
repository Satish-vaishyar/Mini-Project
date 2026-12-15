import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import './Sidebar.css';

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  roles: string[];
  children?: NavItem[];
  badge?: string;
}

const navigationConfig: NavItem[] = [
  // Dashboard (all roles)
  { label: 'Dashboard', path: '/dashboard', icon: <DashboardIcon />, roles: ['student', 'faculty', 'staff', 'admin', 'super_admin'] },
  
  // Student Module Group
  { label: 'Academics', path: '/academics', icon: <AcademicsIcon />, roles: ['student', 'faculty', 'staff', 'admin'],
    children: [
      { label: 'My Courses', path: '/academics/courses', icon: <CoursesIcon />, roles: ['student', 'faculty'] },
      { label: 'Enrollments', path: '/academics/enrollments', icon: <EnrollmentsIcon />, roles: ['student'] },
      { label: 'Schedule', path: '/academics/schedule', icon: <ScheduleIcon />, roles: ['student', 'faculty'] },
      { label: 'Attendance', path: '/academics/attendance', icon: <AttendanceIcon />, roles: ['student', 'faculty'] },
      { label: 'Grades', path: '/academics/grades', icon: <GradesIcon />, roles: ['student'] },
      { label: 'Transcript', path: '/academics/transcript', icon: <TranscriptIcon />, roles: ['student'] },
    ]
  },
  
  // Faculty Module Group
  { label: 'Teaching', path: '/teaching', icon: <TeachingIcon />, roles: ['faculty', 'staff', 'admin'],
    children: [
      { label: 'My Courses', path: '/teaching/courses', icon: <CoursesIcon />, roles: ['faculty'] },
      { label: 'Assessments', path: '/teaching/assessments', icon: <AssessmentsIcon />, roles: ['faculty'] },
      { label: 'Submissions', path: '/teaching/submissions', icon: <SubmissionsIcon />, roles: ['faculty'] },
      { label: 'Attendance', path: '/teaching/attendance', icon: <AttendanceIcon />, roles: ['faculty'] },
      { label: 'Gradebook', path: '/teaching/gradebook', icon: <GradebookIcon />, roles: ['faculty'] },
    ]
  },
  
  // Administration Module Group
  { label: 'Administration', path: '/admin', icon: <AdminIcon />, roles: ['staff', 'admin'],
    children: [
      { label: 'Users', path: '/admin/users', icon: <UsersIcon />, roles: ['admin'] },
      { label: 'Departments', path: '/admin/departments', icon: <DepartmentsIcon />, roles: ['admin'] },
      { label: 'Programs', path: '/admin/programs', icon: <ProgramsIcon />, roles: ['admin'] },
      { label: 'Courses', path: '/admin/courses', icon: <CoursesIcon />, roles: ['admin', 'staff'] },
      { label: 'Enrollments', path: '/admin/enrollments', icon: <EnrollmentsIcon />, roles: ['admin', 'staff'] },
      { label: 'Fee Structures', path: '/admin/fees', icon: <FeesIcon />, roles: ['admin', 'staff'] },
      { label: 'Reports', path: '/admin/reports', icon: <ReportsIcon />, roles: ['admin'] },
    ]
  },
  
  // Finance Module Group
  { label: 'Finance', path: '/finance', icon: <FinanceIcon />, roles: ['staff', 'admin'],
    children: [
      { label: 'Fee Collection', path: '/finance/collection', icon: <CollectionIcon />, roles: ['staff', 'admin'] },
      { label: 'Payments', path: '/finance/payments', icon: <PaymentsIcon />, roles: ['staff', 'admin'] },
      { label: 'Refunds', path: '/finance/refunds', icon: <RefundsIcon />, roles: ['admin'] },
      { label: 'Financial Reports', path: '/finance/reports', icon: <ReportsIcon />, roles: ['admin'] },
    ]
  },
  
  // Library Module Group
  { label: 'Library', path: '/library', icon: <LibraryIcon />, roles: ['student', 'faculty', 'staff', 'admin'],
    children: [
      { label: 'Catalog', path: '/library/catalog', icon: <CatalogIcon />, roles: ['student', 'faculty', 'staff', 'admin'] },
      { label: 'My Issues', path: '/library/issues', icon: <IssuesIcon />, roles: ['student', 'faculty'] },
      { label: 'Manage Books', path: '/library/manage', icon: <ManageIcon />, roles: ['staff', 'admin'] },
    ]
  },
  
  // Hostel Module Group
  { label: 'Hostel', path: '/hostel', icon: <HostelIcon />, roles: ['student', 'staff', 'admin'],
    children: [
      { label: 'My Room', path: '/hostel/room', icon: <RoomIcon />, roles: ['student'] },
      { label: 'Allocations', path: '/hostel/allocations', icon: <AllocationsIcon />, roles: ['staff', 'admin'] },
      { label: 'Rooms', path: '/hostel/rooms', icon: <RoomsIcon />, roles: ['staff', 'admin'] },
    ]
  },
  
  // Examination Module Group
  { label: 'Examination', path: '/examination', icon: <ExamIcon />, roles: ['student', 'faculty', 'staff', 'admin'],
    children: [
      { label: 'Schedule', path: '/examination/schedule', icon: <ScheduleIcon />, roles: ['student', 'faculty', 'staff', 'admin'] },
      { label: 'Timetable', path: '/examination/timetable', icon: <TimetableIcon />, roles: ['student', 'faculty', 'staff', 'admin'] },
      { label: 'Results', path: '/examination/results', icon: <ResultsIcon />, roles: ['student', 'faculty', 'admin'] },
      { label: 'Manage Exams', path: '/examination/manage', icon: <ManageIcon />, roles: ['staff', 'admin'] },
    ]
  },
  
  // Placement Module Group
  { label: 'Placements', path: '/placements', icon: <PlacementIcon />, roles: ['student', 'staff', 'admin'],
    children: [
      { label: 'Drives', path: '/placements/drives', icon: <DrivesIcon />, roles: ['student', 'staff', 'admin'] },
      { label: 'Applications', path: '/placements/applications', icon: <ApplicationsIcon />, roles: ['student'] },
      { label: 'Companies', path: '/placements/companies', icon: <CompaniesIcon />, roles: ['staff', 'admin'] },
      { label: 'Reports', path: '/placements/reports', icon: <ReportsIcon />, roles: ['admin'] },
    ]
  },
  
  // Settings (all roles)
  { label: 'Settings', path: '/settings', icon: <SettingsIcon />, roles: ['student', 'faculty', 'staff', 'admin', 'super_admin'],
    children: [
      { label: 'Profile', path: '/settings/profile', icon: <ProfileIcon />, roles: ['student', 'faculty', 'staff', 'admin'] },
      { label: 'Notifications', path: '/settings/notifications', icon: <NotificationsIcon />, roles: ['student', 'faculty', 'staff', 'admin'] },
      { label: 'Security', path: '/settings/security', icon: <SecurityIcon />, roles: ['student', 'faculty', 'staff', 'admin'] },
      { label: 'System', path: '/settings/system', icon: <SystemIcon />, roles: ['admin', 'super_admin'] },
    ]
  },
];

// Icon Components
const DashboardIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
const AcademicsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const CoursesIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.38 9.1a10 10 0 1 1-14.76 0"/><path d="M12 17v5"/></svg>;
const EnrollmentsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const ScheduleIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
const AttendanceIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 2v4M8 2v4M3 11h18"/></svg>;
const GradesIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>;
const TranscriptIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;
const TeachingIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const AssessmentsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;
const SubmissionsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>;
const GradebookIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 2v4M8 2v4M3 11h18"/></svg>;
const AdminIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
const UsersIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const DepartmentsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const ProgramsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>;
const FeesIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
const ReportsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;
const FinanceIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>;
const CollectionIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/></svg>;
const PaymentsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>;
const RefundsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/></svg>;
const LibraryIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const CatalogIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IssuesIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
const ManageIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
const HostelIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>;
const RoomIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>;
const AllocationsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const RoomsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>;
const ExamIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>;
const TimetableIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
const ResultsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>;
const PlacementIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const DrivesIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const ApplicationsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
const CompaniesIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const SettingsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
const ProfileIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const NotificationsIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
const SecurityIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><path d="M12 11v4M12 16h.01"/></svg>;
const SystemIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><path d="M8 21h8M12 17v4"/></svg>;

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user, hasRole } = useAuth();
  const location = useLocation();

  const filterNavItems = (items: NavItem[]): NavItem[] => {
    return items
      .filter(item => item.roles.some(role => hasRole(role)))
      .map(item => ({
        ...item,
        children: item.children ? filterNavItems(item.children) : undefined
      }))
      .filter(item => !item.children || item.children.length > 0);
  };

  const filteredNav = filterNavItems(navigationConfig);

  const renderNavItem = (item: NavItem, depth = 0) => {
    const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
    const hasChildren = item.children && item.children.length > 0;

    if (hasChildren) {
      return (
        <div key={item.path} className="nav-group">
          <button
            className={`nav-group-toggle ${isActive ? 'active' : ''}`}
            onClick={() => {}} // Handled by CSS
            style={{ paddingLeft: `${16 + depth * 12}px` }}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            <span className="nav-chevron" />
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </button>
          <div className="nav-children">
            {item.children!.map(child => renderNavItem(child, depth + 1))}
          </div>
        </div>
      );
    }

    return (
      <NavLink
        key={item.path}
        to={item.path}
        className={`nav-link ${isActive ? 'active' : ''}`}
        onClick={onClose}
        style={{ paddingLeft: `${16 + depth * 12}px` }}
      >
        <span className="nav-icon">{item.icon}</span>
        <span className="nav-label">{item.label}</span>
        {item.badge && <span className="nav-badge">{item.badge}</span>}
      </NavLink>
    );
  };

  if (!user) return null;

  return (
    <aside
      className={`sidebar ${isOpen ? 'open' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <svg viewBox="0 0 32 32" className="brand-icon"><rect x="4" y="4" width="24" height="24" rx="4" fill="currentColor"/></svg>
          <span className="brand-text">ERP System</span>
        </div>
        <button className="sidebar-close" onClick={onClose} aria-label="Close sidebar">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
      
      <nav className="sidebar-nav">
        <div className="nav-section">
          {filteredNav.map(item => renderNavItem(item))}
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar" style={{ backgroundColor: `hsl(${user.id.charCodeAt(0) * 10}, 70%, 50%)` }}>
            {user.full_name.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <span className="user-name">{user.full_name}</span>
            <span className="user-role">{user.role.replace('_', ' ')}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;