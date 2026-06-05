import { useState } from 'react';

export default function Providers() {
  const [architectMode, setArchitectMode] = useState(true);

  const openM = (modalId) => {
    console.log("Open modal", modalId);
  };

  return (
    <div className="sp on" id="sp-providers">
      <div className="prov connected">
        <div className="prov-icon">🟢</div>
        <div className="prov-info">
          <div className="prov-name">Anthropic (Claude)</div>
          <div className="prov-meta">Primary · Haiku, Sonnet, Opus · 120ms avg · 99.97% uptime</div>
        </div>
        <div className="prov-status">✓ Connected</div>
        <button className="btn btn-g btn-sm" style={{marginLeft: '8px'}} onClick={() => openM('m-manage-prov')}>Manage</button>
      </div>
      
      <div className="prov connected">
        <div className="prov-icon">🔵</div>
        <div className="prov-info">
          <div className="prov-name">OpenAI (GPT + DALL-E)</div>
          <div className="prov-meta">Fallback + Images · GPT-4o, DALL-E 3 · Last tested: 2h ago</div>
        </div>
        <div className="prov-status">✓ Connected</div>
        <button className="btn btn-g btn-sm" style={{marginLeft: '8px'}} onClick={() => openM('m-manage-prov')}>Manage</button>
      </div>

      <div className="prov" style={{borderStyle: 'dashed'}}>
        <div className="prov-icon">⚪</div>
        <div className="prov-info">
          <div className="prov-name">Google (Gemini)</div>
          <div className="prov-meta">Gemini 2.0 Flash, Pro available</div>
        </div>
        <div className="prov-status off">Not connected</div>
        <button className="btn btn-p btn-sm" style={{marginLeft: '8px'}} onClick={() => openM('m-add-model')}>Connect</button>
      </div>

      <div className="card" style={{marginTop: '14px'}}>
        <div className="card-h">
          <h3>Architect Mode</h3>
          <button className={`tog ${architectMode ? 'on' : ''}`} onClick={() => setArchitectMode(!architectMode)}></button>
        </div>
        <div className="desc">Plan with Powerful → execute with Fast/Standard. Saves 40-60%.</div>
        <div className="info info-green">Used <b>47 times</b> this month · Saved <b>$340</b></div>
      </div>

      <div className="card">
        <h3>Fallback Chain</h3>
        <div className="desc">When the primary provider fails, requests automatically route through this chain. Visualised per model tier.</div>
        <div style={{marginBottom: '14px'}}>
          <div style={{fontWeight: '600', fontSize: '.8125rem', marginBottom: '6px'}}>Fast Tier</div>
          <div style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '.8125rem', flexWrap: 'wrap'}}>
            <span style={{padding: '6px 12px', background: 'var(--pine-50)', border: '1px solid var(--pine-200)', borderRadius: 'var(--r-md)', fontWeight: '600'}}>Haiku <span style={{fontSize: '.65rem', color: 'var(--carbon-400)'}}>(primary)</span></span>
            <span style={{color: 'var(--carbon-300)'}}>→</span>
            <span style={{padding: '6px 12px', background: 'var(--parchment-100)', border: '1px solid var(--parchment-200)', borderRadius: 'var(--r-md)'}}>GPT-4o Mini <span style={{fontSize: '.65rem', color: 'var(--carbon-400)'}}>(fallback 1)</span></span>
            <span style={{color: 'var(--carbon-300)'}}>→</span>
            <span style={{padding: '6px 12px', background: 'var(--red-50)', border: '1px solid #E8B4B4', borderRadius: 'var(--r-md)', color: 'var(--red-700)'}}>Error response</span>
          </div>
        </div>
        <div style={{marginBottom: '14px'}}>
          <div style={{fontWeight: '600', fontSize: '.8125rem', marginBottom: '6px'}}>Standard Tier</div>
          <div style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '.8125rem', flexWrap: 'wrap'}}>
            <span style={{padding: '6px 12px', background: 'var(--pine-50)', border: '1px solid var(--pine-200)', borderRadius: 'var(--r-md)', fontWeight: '600'}}>Sonnet <span style={{fontSize: '.65rem', color: 'var(--carbon-400)'}}>(primary)</span></span>
            <span style={{color: 'var(--carbon-300)'}}>→</span>
            <span style={{padding: '6px 12px', background: 'var(--parchment-100)', border: '1px solid var(--parchment-200)', borderRadius: 'var(--r-md)'}}>GPT-4o <span style={{fontSize: '.65rem', color: 'var(--carbon-400)'}}>(fallback 1)</span></span>
            <span style={{color: 'var(--carbon-300)'}}>→</span>
            <span style={{padding: '6px 12px', background: 'var(--parchment-100)', border: '1px solid var(--parchment-200)', borderRadius: 'var(--r-md)'}}>Haiku <span style={{fontSize: '.65rem', color: 'var(--carbon-400)'}}>(fallback 2 — downgrade)</span></span>
            <span style={{color: 'var(--carbon-300)'}}>→</span>
            <span style={{padding: '6px 12px', background: 'var(--red-50)', border: '1px solid #E8B4B4', borderRadius: 'var(--r-md)', color: 'var(--red-700)'}}>Error</span>
          </div>
        </div>
        <div style={{marginBottom: '14px'}}>
          <div style={{fontWeight: '600', fontSize: '.8125rem', marginBottom: '6px'}}>Powerful Tier</div>
          <div style={{display: 'flex', alignItems: 'center', gap: '6px', fontSize: '.8125rem', flexWrap: 'wrap'}}>
            <span style={{padding: '6px 12px', background: 'var(--pine-50)', border: '1px solid var(--pine-200)', borderRadius: 'var(--r-md)', fontWeight: '600'}}>Opus <span style={{fontSize: '.65rem', color: 'var(--carbon-400)'}}>(primary)</span></span>
            <span style={{color: 'var(--carbon-300)'}}>→</span>
            <span style={{padding: '6px 12px', background: 'var(--parchment-100)', border: '1px solid var(--parchment-200)', borderRadius: 'var(--r-md)'}}>Sonnet <span style={{fontSize: '.65rem', color: 'var(--carbon-400)'}}>(fallback 1 — downgrade)</span></span>
            <span style={{color: 'var(--carbon-300)'}}>→</span>
            <span style={{padding: '6px 12px', background: 'var(--red-50)', border: '1px solid #E8B4B4', borderRadius: 'var(--r-md)', color: 'var(--red-700)'}}>Error</span>
          </div>
        </div>
        <div className="info info-t">Fallback chains are editable per tier. Downgrade fallbacks (e.g., Opus→Sonnet) use a cheaper model when the primary is unavailable — better than failing.</div>
      </div>

      <div className="card">
        <h3>Fallback Trigger & Retry</h3>
        <div className="field">
          <label>Trigger fallback when</label>
          <select className="inp" style={{maxWidth: '400px'}}>
            <option>Primary returns error OR latency {'>'}5s</option>
            <option>Primary returns error only</option>
            <option>Latency {'>'}3s (aggressive)</option>
            <option>Latency {'>'}10s (conservative)</option>
          </select>
        </div>
        <div className="field">
          <label>Retry attempts before fallback</label>
          <select className="inp" style={{maxWidth: '250px'}} defaultValue="1 retry with 2s delay">
            <option>0 — fail immediately to fallback</option>
            <option value="1 retry with 2s delay">1 retry with 2s delay</option>
            <option>2 retries with exponential backoff</option>
            <option>3 retries (aggressive — slower)</option>
          </select>
          <div className="help">How many times to retry the primary before switching to fallback chain.</div>
        </div>
        <div className="field">
          <label>Fallback notification</label>
          <select className="inp" style={{maxWidth: '300px'}} defaultValue="Notify on 3+ fallbacks in 1 hour">
            <option>None — silent failover</option>
            <option value="Notify on 3+ fallbacks in 1 hour">Notify on 3+ fallbacks in 1 hour</option>
            <option>Notify on every fallback</option>
          </select>
          <div className="help">Get alerted when fallback is being used frequently — may indicate a provider issue.</div>
        </div>
        <button className="btn btn-p" onClick={() => console.log('Saved')}>Save fallback config</button>
      </div>

      <div className="card">
        <h3>Provider Health</h3>
        <div className="desc">Real-time status of connected providers.</div>
        <div style={{overflowX: 'auto'}}>
          <table className="tbl">
            <thead>
              <tr>
                <th>Provider</th>
                <th style={{textAlign: 'center'}}>Status</th>
                <th style={{textAlign: 'center'}}>Uptime (30d)</th>
                <th style={{textAlign: 'center'}}>Avg Latency</th>
                <th style={{textAlign: 'center'}}>Error Rate</th>
                <th style={{textAlign: 'center'}}>Last Check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{fontWeight: '700'}}>Anthropic</td>
                <td style={{textAlign: 'center'}}><span style={{color: 'var(--green-700)', fontWeight: '700'}}>● Healthy</span></td>
                <td style={{textAlign: 'center'}}>99.97%</td>
                <td style={{textAlign: 'center'}}>120ms</td>
                <td style={{textAlign: 'center'}}>0.03%</td>
                <td style={{textAlign: 'center', fontSize: '.75rem', color: 'var(--carbon-400)'}}>30s ago</td>
              </tr>
              <tr>
                <td style={{fontWeight: '700'}}>OpenAI</td>
                <td style={{textAlign: 'center'}}><span style={{color: 'var(--green-700)', fontWeight: '700'}}>● Healthy</span></td>
                <td style={{textAlign: 'center'}}>99.82%</td>
                <td style={{textAlign: 'center'}}>340ms</td>
                <td style={{textAlign: 'center'}}>0.18%</td>
                <td style={{textAlign: 'center', fontSize: '.75rem', color: 'var(--carbon-400)'}}>30s ago</td>
              </tr>
              <tr>
                <td style={{fontWeight: '700', color: 'var(--carbon-300)'}}>Google</td>
                <td style={{textAlign: 'center'}}><span style={{color: 'var(--carbon-300)'}}>○ Not connected</span></td>
                <td style={{textAlign: 'center'}}>—</td>
                <td style={{textAlign: 'center'}}>—</td>
                <td style={{textAlign: 'center'}}>—</td>
                <td style={{textAlign: 'center'}}>—</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style={{fontSize: '.75rem', color: 'var(--carbon-400)', marginTop: '8px'}}>Fallback used <b>3 times</b> in past 30 days (all OpenAI latency {'>'}5s events). Provider health is good.</div>
      </div>
    </div>
  );
}