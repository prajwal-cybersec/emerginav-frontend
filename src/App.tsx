import History from './pages/History';
import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import IncidentDispatch from './pages/IncidentDispatch';
import Login from './pages/Login';
import AuthSuccess from './pages/AuthSuccess';
import ProtectedRoute from './components/ProtectedRoute';
import DocumentGuide from './pages/DocumentGuide';
import DocumentDetail from './pages/DocumentDetail';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/auth/success" element={<AuthSuccess />} />
      <Route path="/documents" element={<DocumentGuide />} />
      <Route path="/documents/:id" element={<DocumentDetail />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Landing />
          </ProtectedRoute>
        }
      />
      <Route
        path="/incident/:trackingId"
        element={
          <ProtectedRoute>
            <IncidentDispatch />
          </ProtectedRoute>
        }
      />
      <Route
        path="/history"
        element={
          <ProtectedRoute>
            <History />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;