import { useEffect } from 'react';
import { useSimulationStore } from '../store/useSimulationStore';
import { useMetaStore } from '../store/useMetaStore';
import { useGraphStore } from '../store/useGraphStore';
import { MODELS } from '../types';

export const useGameLoop = () => {
  useEffect(() => {
    let lastTime = performance.now();
    
    const interval = setInterval(() => {
      const currentTime = performance.now();
      const dt = currentTime - lastTime;
      lastTime = currentTime;

      const simState = useSimulationStore.getState();
      const metaState = useMetaStore.getState();
      const graphState = useGraphStore.getState();

      if (!simState.isRunning || simState.gameStatus !== 'running') return;

      // 1. Tick simulation timer
      useSimulationStore.getState().tick(dt);

      // 2. Check end of shift
      if (useSimulationStore.getState().shiftTimer <= 0) {
        useSimulationStore.getState().pauseSprint();
        useSimulationStore.getState().setGameStatus('shift_ended');
        return;
      }

      // 3. Process Graph throughput and Capital drain
      const nodes = graphState.nodes;
      const edges = graphState.edges;
      const tickRate = dt / 1000; 
      
      let totalTickCost = 0;
      let totalLOCGenerated = 0;
      let averageQuality = 0;
      let matchingStackCount = 0;
      let totalLagAccumulated = 0;

      const nodeOutputs = new Map<string, number>();
      
      if (nodes.length > 0) {
        let qualitySum = 0;
        nodes.forEach(n => {
           const stats = MODELS[n.data.variant];
           qualitySum += stats.quality;
           if (metaState.currentTicket && stats.specialty === metaState.currentTicket.techStack) {
             matchingStackCount++;
           }
           totalLagAccumulated += (n.data.lagAccumulated || 0);
        });
        averageQuality = qualitySum / nodes.length;
      }

      nodes.forEach(node => {
        const stats = MODELS[node.data.variant];
        
        let cost = stats.tokenCostPerTick * tickRate;
        if (metaState.upgrades.promptIntern && stats.tokenCostPerTick > 5) {
          cost *= 0.9;
        }
        totalTickCost += cost;

        let speed = stats.speed;
        if (metaState.upgrades.espressoMachine) {
          speed *= 1.2;
        }

        if (metaState.currentTicket && stats.specialty === metaState.currentTicket.techStack) {
          speed *= 1.2;
        }

        if (simState.bossBattleActive) {
          speed *= 0.8; // Legacy code debuff
        }

        const locCap = speed * tickRate;
        nodeOutputs.set(node.id, locCap);
      });

      nodes.forEach(node => {
        const inputEdges = edges.filter(e => e.target === node.id);
        const outputEdges = edges.filter(e => e.source === node.id);
        
        let actualThroughput = nodeOutputs.get(node.id) || 0;
        let newStatus: 'idle' | 'generating' | 'lagging' = 'generating';
        
        if (inputEdges.length > 0) {
          let totalIncoming = 0;
          inputEdges.forEach(e => {
             totalIncoming += (nodeOutputs.get(e.source) || 0);
          });
          
          if (actualThroughput > totalIncoming) {
            actualThroughput = totalIncoming; 
            newStatus = 'idle';
          } else if (totalIncoming > actualThroughput) {
            if (!metaState.upgrades.cloudflareVIP) {
              const lagAdded = totalIncoming - actualThroughput;
              graphState.updateNodeData(node.id, { 
                lagAccumulated: (node.data.lagAccumulated || 0) + lagAdded,
              });
              newStatus = 'lagging';
            }
          }
        }
        
        nodeOutputs.set(node.id, actualThroughput);
        
        graphState.updateNodeData(node.id, { 
          currentThroughput: actualThroughput / tickRate,
          status: newStatus
        });
        
        if (outputEdges.length === 0) {
          totalLOCGenerated += actualThroughput;
        }
      });

      useMetaStore.getState().deductCapital(totalTickCost);
      if (useMetaStore.getState().capital <= 0) {
         useSimulationStore.getState().setGameStatus('gameover');
      }

      useSimulationStore.getState().addLOC(totalLOCGenerated);
      
      if (metaState.currentTicket && useSimulationStore.getState().totalLOC >= metaState.currentTicket.targetLOC) {
        const passRate = averageQuality * 100;
        const stackBonus = matchingStackCount > 0 ? 20 : 0;
        const lagPenalty = Math.floor(totalLagAccumulated / 10);
        
        const totalPassChance = Math.min(100, Math.max(0, passRate + stackBonus - lagPenalty));
        const riskOfFailure = 100 - totalPassChance;

        const roll = Math.random() * 100;
        if (roll < riskOfFailure) {
           // Failed Code Review
           const penalty = Math.floor(metaState.currentTicket.targetLOC * 0.25);
           useSimulationStore.getState().addNotification(
             'CODE REVIEW FAILED', 
             `-${penalty} LOC Rejected due to Risk (${Math.floor(riskOfFailure)}%).`,
             'error'
           );
           useSimulationStore.getState().addLOC(-penalty);
        } else {
           // Victory
           useSimulationStore.getState().setGameStatus('victory');
           useMetaStore.getState().addCapital(metaState.currentTicket.reward);
           useSimulationStore.getState().addNotification(
             'SPRINT COMPLETE',
             `Ticket approved! +$${metaState.currentTicket.reward.toLocaleString()} added to Capital.`,
             'info'
           );
        }
      }

    }, 100);

    return () => clearInterval(interval);
  }, []);
};
