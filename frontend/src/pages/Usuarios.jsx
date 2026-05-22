import { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiTrash2, FiUserCheck, FiUserX, FiShield } from 'react-icons/fi';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsuarios = async () => {
    try {
      const { data } = await api.get('/usuarios');
      setUsuarios(data);
    } catch (error) {
      toast.error('Error al cargar los usuarios');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  const toggleActivo = async (usuario) => {
    try {
      await api.put(`/usuarios/${usuario.id}`, { activo: !usuario.activo });
      toast.success(`Usuario ${!usuario.activo ? 'activado' : 'desactivado'}`);
      fetchUsuarios();
    } catch (error) {
      toast.error('Error al cambiar el estado del usuario');
    }
  };

  const deleteUsuario = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      try {
        await api.delete(`/usuarios/${id}`);
        toast.success('Usuario eliminado');
        fetchUsuarios();
      } catch (error) {
        toast.error('Error al eliminar el usuario');
      }
    }
  };

  if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 className="gradient-text" style={{ fontSize: '2rem', margin: 0 }}>Gestión de Usuarios</h1>
        <div className="badge badge-RESUELTA">Total: {usuarios.length}</div>
      </div>

      <div className="glass-panel" style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Nombre Completo</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Detalles</th>
              <th>Registro</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map(user => (
              <tr key={user.id}>
                <td>
                  <div style={{ fontWeight: 500, color: 'var(--text-main)' }}>
                    {user.nombre} {user.apellidos}
                  </div>
                </td>
                <td>{user.email}</td>
                <td>
                  <span className="badge" style={{ 
                    background: user.rol === 'ADMIN' ? 'rgba(239, 68, 68, 0.15)' : 
                                user.rol === 'PROFESOR' ? 'rgba(59, 130, 246, 0.15)' : 
                                'rgba(16, 185, 129, 0.15)',
                    color: user.rol === 'ADMIN' ? '#ef4444' : 
                           user.rol === 'PROFESOR' ? '#60a5fa' : 
                           '#34d399'
                  }}>
                    {user.rol === 'ADMIN' && <FiShield style={{ marginRight: '4px' }}/>}
                    {user.rol}
                  </span>
                </td>
                <td>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {user.departamento || user.curso || '-'}
                  </span>
                </td>
                <td>
                  <span style={{ fontSize: '0.85rem' }}>
                    {format(new Date(user.fechaCreacion), "dd/MM/yyyy", { locale: es })}
                  </span>
                </td>
                <td>
                  {user.activo ? (
                    <span style={{ color: '#34d399', display: 'flex', alignItems: 'center', gap: '4px' }}><FiUserCheck /> Activo</span>
                  ) : (
                    <span style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px' }}><FiUserX /> Inactivo</span>
                  )}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button 
                      onClick={() => toggleActivo(user)}
                      className="btn-secondary" 
                      style={{ padding: '6px', fontSize: '1rem', color: user.activo ? '#f59e0b' : '#34d399' }}
                      title={user.activo ? 'Desactivar' : 'Activar'}
                    >
                      {user.activo ? <FiUserX /> : <FiUserCheck />}
                    </button>
                    {user.rol !== 'ADMIN' && (
                      <button 
                        onClick={() => deleteUsuario(user.id)}
                        className="btn-danger" 
                        style={{ padding: '6px', fontSize: '1rem' }}
                        title="Eliminar"
                      >
                        <FiTrash2 />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Usuarios;
