import { useState } from 'react';

export default function TestWorkbench() {
  const [showResults, setShowResults] = useState(false);

  const openM = (modalId) => {
    console.log("Open modal", modalId);
  };

  return (
    <div className="sp on" id="sp-test">
      <div className="card">
        <h3>Compare Models Side-by-Side</h3>
        <div className="desc">Paste a real prompt and compare quality + cost.</div>
        <textarea className="inp" rows="4" defaultValue={`Review this TypeScript function for security vulnerabilities:\n\nasync function getUserData(userId: string) {\n  const query = \`SELECT * FROM users WHERE id = '\${userId}'\`;\n  return await db.query(query);\n}`}></textarea>
        <div className="cb-row" style={{marginTop: '8px'}}>
          <label className="cb-item"><input type="checkbox" defaultChecked /><span>Haiku</span></label>
          <label className="cb-item"><input type="checkbox" defaultChecked /><span>Sonnet</span></label>
          <label className="cb-item"><input type="checkbox" defaultChecked /><span>Opus</span></label>
        </div>
        <button className="btn btn-p" style={{marginTop: '6px'}} onClick={() => setShowResults(true)}>Run comparison</button>
      </div>
      
      {showResults && (
        <div id="test-results">
          <div className="test-result">
            <div className="test-model-head">
              <div className="test-model-name">Haiku (Fast)</div>
              <div className="test-model-stats"><span><b>180ms</b></span><span><b>$0.003</b></span><span>Value: <b>0.62</b></span></div>
            </div>
            <div className="test-output">"The function has a potential SQL injection vulnerability."</div>
            <div style={{fontSize: '.7rem', color: 'var(--carbon-400)', marginTop: '4px', fontStyle: 'italic'}}>Basic detection only</div>
          </div>
          
          <div className="test-result" style={{borderColor: 'var(--pine-300)'}}>
            <div className="test-model-head">
              <div className="test-model-name">Sonnet (Standard)</div>
              <div className="test-model-stats"><span><b>520ms</b></span><span><b>$0.04</b></span><span>Value: <b style={{color: 'var(--green-700)'}}>0.89</b></span></div>
            </div>
            <div className="test-output">
              <b>Critical: SQL injection.</b> Fix: Use parameterised queries.<br/>
              <code style={{display: 'block', background: 'var(--carbon-900)', color: 'var(--green-400)', padding: '8px', borderRadius: 'var(--r-md)', marginTop: '6px', fontSize: '.75rem'}}>
                const query = 'SELECT * FROM users WHERE id = $1';<br/>
                return await db.query(query, [userId]);
              </code>
            </div>
          </div>
          
          <div className="test-result" style={{borderColor: 'var(--pine-700)'}}>
            <div className="test-model-head">
              <div className="test-model-name">Opus (Powerful)</div>
              <div className="test-model-stats"><span><b>1.8s</b></span><span><b>$0.21</b></span><span>Value: <b style={{color: 'var(--green-700)'}}>0.95</b></span></div>
            </div>
            <div className="test-output">
              <b>Critical: SQL injection.</b> Plus 3 more issues:<br/>
              1. No input validation on userId<br/>
              2. SELECT * exposes unnecessary columns<br/>
              3. No audit logging of data access<br/>
              <code style={{display: 'block', background: 'var(--carbon-900)', color: 'var(--green-400)', padding: '8px', borderRadius: 'var(--r-md)', marginTop: '6px', fontSize: '.75rem'}}>
                async function getUserData(userId: string) {'{'}<br/>
                &nbsp;&nbsp;if (!userId) throw new ValidationError('Invalid ID');<br/>
                &nbsp;&nbsp;const query = 'SELECT id, name, email FROM users WHERE id = $1';<br/>
                &nbsp;&nbsp;audit.log('user_data_access', {'{ userId }'});<br/>
                &nbsp;&nbsp;return await db.query(query, [userId]);<br/>
                {'}'}
              </code>
            </div>
          </div>
          
          <div className="test-rec"><b>Recommendation:</b> Standard is the sweet spot — 89% value at 1/5th cost of Powerful.</div>
          <div style={{display: 'flex', gap: '8px', marginTop: '10px'}}>
            <button className="btn btn-s btn-sm" onClick={() => openM('m-new-rule')}>Create rule from this</button>
            <button className="btn btn-g btn-sm">Save benchmark</button>
          </div>
        </div>
      )}
    </div>
  );
}