import { ReactFlow, Background, Controls } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useGraphStore } from '../store/useGraphStore';
import { AgentNode } from './AgentNode';
import type { ModelVariant } from '../types';
import { v4 as uuidv4 } from 'uuid';

const nodeTypes = {
  agentNode: AgentNode,
};

export function ArchitectureIDE() {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, setNodes } = useGraphStore();

  const addNode = (variant: ModelVariant) => {
    const newNode = {
      id: uuidv4(),
      type: 'agentNode',
      position: { x: Math.random() * 200 + 50, y: Math.random() * 200 + 50 },
      data: {
        variant,
        status: 'idle',
        currentThroughput: 0,
        lagAccumulated: 0,
      },
    };
    setNodes([...nodes, newNode as any]);
  };

  const getBtnClass = (variant: ModelVariant) => {
     if (['Opus', 'Sonnet'].includes(variant)) return 'tech-panel neon-claude';
     if (['GPT-4o', 'GPT-3.5'].includes(variant)) return 'tech-panel neon-chatgpt';
     return 'tech-panel neon-gemini';
  };

  return (
    <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange as any}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes as any}
        fitView
        colorMode="dark"
        panOnScroll={true}
      >
        <Background color="rgba(255,255,255,0.05)" gap={30} size={1} />
        <Controls style={{ bottom: '90px', left: '10px' }} />
      </ReactFlow>
      
      <div style={{ 
        position: 'absolute', 
        bottom: '10px', 
        left: '10px', 
        right: '10px', 
        zIndex: 10, 
        display: 'flex', 
        gap: '15px',
        overflowX: 'auto',
        padding: '10px',
        WebkitOverflowScrolling: 'touch',
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
        border: '1px solid var(--panel-border)'
      }}>
         <div style={{ color: 'var(--text-muted)', fontSize: '0.8em', textTransform: 'uppercase', writingMode: 'vertical-rl', transform: 'rotate(180deg)', textAlign: 'center', paddingRight: '5px' }}>
           Agent Roster
         </div>
         {(['Opus', 'Sonnet', 'GPT-4o', 'GPT-3.5', 'Advanced', 'Flash'] as ModelVariant[]).map(v => (
           <button 
             key={v}
             className={getBtnClass(v)}
             style={{ flexShrink: 0, padding: '10px 20px', fontSize: '0.9em', whiteSpace: 'nowrap', borderStyle: 'solid' }} 
             onClick={() => addNode(v)}
           >
             + {v}
           </button>
         ))}
      </div>
    </div>
  );
}
