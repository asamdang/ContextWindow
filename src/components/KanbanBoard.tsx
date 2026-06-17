import { useMetaStore } from '../store/useMetaStore';
import { useSimulationStore } from '../store/useSimulationStore';
import type { Ticket } from '../types';

const SAMPLE_TICKETS: Ticket[] = [
  { id: '1', title: 'Refactor Legacy Billing', targetLOC: 5000, techStack: 'Legacy C++ / C#', reward: 20000 },
  { id: '2', title: 'Data Pipeline Overhaul', targetLOC: 12000, techStack: 'Python / Data Science', reward: 45000 },
  { id: '3', title: 'Build New Dashboard', targetLOC: 8000, techStack: 'Frontend React / UI', reward: 30000 },
];

export function KanbanBoard() {
  const { currentTicket, setTicket } = useMetaStore();
  const { startBossBattle, addNotification } = useSimulationStore();

  if (currentTicket) return null;

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(10, 10, 15, 0.9)',
      zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '10px'
    }}>
      <div style={{
        backgroundColor: '#181825', border: '1px solid #313244', borderRadius: '8px',
        padding: '20px', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto'
      }}>
        <h2 style={{ color: '#a6e3a1', marginTop: 0, borderBottom: '1px solid #313244', paddingBottom: '10px', fontSize: '1.5em' }}>
          Select a Ticket
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
          {SAMPLE_TICKETS.map(ticket => (
            <div key={ticket.id} style={{
              border: '1px solid #313244', borderRadius: '6px', padding: '15px',
              display: 'flex', flexDirection: 'column', gap: '10px'
            }}>
              <div>
                <h3 style={{ margin: '0 0 5px 0', color: '#cdd6f4', fontSize: '1.2em' }}>{ticket.title}</h3>
                <div style={{ color: '#bac2de', fontSize: '0.9em' }}>
                  Stack: {ticket.techStack}<br/>Target: {ticket.targetLOC} LOC
                </div>
                <div style={{ color: '#f9e2af', fontSize: '0.9em', marginTop: '5px', fontWeight: 'bold' }}>
                  Reward: ${ticket.reward.toLocaleString()}
                </div>
              </div>
              <button 
                onClick={() => {
                   if (Math.random() < 0.2) {
                     // 20% Boss Battle chance
                     const bossTicket: Ticket = {
                        id: 'BOSS_1',
                        title: 'SYSTEM ALERT: CORE LEGACY SYSTEM FAILURE',
                        targetLOC: 15000,
                        techStack: 'Legacy C++ / C#',
                        reward: 100000
                     };
                     setTicket(bossTicket);
                     startBossBattle(bossTicket);
                     addNotification(
                       'SYSTEM FAILURE DETECTED',
                       'EMERGENCY 1-HOUR HOTFIX INITIATED. Legacy modifiers active.',
                       'error'
                     );
                   } else {
                     setTicket(ticket);
                   }
                }}
                style={{ padding: '10px', backgroundColor: '#a6e3a1', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', width: '100%' }}
              >
                Accept Ticket
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
