const StatsCard = ({ title, value, icon, gradient }) => {
  return (
    <div className="glass-panel" style={{ 
      padding: '24px', 
      display: 'flex', 
      alignItems: 'center', 
      gap: '20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background glow based on gradient */}
      <div style={{
        position: 'absolute',
        top: '-50%',
        right: '-10%',
        width: '100px',
        height: '100px',
        background: gradient || 'var(--primary-gradient)',
        filter: 'blur(40px)',
        opacity: 0.4,
        borderRadius: '50%'
      }}></div>

      <div style={{ 
        width: '56px', 
        height: '56px', 
        borderRadius: '16px', 
        background: gradient || 'var(--primary-gradient)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        color: 'white'
      }}>
        {icon}
      </div>
      <div>
        <h4 style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 500 }}>{title}</h4>
        <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '4px' }}>
          {value}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
