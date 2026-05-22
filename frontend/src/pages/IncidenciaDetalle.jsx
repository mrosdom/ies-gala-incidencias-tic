import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StatusBadge, PriorityBadge, TypeIcon } from '../components/UI';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiEdit2, FiTrash2, FiMessageSquare, FiSend } from 'react-icons/fi';

const IncidenciaDetalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  
  const [incidencia, setIncidencia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [nuevoComentario, setNuevoComentario] = useState('');
  const [sendingComentario, setSendingComentario] = useState(false);

  useEffect(() => {
    fetchIncidencia();
  }, [id]);

  const fetchIncidencia = async () => {
    try {
      const { data } = await api.get(`/incidencias/${id}`);
      setIncidencia(data);
    } catch (error) {
      toast.error('Error al cargar la incidencia');
      navigate('/incidencias');
    } finally {
      setLoading(false);
    }
  };

  const handleEstadoChange = async (e) => {
    try {
      await api.patch(`/incidencias/${id}/estado`, { estado: e.target.value });
      toast.success('Estado actualizado');
      fetchIncidencia();
    } catch (error) {
      toast.error('Error al cambiar el estado');
    }
  };

  const handlePrioridadChange = async (e) => {
    try {
      await api.patch(`/incidencias/${id}/prioridad`, { prioridad: e.target.value });
      toast.success('Prioridad actualizada');
      fetchIncidencia();
    } catch (error) {
      toast.error('Error al cambiar la prioridad');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta incidencia? Esta acción no se puede deshacer.')) {
      try {
        await api.delete(`/incidencias/${id}`);
        toast.success('Incidencia eliminada');
        navigate('/incidencias');
      } catch (error) {
        toast.error('Error al eliminar la incidencia');
      }
    }
  };

  const submitComentario = async (e) => {
    e.preventDefault();
    if (!nuevoComentario.trim()) return;

    setSendingComentario(true);
    try {
      await api.post(`/incidencias/${id}/comentarios`, { texto: nuevoComentario });
      setNuevoComentario('');
      fetchIncidencia();
      toast.success('Comentario añadido');
    } catch (error) {
      toast.error('Error al enviar el comentario');
    } finally {
      setSendingComentario(false);
    }
  };

  if (loading) return <div className="loading-container"><div className="spinner"></div></div>;
  if (!incidencia) return null;

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return format(new Date(dateString), "d 'de' MMMM, yyyy - HH:mm", { locale: es });
  };

  const canEdit = isAdmin || user.id === incidencia.creadorId;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate('/incidencias')} 
        style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px', fontFamily: 'Inter' }}
      >
        <FiArrowLeft /> Volver a la lista
      </button>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ padding: '16px', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
            <TypeIcon type={incidencia.tipo} size={32} />
          </div>
          <div>
            <h1 className="gradient-text" style={{ fontSize: '2rem', margin: '0 0 8px 0' }}>{incidencia.titulo}</h1>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ color: 'var(--text-muted)' }}>ID: {incidencia.id.substring(0, 8)}</span>
              <span>•</span>
              <span style={{ color: 'var(--text-main)' }}>{incidencia.creadorNombre}</span>
              <span>•</span>
              <span style={{ color: 'var(--text-muted)' }}>{formatDate(incidencia.fechaCreacion)}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          {canEdit && (
            <Link to={`/incidencias/${id}/editar`} className="btn-secondary">
              <FiEdit2 /> Editar
            </Link>
          )}
          {isAdmin && (
            <button onClick={handleDelete} className="btn-danger">
              <FiTrash2 /> Eliminar
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        {/* Main Content Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '16px', color: 'var(--text-main)', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              Descripción
            </h3>
            <p style={{ color: 'var(--text-main)', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>
              {incidencia.descripcion}
            </p>
          </div>

          <div className="glass-panel" style={{ padding: '32px' }}>
            <h3 style={{ marginBottom: '24px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FiMessageSquare /> Comentarios ({incidencia.comentarios.length})
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
              {incidencia.comentarios.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No hay comentarios aún.</p>
              ) : (
                incidencia.comentarios.map(com => (
                  <div key={com.id} style={{ background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontWeight: 600, color: 'var(--primary-color)' }}>{com.autorNombre}</span>
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{formatDate(com.fecha)}</span>
                    </div>
                    <p style={{ margin: 0, color: 'var(--text-main)', whiteSpace: 'pre-wrap' }}>{com.texto}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={submitComentario} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <textarea
                className="form-input"
                placeholder="Escribe un comentario..."
                value={nuevoComentario}
                onChange={(e) => setNuevoComentario(e.target.value)}
                required
                rows="3"
              ></textarea>
              <button 
                type="submit" 
                className="btn-primary" 
                style={{ alignSelf: 'flex-end' }}
                disabled={sendingComentario || !nuevoComentario.trim()}
              >
                {sendingComentario ? 'Enviando...' : <><FiSend /> Enviar</>}
              </button>
            </form>
          </div>
        </div>

        {/* Sidebar Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ margin: '0 0 20px 0', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
              Detalles
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Estado</label>
                {isAdmin ? (
                  <select 
                    className="form-input" 
                    value={incidencia.estado} 
                    onChange={handleEstadoChange}
                    style={{ background: 'var(--bg-main)' }}
                  >
                    <option value="ABIERTA">Abierta</option>
                    <option value="EN_PROCESO">En Proceso</option>
                    <option value="RESUELTA">Resuelta</option>
                    <option value="CERRADA">Cerrada</option>
                  </select>
                ) : (
                  <StatusBadge status={incidencia.estado} />
                )}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Prioridad</label>
                {isAdmin ? (
                  <select 
                    className="form-input" 
                    value={incidencia.prioridad} 
                    onChange={handlePrioridadChange}
                    style={{ background: 'var(--bg-main)' }}
                  >
                    <option value="BAJA">Baja</option>
                    <option value="MEDIA">Media</option>
                    <option value="ALTA">Alta</option>
                    <option value="CRITICA">Crítica</option>
                  </select>
                ) : (
                  <PriorityBadge priority={incidencia.prioridad} />
                )}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Tipo</label>
                <div style={{ color: 'var(--text-main)', fontWeight: 500 }}>{incidencia.tipo}</div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Ubicación</label>
                <div style={{ color: 'var(--text-main)' }}>{incidencia.ubicacion}</div>
              </div>

              {incidencia.equipoAfectado && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Equipo Afectado</label>
                  <div style={{ color: 'var(--text-main)', fontFamily: 'monospace', background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: '4px', display: 'inline-block' }}>
                    {incidencia.equipoAfectado}
                  </div>
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Última actualización</label>
                <div style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>{formatDate(incidencia.fechaActualizacion)}</div>
              </div>

              {incidencia.fechaResolucion && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Fecha de resolución</label>
                  <div style={{ color: '#34d399', fontSize: '0.9rem', fontWeight: 500 }}>{formatDate(incidencia.fechaResolucion)}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidenciaDetalle;
