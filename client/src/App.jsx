import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import SpaceBookingPage from './pages/SpaceBookingPage';
import RecommendationsPage from './pages/RecommendationsPage';
import AdminBooks from './pages/admin/AdminBooks';
import AdminBorrowRequests from './pages/admin/AdminBorrowRequests';
import AdminBookings from './pages/admin/AdminBookings';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<p>Library Management System — integration in progress.</p>} />
          <Route path="/spaces" element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>} />
          <Route path="/recommendations" element={<ProtectedRoute><RecommendationsPage /></ProtectedRoute>} />
          <Route path="/admin/books" element={<ProtectedRoute role="ADMIN"><AdminBooks /></ProtectedRoute>} />
          <Route path="/admin/borrows" element={<ProtectedRoute role="ADMIN"><AdminBorrowRequests /></ProtectedRoute>} />
          <Route path="/admin/bookings" element={<ProtectedRoute role="ADMIN"><AdminBookings /></ProtectedRoute>} />
        </Routes>
      </main>
    </>
  );
}
