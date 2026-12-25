import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import StudentDashboard from './pages/student/Dashboard.jsx';
import RecruiterDashboard from './pages/recruiter/Dashboard.jsx';
import AdminDashboard from './pages/admin/Dashboard.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';
import StudentJobs from './pages/student/Jobs.jsx';
import StudentApplications from './pages/student/Applications.jsx';
import StudentInterviews from './pages/student/Interviews.jsx';
import StudentProfile from './pages/student/Profile.jsx';
import CreateJob from './pages/recruiter/CreateJob.jsx';
import MyJobs from './pages/recruiter/MyJobs.jsx';
import JobApplicants from './pages/recruiter/JobApplicants.jsx';
import CompanyProfile from './pages/recruiter/CompanyProfile.jsx';
import AdminRecruiters from './pages/admin/Recruiters.jsx';
import AdminAnalytics from './pages/admin/Analytics.jsx';
import StudentNotifications from './pages/student/Notifications.jsx';
import AdminStudents from './pages/admin/Students.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/student"
          element={
            <ProtectedRoute allowedRoles={['student']}>
              <DashboardLayout
                links={[
                  { to: '/student', label: 'Overview' },
                  { to: '/student/jobs', label: 'Jobs' },
                  { to: '/student/applications', label: 'My Applications' },
                  { to: '/student/interviews', label: 'Interviews' },
                                    { to: '/student/notifications', label: 'Notifications' },
                  { to: '/student/profile', label: 'Profile' },
                ]}
              />
            </ProtectedRoute>
          }
        >
          <Route index element={<StudentDashboard />} />
          <Route path="jobs" element={<StudentJobs />} />
          <Route path="applications" element={<StudentApplications />} />
          <Route path="interviews" element={<StudentInterviews />} />
          <Route path="profile" element={<StudentProfile />} />
                    <Route path="notifications" element={<StudentNotifications />} />
        </Route>

        <Route
          path="/recruiter"
          element={
            <ProtectedRoute allowedRoles={['recruiter']}>
              <DashboardLayout
                links={[
                  { to: '/recruiter', label: 'Overview' },
                  { to: '/recruiter/jobs', label: 'My Jobs' },
                  { to: '/recruiter/jobs/new', label: 'Post a Job' },
                  { to: '/recruiter/profile', label: 'Company Profile' },
                ]}
              />
            </ProtectedRoute>
          }
        >
          <Route index element={<RecruiterDashboard />} />
          <Route path="jobs/new" element={<CreateJob />} />
          <Route path="jobs" element={<MyJobs />} />
          <Route path="jobs/:jobId" element={<JobApplicants />} />
          
                    <Route path="profile" element={<CompanyProfile />} />
        </Route>

                <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <DashboardLayout
                links={[
                  { to: '/admin', label: 'Overview' },
                  { to: '/admin/recruiters', label: 'Recruiter Approvals' },
                  { to: '/admin/analytics', label: 'Analytics' },
                  { to: '/admin/students', label: 'Students' },
                ]}
              />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
                    <Route path="recruiters" element={<AdminRecruiters />} />
                   <Route path="analytics" element={<AdminAnalytics />} />
                   <Route path="students" element={<AdminStudents />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;