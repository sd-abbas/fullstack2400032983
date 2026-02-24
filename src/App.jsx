import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./layout/DashboardLayout";
import AdminLayout from "./layout/AdminLayout";
import UserLayout from "./layout/UserLayout";
import ProtectedRoute from "./components/ProtectedRoute";
/* ================= AUTH PAGES ================= */
import SignIn from "./SignIn";
import SignUp from "./SignUp";

/* ================= ADMIN PAGES ================= */
import AdminDashboard from "./admin/AdminDashboard";
import ManageTests from "./admin/ManageTests";
import CareerRecommendations from "./admin/CareerRecommendations";
import ViewStudents from "./admin/ViewStudents";
import StudentResults from "./admin/StudentResults";
import AssessmentTemplate from "./assessments/AssessmentTemplate";

/* ================= USER PAGES ================= */
import UserDashboard from "./user/UserDashboard";
import MyResults from "./user/MyResults";

/* ================= ASSESSMENTS ================= */
import CareerAssessment from "./assessments/CareerAssessment";
import PersonalityTest from "./assessments/PersonalityTest";
import SkillsEvaluation from "./assessments/SkillsEvaluation";
import TestResult from "./assessments/TestResult";

/* ================= CAREERS ================= */
import CareerList from "./careers/CareerList";
import CareerDetails from "./careers/CareerDetails";

/* ================= CHAT ================= */
import StudentChat from "./chat/StudentChat";
import AdminChat from "./chat/AdminChat";

function App() {
  return (
    <div className="app">
      <div className="app-header">
        <h1>PathFinder – Career Assessment Platform</h1>
      </div>

      <Routes>

        {/* ================= AUTH ================= */}
        <Route path="/" element={<div className="card"><SignIn /></div>} />
        <Route path="/signin" element={<div className="card"><SignIn /></div>} />
        <Route path="/signup" element={<div className="card"><SignUp /></div>} />

        {/* ================= CHAT ================= */}
        <Route path="/student/chat" element={<StudentChat />} />
        <Route path="/admin/chat" element={<AdminChat />} />

        {/* ================= ADMIN ROUTES ================= */}
      <Route
  path="/admin"
  element={
    <ProtectedRoute role="admin">
      <AdminLayout />
    </ProtectedRoute>
  }
>
   <Route path="dashboard" element={<AdminDashboard />} />
   <Route path="manage-tests" element={<ManageTests />} />
   <Route path="edit-questions" element={<AssessmentTemplate />} />
   <Route path="students" element={<ViewStudents />} />
   <Route path="student-results" element={<StudentResults />} />
   <Route path="chat" element={<AdminChat />} />
      </Route>

        {/* ================= USER ROUTES ================= */}
        <Route
  path="/user"
  element={
    <ProtectedRoute role="student">
      <UserLayout />
    </ProtectedRoute>
  }
>

  <Route path="dashboard" element={<UserDashboard />} />
  <Route path="career-assessment" element={<CareerAssessment />} />
  <Route path="skills-evaluation" element={<SkillsEvaluation />} />
  <Route path="test-result" element={<TestResult />} />
  <Route path="careers" element={<CareerList />} />

</Route>

        {/* ================= ASSESSMENTS ================= */}
        <Route path="/career-assessment" element={<CareerAssessment />} />
        <Route path="/personality-test" element={<PersonalityTest />} />
        <Route path="/skills-evaluation" element={<SkillsEvaluation />} />
        <Route path="/test-result" element={<TestResult />} />

        {/* ================= CAREERS ================= */}
        <Route path="/careers" element={<CareerList />} />
        <Route path="/career-details/:id" element={<CareerDetails />} />

      </Routes>
    </div>
  );
}

export default App;