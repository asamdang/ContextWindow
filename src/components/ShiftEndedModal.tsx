import { useSimulationStore } from '../store/useSimulationStore';
import { useMetaStore } from '../store/useMetaStore';

export function ShiftEndedModal() {
  const { gameStatus, hardFlush, extendContext } = useSimulationStore();
  const { capital, deductCapital } = useMetaStore();

  if (gameStatus !== 'shift_ended') return null;

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(10, 10, 15, 0.9)',
      zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '10px'
    }}>
      <div style={{
        backgroundColor: '#181825', border: '1px solid #f38ba8', borderRadius: '8px',
        padding: '20px', width: '100%', maxWidth: '400px', textAlign: 'center'
      }}>
        <h2 style={{ color: '#f38ba8', marginTop: 0, fontSize: '1.5em' }}>Shift Ended</h2>
        <p style={{ color: '#cdd6f4', fontSize: '0.95em' }}>Context window is full. Choose your tradeoff:</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
          <button 
             onClick={() => { deductCapital(15000); extendContext(); }}
             disabled={capital < 15000}
             style={{ padding: '15px', backgroundColor: capital >= 15000 ? '#89b4fa' : '#45475a', color: '#000', border: 'none', borderRadius: '4px', cursor: capital >= 15000 ? 'pointer' : 'not-allowed', fontWeight: 'bold' }}
          >
            Extend Context<br/>
            <span style={{fontSize: '0.8em', fontWeight: 'normal'}}>(Cost: $15,000)</span>
          </button>

          <button 
             onClick={hardFlush}
             style={{ padding: '15px', backgroundColor: '#f38ba8', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Hard Flush<br/>
            <span style={{fontSize: '0.8em', fontWeight: 'normal'}}>(Lose 15% LOC)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
