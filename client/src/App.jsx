import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<p>Library Management System — integration in progress.</p>} />
        </Routes>
      </main>
    </>
  );
}
