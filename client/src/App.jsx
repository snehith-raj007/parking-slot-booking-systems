import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";
import OwnerRoute from "./components/OwnerRoute";
import HomePage from "./pages/HomePage";
import LocationsPage from "./pages/LocationsPage";
import BookSlotPage from "./pages/BookSlotPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import ManageLocationsPage from "./pages/ManageLocationsPage";
import ManageSlotsPage from "./pages/ManageSlotsPage";
import ManageBookingsPage from "./pages/ManageBookingsPage";
import OwnerDashboardPage from "./pages/OwnerDashboardPage";
import AdminOwnerApprovalsPage from "./pages/AdminOwnerApprovalsPage";

function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/locations" element={<LocationsPage />} />
          <Route
            path="/book/:locationId"
            element={
              <ProtectedRoute>
                <BookSlotPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute>
                <MyBookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/owner"
            element={
              <OwnerRoute>
                <OwnerDashboardPage />
              </OwnerRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboardPage />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/owner-approvals"
            element={
              <AdminRoute>
                <AdminOwnerApprovalsPage />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/locations"
            element={
              <AdminRoute>
                <ManageLocationsPage />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/slots"
            element={
              <AdminRoute>
                <ManageSlotsPage />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/bookings"
            element={
              <AdminRoute>
                <ManageBookingsPage />
              </AdminRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
