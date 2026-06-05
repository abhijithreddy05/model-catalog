export default function RoutingRules() {
  const openM = (modalId) => {
    console.log("Open modal", modalId);
  };

  return (
    <div className="sp on" id="sp-rules">
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px'}}>
        <div style={{display: 'flex', gap: '6px'}}>
          <span className="btn btn-g btn-sm" style={{background: 'var(--pine-50)', color: 'var(--pine-700)', borderColor: 'var(--pine-200)'}}>Active (12)</span>
          <span className="btn btn-g btn-sm">Drafts (2)</span>
          <span className="btn btn-g btn-sm">Expired (5)</span>
        </div>
        <button className="btn btn-p btn-sm" onClick={() => openM('m-new-rule')}>+ New Rule</button>
      </div>

      <div className="rule-card">
        <div className="rule-dot active"></div>
        <div className="rule-body">
          <div className="rule-name">"Architecture → Powerful" <span className="rule-type route">Route to</span></div>
          <div className="rule-desc">All architecture design intents → Powerful tier</div>
          <div className="rule-meta">All agents · Permanent · <b>HIGH</b> · 47 matches · +$340/mo</div>
        </div>
        <div className="rule-actions">
          <button className="btn btn-g btn-sm" onClick={() => openM('m-edit-rule')}>Edit</button>
          <button className="btn btn-g btn-sm">Pause</button>
        </div>
      </div>

      <div className="rule-card">
        <div className="rule-dot active"></div>
        <div className="rule-body">
          <div className="rule-name">"Security keywords → Standard" <span className="rule-type boost">Boost</span> <span className="rule-type keyword">Keyword</span></div>
          <div className="rule-desc">When 'security','vulnerability','CVE' in prompt → min Standard</div>
          <div className="rule-meta">All agents · Permanent · <b>HIGH</b> · 89 matches</div>
        </div>
        <div className="rule-actions">
          <button className="btn btn-g btn-sm" onClick={() => openM('m-edit-rule')}>Edit</button>
          <button className="btn btn-g btn-sm">Pause</button>
        </div>
      </div>

      <div className="rule-card">
        <div className="rule-dot active"></div>
        <div className="rule-body">
          <div className="rule-name">"doc-writer → Fast only" <span className="rule-type limit">Limit</span></div>
          <div className="rule-desc">doc-writer agent → never above Fast</div>
          <div className="rule-meta">doc-writer · Permanent · <b>MEDIUM</b> · Saves ~$120/mo</div>
        </div>
        <div className="rule-actions">
          <button className="btn btn-g btn-sm" onClick={() => openM('m-edit-rule')}>Edit</button>
          <button className="btn btn-g btn-sm">Pause</button>
        </div>
      </div>

      <div className="rule-card" style={{borderColor: 'var(--gold-300)', background: 'var(--gold-50)'}}>
        <div className="rule-dot timed"></div>
        <div className="rule-body">
          <div className="rule-name">"Incident → all Powerful" <span className="rule-type timed">Time-bound</span> <span className="rule-type route">Route to</span> <span className="rule-timer">⏱ 23h left</span></div>
          <div className="rule-desc">Active incident: all payment-service actions → Powerful</div>
          <div className="rule-meta">payment-service · 23h remaining · <b>CRITICAL</b></div>
        </div>
        <div className="rule-actions">
          <button className="btn btn-g btn-sm" onClick={() => openM('m-edit-rule')}>Edit</button>
          <button className="btn btn-g btn-sm">End now</button>
        </div>
      </div>

      <div className="rule-card">
        <div className="rule-dot active"></div>
        <div className="rule-body">
          <div className="rule-name">"Image gen → DALL-E 3" <span className="rule-type redirect">Redirect</span></div>
          <div className="rule-desc">Image generation intents → OpenAI DALL-E 3</div>
          <div className="rule-meta">All agents · Permanent · <b>MEDIUM</b> · 12 matches</div>
        </div>
        <div className="rule-actions">
          <button className="btn btn-g btn-sm" onClick={() => openM('m-edit-rule')}>Edit</button>
          <button className="btn btn-g btn-sm">Pause</button>
        </div>
      </div>
    </div>
  );
}