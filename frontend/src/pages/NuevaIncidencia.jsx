import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiSave, FiX } from 'react-icons/fi';

const NuevaIncidencia = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    tipo: 'EQUIPO',
    prioridad: 'MEDIA',
    ubicacion: '',
    equipoAfectado: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/incidencias', formData);
      toast.success('Incidencia creada correctamente');
      navigate('/incidencias');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al crear la incidencia');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '32px' }}>Nueva Incidencia</h1>

      <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '32px' }}>
        <div className="input-group">
          <label>Título breve *</label>
          <input
            type="text"
            name="titulo"
            className="form-input"
            value={formData.titulo}
            onChange={handleChange}
            placeholder="Ej: Proyector no enciende"
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="input-group">
            <label>Tipo *</label>
            <select name="tipo" className="form-input" value={formData.tipo} onChange={handleChange} required>
              <option value="EQUIPO">Equipo Informático</option>
              <option value="AULA">Infraestructura de Aula</option>
              <option value="RED">Conectividad / Red</option>
            </select>
          </div>

          <div className="input-group">
            <label>Prioridad *</label>
            <select name="prioridad" className="form-input" value={formData.prioridad} onChange={handleChange} required>
              <option value="BAJA">Baja - No afecta al desarrollo normal</option>
              <option value="MEDIA">Media - Afecta parcialmente</option>
              <option value="ALTA">Alta - Impide dar clase</option>
              <option value="CRITICA">Crítica - Afecta a todo el centro</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <div className="input-group">
            <label>Ubicación *</label>
            <input
              type="text"
              name="ubicacion"
              className="form-input"
              value={formData.ubicacion}
              onChange={handleChange}
              placeholder="Ej: Aula 1.4"
              required
            />
          </div>

          <div className="input-group">
            <label>Equipo Afectado (Opcional)</label>
            <input
              type="text"
              name="equipoAfectado"
              className="form-input"
              value={formData.equipoAfectado}
              onChange={handleChange}
              placeholder="Ej: PC-PROFE-01"
            />
          </div>
        </div>

        <div className="input-group">
          <label>Descripción detallada *</label>
          <textarea
            name="descripcion"
            className="form-input"
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Describe el problema con el mayor detalle posible..."
            required
            rows="5"
          ></textarea>
        </div>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end', marginTop: '32px' }}>
          <button type="button" className="btn-secondary" onClick={() => navigate('/incidencias')}>
            <FiX /> Cancelar
          </button>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div> : <><FiSave /> Crear Incidencia</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default NuevaIncidencia;
