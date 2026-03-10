import type { ReactNode } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer.tsx';
import { Navbar } from '../components/Navbar.tsx';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { RoleGuard } from '../components/RoleGuard';
import { useAuth } from '../hooks/useAuth';
import { LoginPage } from '../features/auth/LoginPage';
import { RegisterPage } from '../features/auth/Register';
import { HomePage } from '../features/dashboard/HomePage';
import { FacultyDashboard } from '../features/faculty/FacultyDashboard';
import { BulkMarksEntry } from '../features/faculty/BulkMarksEntry';
import { BulkAttendanceEntry } from '../features/faculty/BulkAttendanceEntry';
import { FacultyAssistantChat } from '../features/faculty/FacultyAssistantChat';
import { FacultyAttendanceCalendar } from '../features/faculty/FacultyAttendanceCalendar';
import { SectionOverview } from '../features/student/SectionOverview';
import { StudentAttendancePage } from '../features/attendance/StudentAttendancePage';
import { StudentAttendanceCalendar } from '../features/attendance/StudentAttendanceCalendar';
import { StudentMarksPage } from '../features/marks/StudentMarksPage';
import { LearningAdvisoryPage } from '../features/advisory/LearningAdvisoryPage';
import { ProfilePage } from '../features/profile/ProfilePage';
import { AdminLayout } from '../features/admin/AdminLayout';
import { AdminDashboardOverviewPage } from '../features/admin/AdminDashboardOverviewPage';
import { FacultyAnalyticsPage } from '../features/admin/FacultyAnalyticsPage';
import { SectionComparisonPage } from '../features/admin/SectionComparisonPage';
import { StudentExplorerPage } from '../features/admin/StudentExplorerPage';
import { RiskHeatmapPage } from '../features/admin/RiskHeatmapPage';
import { ReportsPage } from '../features/admin/ReportsPage';
import { AuditLogsPage } from '../features/admin/AuditLogsPage';
import { AdminSettingsPage } from '../features/admin/AdminSettingsPage';

function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();

  if (location.pathname.startsWith('/admin')) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 text-gray-900 dark:text-gray-100 flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">{children}</main>
      <Footer />
    </div>
  );
}

export function AppRoutes() {
  const { user } = useAuth();

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/login"
          element={
            !user ? (
              <LoginPage />
            ) : (
              <Navigate
                to={
                  user.role === 'faculty'
                    ? '/faculty/dashboard'
                    : user.role === 'admin'
                      ? '/admin/dashboard'
                      : '/student/section-overview'
                }
                replace
              />
            )
          }
        />
        <Route
          path="/register"
          element={
            !user ? (
              <RegisterPage />
            ) : (
              <Navigate
                to={
                  user.role === 'faculty'
                    ? '/faculty/dashboard'
                    : user.role === 'admin'
                      ? '/admin/dashboard'
                      : '/student/section-overview'
                }
                replace
              />
            )
          }
        />

        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<ProfilePage />} />

          <Route element={<RoleGuard allow={['student']} />}>
            <Route path="/student/section-overview" element={<SectionOverview />} />
            <Route path="/student/marks" element={<StudentMarksPage />} />
            <Route path="/student/attendance" element={<StudentAttendancePage />} />
            <Route path="/student/attendance-calendar" element={<StudentAttendanceCalendar />} />
            <Route path="/student/advisory" element={<LearningAdvisoryPage />} />
          </Route>

          <Route element={<RoleGuard allow={['faculty']} />}>
            <Route path="/faculty/dashboard" element={<FacultyDashboard />} />
            <Route path="/faculty/marks-entry" element={<BulkMarksEntry />} />
            <Route path="/faculty/attendance-entry" element={<BulkAttendanceEntry />} />
            <Route path="/faculty/attendance-calendar" element={<FacultyAttendanceCalendar />} />
            <Route path="/faculty/assistant-chat" element={<FacultyAssistantChat />} />
          </Route>

          <Route element={<RoleGuard allow={['admin']} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboardOverviewPage />} />
              <Route path="faculty-analytics" element={<FacultyAnalyticsPage />} />
              <Route path="section-comparison" element={<SectionComparisonPage />} />
              <Route path="student-explorer" element={<StudentExplorerPage />} />
              <Route path="risk-heatmap" element={<RiskHeatmapPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="audit-logs" element={<AuditLogsPage />} />
              <Route path="settings" element={<AdminSettingsPage />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
