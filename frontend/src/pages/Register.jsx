import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiMail, FiLock, FiUserPlus, FiBriefcase, FiBook } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Register = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    password: '',
    rol: 'ALUMNO', // Default
    departamento: '',
    curso: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const result = await register(formData);
    
    if (result.success) {
      toast.success('Registro exitoso');
      navigate('/');
    } else {
      toast.error(result.error);
    }
    
    setIsLoading(false);
  };

  return (
    <div className="auth-container">
      <div className="glass-panel auth-card" style={{ maxWidth: '600px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 className="gradient-text" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Crear Cuenta</h2>
          <p style={{ color: 'var(--text-muted)' }}>Regístrate para reportar incidencias TIC</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div className="input-group">
              <label>Nombre</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                  <FiUser />
                </div>
                <input
                  type="text"
                  name="nombre"
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Apellidos</label>
              <input
                type="text"
                name="apellidos"
                className="form-input"
                value={formData.apellidos}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Email</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <FiMail />
              </div>
              <input
                type="email"
                name="email"
                className="form-input"
                style={{ paddingLeft: '40px' }}
                placeholder="nombre@iesgala.es"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Contraseña</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                <FiLock />
              </div>
              <input
                type="password"
                name="password"
                className="form-input"
                style={{ paddingLeft: '40px' }}
                placeholder="Mínimo 6 caracteres"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>
          </div>

          <div className="input-group">
            <label>Soy...</label>
            <select name="rol" className="form-input" value={formData.rol} onChange={handleChange}>
              <option value="ALUMNO">Alumno</option>
              <option value="PROFESOR">Profesor</option>
            </select>
          </div>

          {formData.rol === 'PROFESOR' && (
            <div className="input-group">
              <label>Departamento</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                  <FiBriefcase />
                </div>
                <input
                  type="text"
                  name="departamento"
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  placeholder="Ej. Informática"
                  value={formData.departamento}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          )}

          {formData.rol === 'ALUMNO' && (
            <div className="input-group">
              <label>Curso</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                  <FiBook />
                </div>
                <input
                  type="text"
                  name="curso"
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  placeholder="Ej. 2º DAW"
                  value={formData.curso}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', marginTop: '16px', padding: '14px' }}
            disabled={isLoading}
          >
            {isLoading ? <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div> : <><FiUserPlus /> Registrarse</>}
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.9rem' }}>
          <span style={{ color: 'var(--text-muted)' }}>¿Ya tienes cuenta? </span>
          <Link to="/login" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontWeight: 500 }}>
            Inicia sesión
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
