import { ArchitectureIDE } from './components/ArchitectureIDE';
import { HUD } from './components/HUD';
import { KanbanBoard } from './components/KanbanBoard';
import { ShiftEndedModal } from './components/ShiftEndedModal';
import { UpgradesMenu } from './components/UpgradesMenu';
import { TerminalNotification } from './components/TerminalNotification';
import { useGameLoop } from './hooks/useGameLoop';

function App() {
  useGameLoop();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw', backgroundColor: '#0a0a0f', color: '#cdd6f4', fontFamily: 'monospace' }}>
      <HUD />
      <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <h2 style={{ margin: '0 0 10px 0', color: '#89b4fa' }}>Architecture IDE</h2>
        <ArchitectureIDE />
        <UpgradesMenu />
      </div>
      <KanbanBoard />
      <ShiftEndedModal />
      <TerminalNotification />
    </div>
  );
}

export default App;
