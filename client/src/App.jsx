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

// Pages not yet redesigned keep the legacy `.container` width + padding.
function Legacy({ children }) {
  return <div className="container">{children}</div>;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Redesigned pages manage their own width */}
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          {/* Legacy pages (next redesign pass) */}
          <Route path="/reading-list" element={<ProtectedRoute><Legacy><ReadingListPage /></Legacy></ProtectedRoute>} />
          <Route path="/borrow" element={<ProtectedRoute><Legacy><BorrowPage /></Legacy></ProtectedRoute>} />
          <Route path="/spaces" element={<ProtectedRoute><Legacy><SpaceBookingPage /></Legacy></ProtectedRoute>} />
          <Route path="/recommendations" element={<ProtectedRoute><Legacy><RecommendationsPage /></Legacy></ProtectedRoute>} />
          <Route path="/admin/books" element={<ProtectedRoute role="ADMIN"><Legacy><AdminBooks /></Legacy></ProtectedRoute>} />
          <Route path="/admin/borrows" element={<ProtectedRoute role="ADMIN"><Legacy><AdminBorrowRequests /></Legacy></ProtectedRoute>} />
          <Route path="/admin/bookings" element={<ProtectedRoute role="ADMIN"><Legacy><AdminBookings /></Legacy></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}
