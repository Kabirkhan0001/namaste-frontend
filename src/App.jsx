import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Terminology from "./pages/Terminology";
import Developer from "./pages/Developer";
import Patients from "./pages/Patients";
import Clinical from "./pages/Clinical";
import Verification from "./pages/Verification";
import Analytics from "./pages/Analytics";
import Hospital from "./pages/Hospital";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";

// Security wrapper: Checks if the user is authenticated in localStorage
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem("namaste_auth") === "true";
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <>
      {isLoginPage ? (
        <Routes>
          <Route path="/login" element={<Login />} />
        </Routes>
      ) : (
        <MainLayout>
          <Routes>
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/patients" element={<ProtectedRoute><Patients /></ProtectedRoute>} />
            <Route path="/clinical" element={<ProtectedRoute><Clinical /></ProtectedRoute>} />
            <Route path="/terminology" element={<ProtectedRoute><Terminology /></ProtectedRoute>} />
            <Route path="/verification" element={<ProtectedRoute><Verification /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/hospital" element={<ProtectedRoute><Hospital /></ProtectedRoute>} />
            <Route path="/developer" element={<ProtectedRoute><Developer /></ProtectedRoute>} />
            <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            
            {/* Catch-all route redirects to root/dashboard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}