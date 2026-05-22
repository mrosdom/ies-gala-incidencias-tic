import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Incidencias from './pages/Incidencias';
import NuevaIncidencia from './pages/NuevaIncidencia';
import IncidenciaDetalle from './pages/IncidenciaDetalle';
import EditarIncidencia from './pages/EditarIncidencia';
import Usuarios from './pages/Usuarios';
import Perfil from './pages/Perfil';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-bg"></div>
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e1e2a',
              color: '#f0f0f5',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            },
            success: { iconTheme: { primary: '#34d399', secondary: '#1e1e2a' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#1e1e2a' } },
          }}
        />
        <Routes>
          {/* Rutas Públicas */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Rutas Protegidas Generales */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/incidencias" element={<Incidencias />} />
            <Route path="/incidencias/nueva" element={<NuevaIncidencia />} />
            <Route path="/incidencias/:id" element={<IncidenciaDetalle />} />
            <Route path="/incidencias/:id/editar" element={<EditarIncidencia />} />
            <Route path="/perfil" element={<Perfil />} />
          </Route>

          {/* Rutas Protegidas Solo Admin */}
          <Route element={<ProtectedRoute requireAdmin={true} />}>
            <Route path="/usuarios" element={<Usuarios />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
