import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { StatusBadge, PriorityBadge, TypeIcon } from './UI';

const IncidenciaCard = ({ incidencia }) => {
  const formattedDate = format(new Date(incidencia.fechaCreacion), "d MMM yyyy, HH:mm", { locale: es });

  return (
    <div className="glass-panel" style={{ padding: '20px', transition: 'var(--transition)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
            <TypeIcon type={incidencia.tipo} size={24} />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-main)', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {incidencia.titulo}
            </h3>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              {incidencia.ubicacion}
            </span>
          </div>
        </div>
        <StatusBadge status={incidencia.estado} />
      </div>

      <div style={{ flex: 1 }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {incidencia.descripcion}
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{formattedDate}</span>
          <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>
            Por: {incidencia.creadorNombre}
          </span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Prioridad: </span>
            <PriorityBadge priority={incidencia.prioridad} />
          </div>
          <Link to={`/incidencias/${incidencia.id}`} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.9rem' }}>
            Ver Detalle
          </Link>
        </div>
      </div>
    </div>
  );
};

export default IncidenciaCard;
