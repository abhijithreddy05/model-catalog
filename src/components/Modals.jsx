import { useState, useEffect } from 'react';

/* Parse "|"-separated enum options from the range string */
function parseEnumOptions(range) {
  if (!range || range === '-') return null;
  const parts = range.split(/\s*\|\s*/);
  if (parts.length >= 2 && parts.every(p => p.length < 40)) return parts.map(p => p.trim());
  return null;
}

/* Get a numeric range [min, max] from strings like "0.0 - 2.0" or ">= 1024" */
function parseNumericRange(range) {
  if (!range) return {};
  const m = range.match(/(-?[\d.]+)\s*[-–]\s*(-?[\d.]+)/);
  if (m) return { min: parseFloat(m[1]), max: parseFloat(m[2]) };
  const gte = range.match(/>?=\s*(\d+)/);
  if (gte) return { min: parseInt(gte[1]) };
  return {};
}

/* Build default values object keyed by api_name */
function initDefaults(params, apiModelName) {
  const defaults = {};
  for (const p of params) {
    const key = p.api_name || p.name;
    const def = p.default || '';
    // Pre-fill the "model" param with the actual api_model_name
    if (key === 'model' && apiModelName) {
      defaults[key] = apiModelName;
    } else {
      defaults[key] = def === '-' || def === 'null' ? '' : def;
    }
  }
  return defaults;
}

/* Render the right input control based on param type */
function ParamInput({ param, value, onChange }) {
  const isModelParam = (param.api_name || param.name) === 'model';
  const isDisabled = !!param.deprecated || isModelParam;
  const type = (param.type || '').toLowerCase();
  const range = param.range || '';

  if (type === 'boolean') {
    const isOn = value === 'true' || value === true;
    return (
      <button
        type="button"
        className={`tog ${isOn ? 'on' : ''}`}
        disabled={isDisabled}
        onClick={() => onChange(isOn ? 'false' : 'true')}
        style={isDisabled ? { opacity: 0.4, cursor: 'not-allowed' } : {}}
      />
    );
  }

  if (type === 'enum') {
    const options = parseEnumOptions(range) || [param.default || '-'];
    return (
      <select
        className="inp"
        style={{ width: '160px', height: '32px', fontSize: '.75rem' }}
        value={value}
        onChange={e => onChange(e.target.value)}
        disabled={isDisabled}
      >
        {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    );
  }

  if (type === 'number' || type === 'float' || type === 'integer') {
    const { min, max } = parseNumericRange(range);
    const step = type === 'integer' ? 1 : 0.1;
    return (
      <input
        type="number"
        className="inp"
        style={{ width: '120px', height: '32px', fontSize: '.75rem', textAlign: 'center' }}
        value={value}
        onChange={e => onChange(e.target.value)}
        min={min}
        max={max}
        step={step}
        disabled={isDisabled}
      />
    );
  }

  if (type === 'array' || type === 'object' || type === 'map' || type.includes('[]')) {
    return (
      <textarea
        className="inp"
        style={{ width: '200px', height: '32px', fontSize: '.7rem', resize: 'vertical', padding: '6px 8px' }}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={type === 'array' ? '["val1","val2"]' : '{}'}
        disabled={isDisabled}
      />
    );
  }

  const enumOpts = parseEnumOptions(range);
  if (enumOpts) {
    return (
      <select
        className="inp"
        style={{ width: '160px', height: '32px', fontSize: '.75rem' }}
        value={value}
        onChange={e => onChange(e.target.value)}
        disabled={isDisabled}
      >
        {enumOpts.map(opt => <option key={opt} value={opt}>{opt}</option>)}
      </select>
    );
  }

  return (
    <input
      type="text"
      className="inp"
      style={{ width: '180px', height: '32px', fontSize: '.75rem' }}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={param.default && param.default !== '-' ? param.default : ''}
      disabled={isDisabled}
    />
  );
}

function ParamRow({ param, value, onChange, isChanged }) {
  const level = param.danger_level || 'safe';
  return (
    <div className={`param-row ${level}${isChanged ? ' changed' : ''}`}>
      <div className={`param-indicator ${level}`}></div>
      <div className="param-info">
        <div className="param-name">
          <code>{param.api_name || param.name}</code>
          {param.required && <span className="required-badge">Required</span>}
          {param.deprecated && <span className="deprecated-badge">⚠ Deprecated</span>}
          {isChanged && <span className="changed-badge">edited</span>}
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
      <div className="param-input-wrap">
        <ParamInput param={param} value={value} onChange={onChange} />
      </div>
    </div>
  );
}

function ParamGroup({ groupName, params, isDanger, defaultOpen, values, defaults, onParamChange }) {
  const [open, setOpen] = useState(defaultOpen || false);
  const changedCount = params.filter(p => {
    const key = p.api_name || p.name;
    return !p.deprecated && values[key] !== defaults[key];
  }).length;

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
        {changedCount > 0 && <span className="pg-changed">{changedCount} edited</span>}
      </div>
      {isDanger && open && (
        <div className="danger-zone-banner">
          <strong>⚠ Danger Zone</strong> — Changing these parameters can break requests or cause unexpected behavior. Only modify if you understand the implications.
        </div>
      )}
      <div className="param-group-body">
        {params.map((p, i) => {
          const key = p.api_name || p.name;
          const isChanged = !p.deprecated && values[key] !== defaults[key];
          return (
            <ParamRow
              key={i}
              param={p}
              value={values[key] ?? ''}
              onChange={(val) => onParamChange(key, val)}
              isChanged={isChanged}
            />
          );
        })}
      </div>
    </div>
  );
}

