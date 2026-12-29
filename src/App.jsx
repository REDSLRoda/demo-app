// Router tools: they decide which page to show for each address
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// The three pages
import LoginPage from './pages/LoginPage';
import MainPage from './pages/MainPage';
import DetailPage from './pages/DetailPage';

// Login state and the page guard
import AuthProvider from './context/AuthProvider';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    // Shares the login state with everything inside it
    <AuthProvider>
      {/* Watches the browser's address bar */}
      <BrowserRouter>
        {/* Shows only the route that matches the address */}
        <Routes>
          {/* Public: anyone can see the login page */}
          <Route path="/" element={<LoginPage />} />

          {/* Protected: the user list */}
          <Route path="/users" element={<ProtectedRoute><MainPage /></ProtectedRoute>} />

          {/* Protected: one user, where :id is the user's number */}
          <Route path="/users/:id" element={<ProtectedRoute><DetailPage /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}