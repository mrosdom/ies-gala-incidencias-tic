import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FiSave, FiX } from 'react-icons/fi';

const EditarIncidencia = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    tipo: 'EQUIPO',
    prioridad: 'MEDIA',
    ubicacion: '',
    equipoAfectado: ''
  });

  useEffect(() => {
    const fetchIncidencia = async () => {
      try {
        const { data } = await api.get(`/incidencias/${id}`);
        setFormData({
          titulo: data.titulo,
          descripcion: data.descripcion,
          tipo: data.tipo,
          prioridad: data.prioridad,
          ubicacion: data.ubicacion,
          equipoAfectado: data.equipoAfectado || ''
        });
      } catch (error) {
        toast.error('Error al cargar la incidencia');
        navigate('/incidencias');
      } finally {
        setLoading(false);
      }
    };
    fetchIncidencia();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await api.put(`/incidencias/${id}`, formData);
      toast.success('Incidencia actualizada correctamente');
      navigate(`/incidencias/${id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error al actualizar la incidencia');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loading-container"><div className="spinner"></div></div>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '32px' }}>Editar Incidencia</h1>

      <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '32px' }}>
        <div className="input-group">
          <label>Título breve *</label>
          <input
            type="text"
            name="titulo"
            className="form-input"
            value={formData.titulo}
            onChange={handleChange}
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
            required
            rows="5"
          ></textarea>
        </div>

        <div style={{ display: 'flex', gap: '16px', justifyContent: 'flex-end', marginTop: '32px' }}>
          <button type="button" className="btn-secondary" onClick={() => navigate(`/incidencias/${id}`)}>
            <FiX /> Cancelar
          </button>
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }}></div> : <><FiSave /> Guardar Cambios</>}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditarIncidencia;
