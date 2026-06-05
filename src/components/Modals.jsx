import { useState } from 'react';

function ParamRow({ param }) {
  const level = param.danger_level || 'safe';
  return (
    <div className={`param-row ${level}`}>
      <div className={`param-indicator ${level}`}></div>
      <div className="param-info">
        <div className="param-name">
          <code>{param.api_name || param.name}</code>
          {param.required && <span className="required-badge">Required</span>}
          {param.deprecated && <span className="deprecated-badge">⚠ Deprecated</span>}
        </div>
        <div className="param-meta">
          <span>Type: <b>{param.type}</b></span>
          {param.default && param.default !== '-' && <span>Default: <b>{param.default}</b></span>}
          {param.range && param.range !== '-' && <span>Range: <b>{param.range}</b></span>}
        </div>
        <div className="param-desc">{param.description}</div>
        {param.deprecated && param.deprecated_note && (
          <div className="deprecated-note">⚠ {param.deprecated_note}</div>
        )}
      </div>
    </div>
  );
}

function ParamGroup({ groupName, params, isDanger, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen || false);

  return (
    <div className={`param-group ${open ? 'open' : ''}`}>
      <div
        className={`param-group-head ${isDanger ? 'danger-head' : ''}`}
        onClick={() => setOpen(!open)}
      >
        <span className="pg-icon">▶</span>
        {isDanger && '⚠ '}
        {groupName}
        <span className="pg-count">{params.length} params</span>
      </div>
      {isDanger && open && (
        <div className="danger-zone-banner">
          <strong>⚠ Danger Zone</strong> — Changing these parameters can break requests or cause unexpected behavior. Only modify if you understand the implications.
        </div>
      )}
      <div className="param-group-body">
        {params.map((p, i) => <ParamRow key={i} param={p} />)}
      </div>
    </div>
  );
}

