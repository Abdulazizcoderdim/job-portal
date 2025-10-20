import { Toaster } from "react-hot-toast";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import Login from "./pages/auth/login";
import SignUp from "./pages/auth/sign-up";
import ApplicationViewer from "./pages/employer/ApplicationViewer";
import EmployerDashboard from "./pages/employer/EmployerDashboard";
import EmployerProfilePage from "./pages/employer/EmployerProfilePage";
import JobPostingForm from "./pages/employer/JobPostingForm";
import ManageJobs from "./pages/employer/ManageJobs";
import JobDetails from "./pages/job-seeker/JobDetails";
import JobSeekerDashboard from "./pages/job-seeker/JobSeekerDashboard";
import SavedJobs from "./pages/job-seeker/SavedJobs";
import UserProfile from "./pages/job-seeker/UserProfile";
import LandingPage from "./pages/landing-page/LandingPage";
import ProtextedRoute from "./routes/ProtextedRoute";

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />

          <Route path="/find-jobs" element={<JobSeekerDashboard />} />
          <Route path="/job/:jobId" element={<JobDetails />} />
          <Route path="/saved-jobs" element={<SavedJobs />} />
          <Route path="/profile" element={<UserProfile />} />

          {/* Protected Routes */}
          <Route element={<ProtextedRoute requiredRole="employer" />}>
            <Route path="/employer-dashboard" element={<EmployerDashboard />} />
            <Route path="/post-job" element={<JobPostingForm />} />
            <Route path="/manage-jobs" element={<ManageJobs />} />
            <Route path="/applicants" element={<ApplicationViewer />} />
            <Route path="/company-profile" element={<EmployerProfilePage />} />
          </Route>

          {/* Catch all route */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>

      <Toaster
        toastOptions={{
          className: "",
          style: {
            fontSize: "13px",
          },
        }}
      />
    </div>
  );
};

export default App;
