import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReadingListPage from './pages/ReadingListPage';
import BorrowPage from './pages/BorrowPage';
import SpaceBookingPage from './pages/SpaceBookingPage';
import RecommendationsPage from './pages/RecommendationsPage';
import AdminBooks from './pages/admin/AdminBooks';
import AdminBorrowRequests from './pages/admin/AdminBorrowRequests';
import AdminBookings from './pages/admin/AdminBookings';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/reading-list" element={<ProtectedRoute><ReadingListPage /></ProtectedRoute>} />
          <Route path="/borrow" element={<ProtectedRoute><BorrowPage /></ProtectedRoute>} />
          <Route path="/spaces" element={<ProtectedRoute><SpaceBookingPage /></ProtectedRoute>} />
          <Route path="/recommendations" element={<ProtectedRoute><RecommendationsPage /></ProtectedRoute>} />
          <Route path="/admin/books" element={<ProtectedRoute role="ADMIN"><AdminBooks /></ProtectedRoute>} />
          <Route path="/admin/borrows" element={<ProtectedRoute role="ADMIN"><AdminBorrowRequests /></ProtectedRoute>} />
          <Route path="/admin/bookings" element={<ProtectedRoute role="ADMIN"><AdminBookings /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}