export default function Modals({ activeModal, closeModal, selectedModel }) {
    if (!activeModal) return null;

    if (activeModal === 'm-bench') {
      return (
        <div className="modal-bg open">
          <div className="modal">
            <div className="mhdr">
              <h2>Model Benchmarks: {selectedModel?.identity?.display_name}</h2>
              <button className="mx" onClick={closeModal}>×</button>
            </div>
            <div className="mbody">
              <div style={{fontSize: '.8125rem', fontWeight: 600, marginBottom: '8px'}}>Capability Scores</div>
              {selectedModel?.capability_scores?.map((cap, i) => (
                <div className="cap-row" key={i}>
                  <span className="cap-label">{cap.capability}</span>
                  <div className="cap-bar"><div className="cap-fill" style={{width: `${cap.score}%`}}></div></div>
                  <span className="cap-val">{cap.label}</span>
                </div>
              ))}

              <div style={{fontSize: '.8125rem', fontWeight: 600, margin: '16px 0 8px'}}>Performance Benchmarks</div>
              <table className="tbl">
                <tbody>
                  {selectedModel?.benchmarks?.map((b, i) => (
                    <tr key={i}>
                      <td style={{fontWeight: 600, width: '140px'}}>{b.benchmark}</td>
                      <td>{b.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    if (activeModal === 'm-config') {
      const tier = selectedModel?.classify?.tier || 'Fallback';
      const tierClass = tier.toLowerCase().includes('fast') ? 'fast' :
                        tier.toLowerCase().includes('standard') ? 'standard' :
                        tier.toLowerCase().includes('powerful') ? 'powerful' : 'fallback';
      
      const provider = selectedModel?.identity?.provider || 'Unknown';
      const controlParams = selectedModel?.control_params || [];

      // Group params by their group field
      const groupOrder = ['Identity', 'Sampling', 'Reasoning / Thinking', 'Output', 'Tools', 'Advanced'];
      const grouped = {};
      for (const p of controlParams) {
        const g = p.group || 'Other';
        if (!grouped[g]) grouped[g] = [];
        grouped[g].push(p);
      }

      // Build ordered list of groups
      const orderedGroups = [];
      for (const g of groupOrder) {
        if (grouped[g]) orderedGroups.push({ name: g, params: grouped[g] });
      }
      // Any remaining groups not in the order
      for (const g of Object.keys(grouped)) {
        if (!groupOrder.includes(g)) orderedGroups.push({ name: g, params: grouped[g] });
      }

      return (
        <div className="modal-bg open">
          <div className="modal cfg-modal">
            <div className="mhdr">
              <h2>Configure Model</h2>
              <button className="mx" onClick={closeModal}>×</button>
            </div>
            <div className="mbody">
              {/* Model header */}
              <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px', fontSize:'.9375rem', fontWeight:600}}>
                {selectedModel?.identity?.display_name}
                <span className={`mc-tier ${tierClass}`} style={{marginLeft:'4px'}}>{tier}</span>
                <span style={{fontSize:'.75rem', fontWeight:400, color:'var(--carbon-400)', marginLeft:'auto'}}>{provider}</span>
              </div>

              {/* Trust level legend */}
              <div className="trust-legend">
                <b>Trust Levels:</b>
                <span>L0 = Sandbox (untrusted)</span> ·
                <span>L1 = Verified (basic trust)</span> ·
                <span>L2 = Trusted (elevated access)</span> ·
                <span>L3 = Autonomous (full access)</span>
              </div>

              {/* Color legend */}
              <div className="cfg-legend">
                <div className="cfg-legend-item"><div className="cfg-legend-dot safe"></div>Safe to change</div>
                <div className="cfg-legend-item"><div className="cfg-legend-dot caution"></div>Understand before changing</div>
                <div className="cfg-legend-item"><div className="cfg-legend-dot danger"></div>Danger — can break things</div>
                <div className="cfg-legend-item"><span className="deprecated-badge" style={{fontSize:'.55rem'}}>Deprecated</span></div>
              </div>

              {/* Summary stats */}
              <div style={{fontSize:'.75rem', color:'var(--carbon-400)', marginBottom:'16px'}}>
                {controlParams.length} control parameters · {controlParams.filter(p => p.required).length} required · {controlParams.filter(p => p.deprecated).length} deprecated · {controlParams.filter(p => p.danger_level === 'danger').length} in danger zone
              </div>

              {/* Param groups */}
              {orderedGroups.map((group, i) => (
                <ParamGroup
                  key={group.name}
                  groupName={group.name}
                  params={group.params}
                  isDanger={group.name === 'Advanced'}
                  defaultOpen={i < 2}
                />
              ))}

            </div>
            <div className="mfoot">
              <button className="btn btn-g" onClick={closeModal}>Cancel</button>
              <button className="btn btn-p" onClick={closeModal}>Save configuration</button>
            </div>
          </div>
        </div>
      );
    }

    if (activeModal === 'm-test-single') {
      const tier = selectedModel?.classify?.tier || 'Fallback';
      return (
        <div className="modal-bg open">
          <div className="modal">
            <div className="mhdr"><h2>Test Model</h2><button className="mx" onClick={closeModal}>×</button></div>
            <div className="mbody">
              <div className="field"><label>Model</label><select className="inp" style={{maxWidth:'250px'}} defaultValue={selectedModel?.identity?.display_name}><option>{selectedModel?.identity?.display_name} ({tier})</option></select></div>
              <div className="field"><label>Test prompt</label><textarea className="inp" rows={3} placeholder="Enter a prompt to test this model..." defaultValue="Explain the difference between composition and inheritance in TypeScript with a practical example." /></div>
              <button className="btn btn-p" onClick={(e) => {
                const res = e.currentTarget.nextElementSibling;
                if (res) res.style.display = 'block';
              }}>Run test</button>
              <div id="single-test-result" style={{display:'none', marginTop:'14px'}}>
                <div style={{display:'flex', gap:'16px', fontSize:'.75rem', color:'var(--carbon-400)', marginBottom:'8px'}}><span>Latency: <b style={{color:'var(--carbon-900)'}}>490ms</b></span><span>Tokens: <b style={{color:'var(--carbon-900)'}}>1,247</b></span><span>Cost: <b style={{color:'var(--carbon-900)'}}>$0.038</b></span><span>Value: <b style={{color:'var(--green-700)'}}>0.88</b></span></div>
                <div style={{padding:'12px', background:'var(--parchment-25)', borderRadius:'var(--r-md)', fontSize:'.8125rem', color:'var(--carbon-500)', lineHeight:1.6, maxHeight:'300px', overflowY:'auto'}}>
                  <b>Composition vs Inheritance in TypeScript:</b><br/><br/>
                  <b>Inheritance</b> creates an "is-a" relationship. A Dog IS an Animal. The subclass inherits all properties and methods...<br/><br/>
                  <b>Composition</b> creates a "has-a" relationship. A Car HAS an Engine. You build complex objects by combining simpler ones...<br/><br/>
                  <b>When to use what:</b><br/>
                  - Inheritance: shared behaviour across a clear hierarchy<br/>
                  - Composition: flexible, mix-and-match capabilities<br/>
                  - Modern TypeScript: prefer composition (more flexible, less coupled)<br/><br/>
                  <code style={{display:'block', background:'var(--carbon-900)', color:'var(--green-400)', padding:'8px', borderRadius:'var(--r-md)', fontSize:'.7rem', lineHeight:1.5}}>
                    // Composition example<br/>
                    interface Loggable {'{'} log(msg: string): void {'}'}<br/>
                    interface Serializable {'{'} serialize(): string {'}'}<br/><br/>
                    class UserService {'{'}<br/>
                    &nbsp;&nbsp;constructor(<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;private logger: Loggable,<br/>
                    &nbsp;&nbsp;&nbsp;&nbsp;private serializer: Serializable<br/>
                    &nbsp;&nbsp;) {'{}'}<br/>
                    {'}'}
                  </code>
                </div>
              </div>
            </div>
            <div className="mfoot"><button className="btn btn-g" onClick={closeModal}>Close</button></div>
          </div>
        </div>
      );
    }

    return (
      <div className="modal-bg open">
        <div className="modal">
          <div className="mhdr">
            <h2>{selectedModel?.identity?.display_name || 'Modal'}</h2>
            <button className="mx" onClick={closeModal}>×</button>
          </div>
          <div className="mbody">
            Placeholder for {activeModal}
          </div>
        </div>
      </div>
    );
  }