import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import type { AgentNodeData } from '../types';
import { MODELS } from '../types';

export function AgentNode({ data }: NodeProps<Node<AgentNodeData>>) {
  const stats = MODELS[data.variant];

  let glowClass = 'neon-claude';
  let accentColor = 'var(--color-claude)';
  if (stats.family === 'ChatGPT') { glowClass = 'neon-chatgpt'; accentColor = 'var(--color-chatgpt)'; }
  if (stats.family === 'Gemini') { glowClass = 'neon-gemini'; accentColor = 'var(--color-gemini)'; }

  if (data.status === 'lagging') glowClass = 'neon-lagging';

  return (
    <div className={`tech-panel ${glowClass}`} style={{
      padding: '15px',
      width: '220px',
    }}>
      <Handle type="target" position={Position.Left} style={{ background: accentColor, width: '12px', height: '12px', left: '-6px' }} />
      
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', borderBottom: '1px solid var(--panel-border)', paddingBottom: '10px', marginBottom: '10px' }}>
        <div style={{ fontSize: '1.2em', fontWeight: '800', color: accentColor }}>
          {stats.family} {stats.variant}
        </div>
        <div style={{ fontSize: '0.75em', color: 'var(--text-muted)', marginTop: '2px' }}>
          ({stats.specialty})
        </div>
      </div>
      
      <div className="mono" style={{ fontSize: '0.85em', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Token Cost</span>
          <span style={{ color: 'var(--text-main)' }}>${stats.tokenCostPerTick}/t</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Gen Speed</span>
          <span style={{ color: 'var(--text-main)' }}>{stats.speed} LOC/s</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px', paddingTop: '5px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <span style={{ color: 'var(--text-muted)' }}>Output</span>
          <span style={{ color: data.status === 'lagging' ? 'var(--color-warning)' : accentColor, fontWeight: 'bold' }}>
            {data.currentThroughput.toFixed(1)} LOC/s
          </span>
        </div>

        {data.lagAccumulated > 0 && (
          <div style={{ 
            marginTop: '8px', 
            padding: '4px', 
            background: 'rgba(239, 68, 68, 0.1)', 
            border: '1px solid var(--color-warning)', 
            borderRadius: '4px',
            color: 'var(--color-warning)', 
            fontSize: '0.85em', 
            textAlign: 'center',
            fontWeight: 'bold'
          }}>
            ⚠ Lag: {Math.floor(data.lagAccumulated)}
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Right} style={{ background: accentColor, width: '12px', height: '12px', right: '-6px' }} />
    </div>
  );
}
