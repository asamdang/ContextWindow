import { create } from 'zustand';
import { 
  addEdge, 
  applyNodeChanges,
  applyEdgeChanges,
  type Node, 
  type Edge, 
  type Connection, 
  type OnNodesChange, 
  type OnEdgesChange, 
  type OnConnect,
} from '@xyflow/react';
import type { AgentNodeData } from '../types';

export type AppNode = Node<AgentNodeData>;

interface GraphState {
  nodes: AppNode[];
  edges: Edge[];
  onNodesChange: OnNodesChange<AppNode>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  setNodes: (nodes: AppNode[]) => void;
  setEdges: (edges: Edge[]) => void;
  updateNodeData: (id: string, data: Partial<AgentNodeData>) => void;
}

export const useGraphStore = create<GraphState>((set, get) => ({
  nodes: [],
  edges: [],
  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes) as AppNode[],
    });
  },
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  onConnect: (connection: Connection) => {
    const nodes = get().nodes;
    const sourceNode = nodes.find(n => n.id === connection.source);
    let edgeColor = 'var(--color-gemini)';
    
    if (sourceNode) {
       const variant = sourceNode.data.variant;
       if (['Opus', 'Sonnet'].includes(variant)) edgeColor = 'var(--color-claude)';
       if (['GPT-4o', 'GPT-3.5'].includes(variant)) edgeColor = 'var(--color-chatgpt)';
    }
    
    set({
      edges: addEdge({ 
        ...connection, 
        animated: true,
        style: { stroke: edgeColor, strokeWidth: 3, filter: `drop-shadow(0 0 6px ${edgeColor})` }
      }, get().edges),
    });
  },
  setNodes: (nodes) => set({ nodes }),
  setEdges: (edges) => set({ edges }),
  updateNodeData: (id, data) => {
    set({
      nodes: get().nodes.map((node) => 
        node.id === id 
          ? { ...node, data: { ...node.data, ...data } }
          : node
      )
    });
  }
}));
