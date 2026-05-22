import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import IncidenciaCard from '../components/IncidenciaCard';
import { FiFilter, FiSearch, FiPlus } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const Incidencias = () => {
  const [incidencias, setIncidencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();
  
  // Filters
  const [estado, setEstado] = useState('');
  const [tipo, setTipo] = useState('');
  const [prioridad, setPrioridad] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchIncidencias = async () => {
    setLoading(true);
    try {
      // Create query params based on selected filters
      const params = new URLSearchParams();
      if (estado) params.append('estado', estado);
      if (tipo) params.append('tipo', tipo);
      if (prioridad) params.append('prioridad', prioridad);
      
      const { data } = await api.get(`/incidencias?${params.toString()}`);
      setIncidencias(data);
    } catch (error) {
      toast.error('Error al cargar las incidencias');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidencias();
  }, [estado, tipo, prioridad]);

  // Client-side text search
  const filteredIncidencias = incidencias.filter(inc => 
    inc.titulo.toLowerCase().includes(searchTerm.toLowerCase()) || 
    inc.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inc.creadorNombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <h1 className="gradient-text" style={{ fontSize: '2rem', margin: 0 }}>Incidencias TIC</h1>
        
        <Link to="/incidencias/nueva" className="btn-primary">
          <FiPlus /> Nueva Incidencia
        </Link>
      </div>

      {/* Filters Bar */}
      <div className="glass-panel" style={{ padding: '20px', marginBottom: '24px', display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
          <FiFilter /> <span style={{ fontWeight: 500 }}>Filtros:</span>
        </div>
        
        <select 
          className="form-input" 
          style={{ width: 'auto', minWidth: '150px' }}
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
        >
          <option value="">Todos los estados</option>
          <option value="ABIERTA">Abierta</option>
          <option value="EN_PROCESO">En Proceso</option>
          <option value="RESUELTA">Resuelta</option>
          <option value="CERRADA">Cerrada</option>
        </select>

        <select 
          className="form-input" 
          style={{ width: 'auto', minWidth: '150px' }}
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="">Todos los tipos</option>
          <option value="EQUIPO">Equipo</option>
          <option value="AULA">Aula</option>
          <option value="RED">Red</option>
        </select>

        <select 
          className="form-input" 
          style={{ width: 'auto', minWidth: '150px' }}
          value={prioridad}
          onChange={(e) => setPrioridad(e.target.value)}
        >
          <option value="">Todas las prioridades</option>
          <option value="BAJA">Baja</option>
          <option value="MEDIA">Media</option>
          <option value="ALTA">Alta</option>
          <option value="CRITICA">Crítica</option>
        </select>

        <div style={{ flex: 1, minWidth: '200px', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
            <FiSearch />
          </div>
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '40px' }}
            placeholder="Buscar por título, descripción o usuario..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="loading-container" style={{ height: '300px' }}><div className="spinner"></div></div>
      ) : filteredIncidencias.length === 0 ? (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
          <h3 style={{ color: 'var(--text-muted)' }}>No se encontraron incidencias</h3>
          <p>Intenta ajustar los filtros de búsqueda.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '20px' }}>
          {filteredIncidencias.map(incidencia => (
            <IncidenciaCard key={incidencia.id} incidencia={incidencia} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Incidencias;
