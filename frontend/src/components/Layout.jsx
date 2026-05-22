import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FiHome, 
  FiList, 
  FiUsers, 
  FiUser, 
  FiLogOut, 
  FiMenu, 
  FiX 
} from 'react-icons/fi';

const Navbar = ({ toggleSidebar }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar" style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      background: 'var(--bg-card)',
      backdropFilter: 'var(--glass-blur)',
      borderBottom: '1px solid var(--border-color)',
      padding: '16px 24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={toggleSidebar}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: 'var(--text-main)', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <FiMenu size={24} />
        </button>
        <h2 className="gradient-text" style={{ margin: 0, fontSize: '1.2rem' }}>IES Antonio Gala</h2>
      </div>

      <div style={{ position: 'relative' }}>
        <button 
          onClick={() => setShowDropdown(!showDropdown)}
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-main)',
            padding: '8px 16px',
            borderRadius: '20px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: 'Inter',
            fontWeight: 500
          }}
        >
          <FiUser />
          {user?.nombre}
        </button>

        {showDropdown && (
          <div style={{
            position: 'absolute',
            top: '120%',
            right: 0,
            background: 'var(--bg-card)',
            backdropFilter: 'var(--glass-blur)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-subtle)',
            minWidth: '150px',
            overflow: 'hidden'
          }}>
            <Link 
              to="/perfil" 
              style={{
                display: 'block',
                padding: '12px 16px',
                color: 'var(--text-main)',
                textDecoration: 'none',
                borderBottom: '1px solid var(--border-color)',
                transition: 'background 0.2s'
              }}
              onClick={() => setShowDropdown(false)}
            >
              Mi Perfil
            </Link>
            <button 
              onClick={handleLogout}
              style={{
                width: '100%',
                textAlign: 'left',
                background: 'none',
                border: 'none',
                padding: '12px 16px',
                color: '#ef4444',
                cursor: 'pointer',
                fontFamily: 'Inter',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <FiLogOut /> Cerrar Sesión
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { isAdmin } = useAuth();
  const location = useLocation();

  const links = [
    { path: '/', label: 'Dashboard', icon: <FiHome /> },
    { path: '/incidencias', label: 'Incidencias', icon: <FiList /> },
  ];

  if (isAdmin) {
    links.push({ path: '/usuarios', label: 'Usuarios', icon: <FiUsers /> });
  }

  return (
    <div style={{
      position: 'fixed',
      left: isOpen ? 0 : '-260px',
      top: 0,
      width: '260px',
      height: '100vh',
      background: 'var(--bg-card)',
      backdropFilter: 'var(--glass-blur)',
      borderRight: '1px solid var(--border-color)',
      transition: 'var(--transition)',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)' }}>
        <h2 style={{ fontSize: '1.2rem', color: 'var(--text-main)', margin: 0 }}>Menú</h2>
        <button onClick={toggleSidebar} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <FiX size={24} />
        </button>
      </div>

      <div style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {links.map((link) => {
          const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path));
          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => {if(window.innerWidth < 768) toggleSidebar()}}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                textDecoration: 'none',
                color: isActive ? '#fff' : 'var(--text-muted)',
                background: isActive ? 'var(--primary-gradient)' : 'transparent',
                borderRadius: '8px',
                transition: 'var(--transition)',
                fontWeight: isActive ? 600 : 500
              }}
            >
              {link.icon}
              {link.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 768);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="layout-container">
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      
      <div className="main-content" style={{ marginLeft: window.innerWidth > 768 && sidebarOpen ? '260px' : 0 }}>
        <Navbar toggleSidebar={toggleSidebar} />
        <main className="page-container">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
