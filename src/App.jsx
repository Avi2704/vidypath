import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import ProtectedRoute from './auth/ProtectedRoute'
import AdminRoute from './auth/AdminRoute'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import Subjects from './pages/Subjects'
import Subject from './pages/Subject'
import Chapter from './pages/Chapter'
import Practice from './pages/Practice'
import DoubtSolver from './pages/DoubtSolver'
import ScanSolve from './pages/ScanSolve'
import Tests from './pages/Tests'
import TestStart from './pages/TestStart'
import TestAttempt from './pages/TestAttempt'
import TestResult from './pages/TestResult'
import Leaderboard from './pages/Leaderboard'
import Homework from './pages/Homework'
import Profile from './pages/Profile'
import Planner from './pages/Planner'
import StudyGroups from './pages/StudyGroups'
import GroupRoom from './pages/GroupRoom'
import VerifyEmail from './pages/VerifyEmail'
import Landing from './pages/Landing'
import Settings from './pages/Settings'
import Notifications from './pages/Notifications'
import AiStudyPlan from './pages/AiStudyPlan'
import ParentDashboard from './pages/parent/ParentDashboard'
import SchoolDashboard from './pages/school/SchoolDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import CreateAssessment from './pages/admin/CreateAssessment'
import ContentManager from './pages/admin/ContentManager'
import PageWrapper from './components/layout/PageWrapper'

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/verify-email" element={<VerifyEmail />} />

        {/* Student Routes */}
        <Route path="/onboarding" element={
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <PageWrapper>
              <Dashboard />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/subjects" element={
          <ProtectedRoute>
            <PageWrapper>
              <Subjects />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/subject/:id" element={
          <ProtectedRoute>
            <PageWrapper>
              <Subject />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/chapter/:id" element={
          <ProtectedRoute>
            <PageWrapper>
              <Chapter />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/chapter/:id/practice" element={
          <ProtectedRoute>
            <Practice />
          </ProtectedRoute>
        } />
        <Route path="/doubt-solver" element={
          <ProtectedRoute>
            <PageWrapper>
              <DoubtSolver />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/scan-solve" element={
          <ProtectedRoute>
            <ScanSolve />
          </ProtectedRoute>
        } />
        <Route path="/tests" element={
          <ProtectedRoute>
            <PageWrapper>
              <Tests />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/test/:id/start" element={
          <ProtectedRoute>
            <PageWrapper>
              <TestStart />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/test/:id/attempt" element={
          <ProtectedRoute>
            <TestAttempt />
          </ProtectedRoute>
        } />
        <Route path="/test/:id/result" element={
          <ProtectedRoute>
            <PageWrapper>
              <TestResult />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/leaderboard" element={
          <ProtectedRoute>
            <PageWrapper>
              <Leaderboard />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/homework" element={
          <ProtectedRoute>
            <PageWrapper>
              <Homework />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/planner" element={
          <ProtectedRoute>
            <PageWrapper>
              <Planner />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/study-groups" element={
          <ProtectedRoute>
            <PageWrapper>
              <StudyGroups />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/group/:id" element={
          <ProtectedRoute>
            <PageWrapper>
              <GroupRoom />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <PageWrapper>
              <Profile />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/settings" element={
          <ProtectedRoute>
            <PageWrapper>
              <Settings />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/notifications" element={
          <ProtectedRoute>
            <PageWrapper>
              <Notifications />
            </PageWrapper>
          </ProtectedRoute>
        } />
        <Route path="/ai-study-plan" element={
          <ProtectedRoute>
            <PageWrapper>
              <AiStudyPlan />
            </PageWrapper>
          </ProtectedRoute>
        } />

        {/* Parent Routes */}
        <Route path="/parent/dashboard" element={
          <ProtectedRoute>
            <PageWrapper>
              <ParentDashboard />
            </PageWrapper>
          </ProtectedRoute>
        } />

        {/* School/Teacher Routes */}
        <Route path="/school/dashboard" element={
          <ProtectedRoute>
            <PageWrapper>
              <SchoolDashboard />
            </PageWrapper>
          </ProtectedRoute>
        } />

        {/* Admin Routes */}
        <Route path="/admin" element={
          <AdminRoute>
            <PageWrapper>
              <AdminDashboard />
            </PageWrapper>
          </AdminRoute>
        } />
        <Route path="/admin/create-test" element={
          <AdminRoute>
            <PageWrapper>
              <CreateAssessment />
            </PageWrapper>
          </AdminRoute>
        } />
        <Route path="/admin/content" element={
          <AdminRoute>
            <PageWrapper>
              <ContentManager />
            </PageWrapper>
          </AdminRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  )
}

export default App
