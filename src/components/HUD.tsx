import { useSimulationStore } from '../store/useSimulationStore';
import { useMetaStore } from '../store/useMetaStore';

export function HUD() {
  const { shiftTimer, totalLOC, gameStatus, isRunning, startSprint, pauseSprint, resetSprint } = useSimulationStore();
  const { capital, currentTicket } = useMetaStore();

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = currentTicket ? Math.min(100, (totalLOC / currentTicket.targetLOC) * 100) : 0;

  return (
    <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px' }}>
        
        <div className="tech-panel" style={{ padding: '15px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8em', textTransform: 'uppercase', letterSpacing: '1px' }}>Capital</div>
          <div className="mono" style={{ color: 'var(--color-chatgpt)', fontSize: '1.5em', fontWeight: 'bold', marginTop: '5px' }}>
            ${Math.floor(capital).toLocaleString()}
          </div>
          <div style={{ color: 'var(--color-warning)', fontSize: '0.8em', marginTop: '5px' }}>
             {isRunning ? '(draining rapidly)' : 'Idle'}
          </div>
        </div>

        <div className="tech-panel" style={{ padding: '15px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8em', textTransform: 'uppercase', letterSpacing: '1px' }}>Shift Timer</div>
          <div className="mono" style={{ color: 'var(--color-gemini)', fontSize: '1.5em', fontWeight: 'bold', marginTop: '5px' }}>
            {formatTime(shiftTimer)}
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8em', marginTop: '5px' }}>
            {gameStatus.toUpperCase()}
          </div>
        </div>

        <div className="tech-panel" style={{ padding: '15px' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8em', textTransform: 'uppercase', letterSpacing: '1px' }}>Current Ticket</div>
          <div style={{ fontSize: '1.1em', fontWeight: 'bold', color: 'var(--text-main)', marginTop: '5px' }}>
            {currentTicket ? currentTicket.title : 'No Ticket Selected'}
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.8em', marginTop: '5px' }}>
            Goal: {currentTicket?.targetLOC.toLocaleString() || 0} LOC, Current: {Math.floor(totalLOC).toLocaleString()} LOC
          </div>
          <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', marginTop: '10px', borderRadius: '2px', overflow: 'hidden' }}>
            <div style={{ width: `${progress}%`, height: '100%', background: 'var(--color-claude)', transition: 'width 0.2s' }}></div>
          </div>
        </div>

      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
         {!isRunning ? (
           <button onClick={startSprint} disabled={!currentTicket || gameStatus === 'gameover' || gameStatus === 'victory' || gameStatus === 'shift_ended'} style={{ borderColor: 'var(--color-chatgpt)', color: 'var(--color-chatgpt)' }}>
             ▶ Start Sprint
           </button>
         ) : (
           <button onClick={pauseSprint} style={{ borderColor: 'var(--color-yellow)', color: 'var(--color-yellow)' }}>⏸ Pause</button>
         )}
         <button onClick={resetSprint}>⟲ Reset</button>
      </div>
    </div>
  );
}