export default function Modals({ activeModal, closeModal, selectedModel }) {
  const [configValues, setConfigValues] = useState({});
  const [defaultValues, setDefaultValues] = useState({});
  const [savedState, setSavedState] = useState(false); // 'saved' feedback

  // Re-initialize when the model changes (or modal opens)
  useEffect(() => {
    if (selectedModel?.control_params) {
      const defs = initDefaults(selectedModel.control_params, selectedModel.identity?.api_model_name);
      setConfigValues(defs);
      setDefaultValues(defs);
      setSavedState(false);
    }
  }, [selectedModel?.id]);

  const handleParamChange = (key, val) => {
    setConfigValues(prev => ({ ...prev, [key]: val }));
    setSavedState(false);
  };

  const handleReset = (controlParams) => {
    const defs = initDefaults(controlParams, selectedModel?.identity?.api_model_name);
    setConfigValues(defs);
    setSavedState(false);
  };

  const handleSave = () => {
    setSavedState(true);
    // Build and log clean config (non-empty, non-default values)
    const changed = {};
    for (const [k, v] of Object.entries(configValues)) {
      if (v !== '' && v !== defaultValues[k]) changed[k] = v;
    }
    console.log('[Model Config Saved]', selectedModel?.identity?.display_name, changed);
  };

  const handleCopyJSON = (controlParams) => {
    const out = {};
    for (const p of controlParams) {
      const key = p.api_name || p.name;
      const val = configValues[key];
      if (val !== '' && val !== undefined) out[key] = val;
    }
    navigator.clipboard.writeText(JSON.stringify(out, null, 2))
      .catch(() => {/* clipboard blocked */});
  };

  const changedTotal = Object.entries(configValues).filter(([k, v]) => v !== defaultValues[k] && v !== '').length;

  if (!activeModal) return null;

  // ── Benchmarks modal ───────────────────────────────────────────────────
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

  // ── Configure modal ────────────────────────────────────────────────────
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

    const orderedGroups = [];
    for (const g of groupOrder) {
      if (grouped[g]) orderedGroups.push({ name: g, params: grouped[g] });
    }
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
            <div style={{display:'flex', gap:'12px', fontSize:'.75rem', color:'var(--carbon-400)', marginBottom:'16px', flexWrap:'wrap', alignItems:'center'}}>
              <span>{controlParams.length} params</span>
              <span>·</span>
              <span>{controlParams.filter(p => p.required).length} required</span>
              <span>·</span>
              <span>{controlParams.filter(p => p.deprecated).length} deprecated</span>
              <span>·</span>
              <span>{controlParams.filter(p => p.danger_level === 'danger').length} in danger zone</span>
              {changedTotal > 0 && (
                <>
                  <span>·</span>
                  <span style={{color:'var(--gold-600)', fontWeight:600}}>{changedTotal} edited</span>
                </>
              )}
            </div>

            {/* Param groups */}
            {orderedGroups.map((group, i) => (
              <ParamGroup
                key={group.name}
                groupName={group.name}
                params={group.params}
                isDanger={group.name === 'Advanced'}
                defaultOpen={i < 2}
                values={configValues}
                defaults={defaultValues}
                onParamChange={handleParamChange}
              />
            ))}
          </div>

          <div className="mfoot">
            <button
              className="btn btn-g"
              style={{fontSize:'.75rem'}}
              onClick={() => handleCopyJSON(controlParams)}
              title="Copy current config as JSON"
            >
              Copy JSON
            </button>
            <button
              className="btn btn-g"
              onClick={() => handleReset(controlParams)}
              title="Reset all values to defaults"
            >
              Reset defaults
            </button>
            <button className="btn btn-g" onClick={closeModal}>Cancel</button>
            <button
              className={`btn ${savedState ? 'btn-saved' : 'btn-p'}`}
              onClick={handleSave}
            >
              {savedState ? '✓ Saved' : 'Save configuration'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Test modal ─────────────────────────────────────────────────────────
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
