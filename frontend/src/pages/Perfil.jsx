import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiShield, FiBriefcase, FiBook } from 'react-icons/fi';

const Perfil = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '32px' }}>Mi Perfil</h1>

      <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', paddingBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ 
            width: '80px', 
            height: '80px', 
            borderRadius: '50%', 
            background: 'var(--primary-gradient)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '2rem',
            color: 'white',
            fontWeight: 'bold'
          }}>
            {user.nombre.charAt(0)}{user.apellidos.charAt(0)}
          </div>
          <div>
            <h2 style={{ margin: '0 0 8px 0', color: 'var(--text-main)' }}>{user.nombre} {user.apellidos}</h2>
            <div className="badge" style={{ 
              background: user.rol === 'ADMIN' ? 'rgba(239, 68, 68, 0.15)' : 
                          user.rol === 'PROFESOR' ? 'rgba(59, 130, 246, 0.15)' : 
                          'rgba(16, 185, 129, 0.15)',
              color: user.rol === 'ADMIN' ? '#ef4444' : 
                     user.rol === 'PROFESOR' ? '#60a5fa' : 
                     '#34d399'
            }}>
              {user.rol}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: 'var(--text-muted)', width: '24px' }}><FiUser size={20} /></div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Nombre Completo</div>
              <div style={{ color: 'var(--text-main)', fontWeight: 500 }}>{user.nombre} {user.apellidos}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: 'var(--text-muted)', width: '24px' }}><FiMail size={20} /></div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Email</div>
              <div style={{ color: 'var(--text-main)', fontWeight: 500 }}>{user.email}</div>
            </div>
          </div>

          {user.departamento && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: 'var(--text-muted)', width: '24px' }}><FiBriefcase size={20} /></div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Departamento</div>
                <div style={{ color: 'var(--text-main)', fontWeight: 500 }}>{user.departamento}</div>
              </div>
            </div>
          )}

          {user.curso && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ color: 'var(--text-muted)', width: '24px' }}><FiBook size={20} /></div>
              <div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Curso</div>
                <div style={{ color: 'var(--text-main)', fontWeight: 500 }}>{user.curso}</div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ color: 'var(--text-muted)', width: '24px' }}><FiShield size={20} /></div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Nivel de Acceso</div>
              <div style={{ color: 'var(--text-main)', fontWeight: 500 }}>
                {user.rol === 'ADMIN' ? 'Acceso total al sistema' : 
                 user.rol === 'PROFESOR' ? 'Gestión de incidencias propias' : 
                 'Reporte de incidencias'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perfil;
