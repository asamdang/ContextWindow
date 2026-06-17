import { useState } from 'react';
import { useMetaStore } from '../store/useMetaStore';

const UPGRADES_LIST = [
  { key: 'vectorDB' as const, name: 'Vector DB Expansion Pack', cost: 20000, desc: 'Extends session window to 6 hours.' },
  { key: 'rubberDuck' as const, name: '"Rubber Duck" Debugging API', cost: 12000, desc: '+15% pass rate for cheap models during Code Reviews.' },
  { key: 'cloudflareVIP' as const, name: 'Cloudflare VIP Routing', cost: 25000, desc: 'Prevents Hallucination Lag from cascading downstream.' },
  { key: 'promptIntern' as const, name: 'Automated Prompt Engineer Intern', cost: 18000, desc: 'Reduces token cost of heavy models by 10%.' },
  { key: 'espressoMachine' as const, name: 'Espresso Machine Hookup', cost: 30000, desc: 'Overclocks processors (+20% speed) but increases meltdown risk.' }
];

export function UpgradesMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { upgrades, capital, purchaseUpgrade } = useMetaStore();

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 10, padding: '8px 12px', backgroundColor: '#cba6f7', color: '#000', fontWeight: 'bold', border: 'none', borderRadius: '4px', fontSize: '0.9em' }}
      >
        SaaS Upgrades
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(10, 10, 15, 0.9)',
          zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '10px'
        }}>
          <div style={{
            backgroundColor: '#181825', border: '1px solid #cba6f7', borderRadius: '8px',
            padding: '20px', width: '100%', maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto', position: 'relative'
          }}>
            <button 
              onClick={() => setIsOpen(false)}
              style={{ position: 'absolute', top: '15px', right: '15px', background: 'transparent', border: 'none', color: '#f38ba8', fontSize: '1.2em', cursor: 'pointer' }}
            >
              ✕
            </button>
            <h2 style={{ color: '#cba6f7', marginTop: 0, borderBottom: '1px solid #313244', paddingBottom: '10px', fontSize: '1.4em', paddingRight: '30px' }}>
              Enterprise SaaS Procurement
            </h2>
            <div style={{ color: '#a6e3a1', marginBottom: '20px', fontWeight: 'bold' }}>Current Budget: ${Math.floor(capital).toLocaleString()}</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {UPGRADES_LIST.map(upg => (
                <div key={upg.key} style={{
                  border: '1px solid #313244', borderRadius: '6px', padding: '15px',
                  display: 'flex', flexDirection: 'column', gap: '10px',
                  opacity: upgrades[upg.key] ? 0.6 : 1
                }}>
                  <div>
                    <h3 style={{ margin: '0 0 5px 0', color: '#cdd6f4', fontSize: '1.1em' }}>{upg.name}</h3>
                    <div style={{ color: '#bac2de', fontSize: '0.9em' }}>{upg.desc}</div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '5px' }}>
                    <div style={{ color: '#f9e2af', fontWeight: 'bold' }}>
                      ${upg.cost.toLocaleString()}
                    </div>
                    <button 
                      onClick={() => purchaseUpgrade(upg.key, upg.cost)}
                      disabled={upgrades[upg.key] || capital < upg.cost}
                      style={{ 
                        padding: '8px 16px', 
                        backgroundColor: upgrades[upg.key] ? '#45475a' : '#a6e3a1', 
                        color: '#000', border: 'none', borderRadius: '4px', 
                        cursor: upgrades[upg.key] || capital < upg.cost ? 'not-allowed' : 'pointer', 
                        fontWeight: 'bold' 
                      }}
                    >
                      {upgrades[upg.key] ? 'Purchased' : 'Buy'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
