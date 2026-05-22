import { FiMonitor, FiWifi, FiHome } from 'react-icons/fi';

export const StatusBadge = ({ status }) => {
  return (
    <span className={`badge badge-${status}`}>
      {status.replace('_', ' ')}
    </span>
  );
};

export const PriorityBadge = ({ priority }) => {
  return (
    <span className={`text-prioridad-${priority}`}>
      {priority}
    </span>
  );
};

export const TypeIcon = ({ type, size = 20 }) => {
  switch (type) {
    case 'EQUIPO': return <FiMonitor size={size} color="#60a5fa" />;
    case 'AULA': return <FiHome size={size} color="#34d399" />;
    case 'RED': return <FiWifi size={size} color="#f472b6" />;
    default: return <FiMonitor size={size} />;
  }
};
