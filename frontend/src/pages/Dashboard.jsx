import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import StatsCard from '../components/StatsCard';
import IncidenciaCard from '../components/IncidenciaCard';
import { FiList, FiAlertCircle, FiClock, FiCheckCircle, FiArchive } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/dashboard/stats');
      setStats(data);
    } catch (error) {
      toast.error('Error al cargar estadísticas');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading-container"><div className="spinner"></div></div>;
  }

  return (
    <div>
      <div style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '8px' }}>Hola, {user?.nombre}</h1>
          <p style={{ color: 'var(--text-muted)' }}>Aquí tienes un resumen del estado de las incidencias TIC.</p>
        </div>
        <Link to="/incidencias/nueva" className="btn-primary">
          + Nueva Incidencia
        </Link>
      </div>

      <div className="dashboard-grid">
        <StatsCard 
          title="Total Incidencias" 
          value={stats?.totalIncidencias || 0} 
          icon={<FiList size={28} />} 
          gradient="linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
        />
        <StatsCard 
          title="Abiertas" 
          value={stats?.abiertas || 0} 
          icon={<FiAlertCircle size={28} />} 
          gradient="linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)"
        />
        <StatsCard 
          title="En Proceso" 
          value={stats?.enProceso || 0} 
          icon={<FiClock size={28} />} 
          gradient="linear-gradient(135deg, #f59e0b 0%, #d97706 100%)"
        />
        <StatsCard 
          title="Resueltas/Cerradas" 
          value={(stats?.resueltas || 0) + (stats?.cerradas || 0)} 
          icon={<FiCheckCircle size={28} />} 
          gradient="linear-gradient(135deg, #10b981 0%, #059669 100%)"
        />
      </div>

      {/* Simple CSS Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '24px' }}>Por Tipo</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {Object.entries(stats?.porTipo || {}).map(([tipo, count]) => {
              const max = Math.max(...Object.values(stats?.porTipo || {a: 1}));
              const percentage = max > 0 ? (count / max) * 100 : 0;
              return (
                <div key={tipo}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                    <span>{tipo}</span>
                    <span style={{ fontWeight: 'bold' }}>{count}</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${percentage}%`, 
                      height: '100%', 
                      background: tipo === 'EQUIPO' ? '#60a5fa' : tipo === 'AULA' ? '#34d399' : '#f472b6',
                      borderRadius: '4px',
                      transition: 'width 1s ease-out'
                    }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '24px' }}>Por Prioridad</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {Object.entries(stats?.porPrioridad || {}).map(([prioridad, count]) => {
              const max = Math.max(...Object.values(stats?.porPrioridad || {a: 1}));
              const percentage = max > 0 ? (count / max) * 100 : 0;
              
              let color = '#10b981'; // BAJA
              if (prioridad === 'MEDIA') color = '#f59e0b';
              if (prioridad === 'ALTA') color = '#ef4444';
              if (prioridad === 'CRITICA') color = '#dc2626';

              return (
                <div key={prioridad}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                    <span>{prioridad}</span>
                    <span style={{ fontWeight: 'bold' }}>{count}</span>
                  </div>
                  <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${percentage}%`, 
                      height: '100%', 
                      background: color,
                      borderRadius: '4px',
                      transition: 'width 1s ease-out'
                    }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ margin: 0 }}>Incidencias Recientes</h3>
          <Link to="/incidencias" style={{ color: 'var(--primary-color)', textDecoration: 'none', fontSize: '0.9rem' }}>Ver todas</Link>
        </div>
        
        {stats?.recientes?.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No hay incidencias registradas.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {stats?.recientes?.slice(0, 5).map(incidencia => (
              <IncidenciaCard key={incidencia.id} incidencia={incidencia} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
