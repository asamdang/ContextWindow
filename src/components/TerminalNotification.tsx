import { useSimulationStore } from '../store/useSimulationStore';

export function TerminalNotification() {
  const { notifications, removeNotification } = useSimulationStore();

  if (notifications.length === 0) return null;

  return (
    <div style={{
      position: 'absolute',
      bottom: '100px',
      right: '20px',
      zIndex: 1000,
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      maxWidth: '350px'
    }}>
      {notifications.map(notif => {
        let borderColor = 'var(--panel-border)';
        let bgColor = 'var(--panel-bg)';
        let titleColor = 'var(--text-main)';
        
        if (notif.type === 'error') {
          borderColor = 'var(--color-warning)';
          bgColor = 'rgba(239, 68, 68, 0.15)';
          titleColor = 'var(--color-warning)';
        } else if (notif.type === 'warning') {
          borderColor = 'var(--color-yellow)';
          bgColor = 'rgba(234, 179, 8, 0.15)';
          titleColor = 'var(--color-yellow)';
        } else if (notif.type === 'info') {
          borderColor = 'var(--color-chatgpt)';
          bgColor = 'rgba(34, 197, 94, 0.15)';
          titleColor = 'var(--color-chatgpt)';
        }

        return (
          <div key={notif.id} className="tech-panel mono" style={{
            borderLeft: `4px solid ${borderColor}`,
            backgroundColor: bgColor,
            padding: '15px',
            position: 'relative'
          }}>
            <button 
              onClick={() => removeNotification(notif.id)}
              style={{ position: 'absolute', top: '5px', right: '5px', background: 'transparent', border: 'none', color: titleColor, padding: '2px 5px' }}
            >
              ✕
            </button>
            <div style={{ color: titleColor, fontWeight: 'bold', marginBottom: '5px', fontSize: '1.1em' }}>
              {notif.type === 'error' ? '[URGENT] ' : '>_ '}
              {notif.title}
            </div>
            <div style={{ color: 'var(--text-main)', fontSize: '0.9em', lineHeight: '1.4' }}>
              {notif.message}
            </div>
          </div>
        );
      })}
    </div>
  );
}
