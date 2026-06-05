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
      
      const provider = selectedModel?.identity?.provider?.toLowerCase() || '';
      const reasoningLevel = selectedModel?.capability?.reasoning_level?.toLowerCase() || '';
      const isReasoning = reasoningLevel.includes('thinking') || reasoningLevel.includes('high') || reasoningLevel.includes('hybrid') || (reasoningLevel.includes('reasoning') && !reasoningLevel.includes('non-reasoning'));
      
      const isAnthropic = provider.includes('anthropic');
      const isOpenAI = provider.includes('openai');
      const isGoogle = provider.includes('google');

      // OpenAI/Anthropic lock sampling on reasoning models. Gemini doesn't.
      const showSampling = isGoogle || !isReasoning || (!isAnthropic && !isOpenAI && !isGoogle);
      const showThinkingBudget = isReasoning && (isAnthropic || isGoogle);

      return (
        <div className="modal-bg open">
          <div className="modal">
            <div className="mhdr"><h2>Configure Model</h2><button className="mx" onClick={closeModal}>×</button></div>
            <div className="mbody">
              <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'16px', fontSize:'.9375rem', fontWeight:600}}>
                {selectedModel?.identity?.display_name} <span className={`mc-tier ${tierClass}`} style={{marginLeft:'4px'}}>{tier}</span>
              </div>

              <div className="field"><label>Tier assignment</label><select className="inp" style={{maxWidth:'300px'}} defaultValue={tier}><option>Fast</option><option>Standard</option><option>Powerful</option></select><div className="help">Which routing tier this model serves. Most requests for this tier will use this model.</div></div>
              
              {showSampling && (
                <div style={{display:'flex', gap:'12px', flexWrap:'wrap', marginBottom:'14px'}}>
                  <div style={{flex: 1}}><label style={{display:'block', fontSize:'.8125rem', fontWeight:600, marginBottom:'5px'}}>Temperature</label><input className="inp" style={{width:'100%'}} defaultValue="0.7" /><div className="help" style={{fontSize:'.75rem', color:'var(--carbon-400)', marginTop:'3px'}}>0.0 to {isGoogle ? '2.0' : '1.0'}</div></div>
                  <div style={{flex: 1}}><label style={{display:'block', fontSize:'.8125rem', fontWeight:600, marginBottom:'5px'}}>Top P</label><input className="inp" style={{width:'100%'}} defaultValue="0.95" /></div>
                  {isGoogle && <div style={{flex: 1}}><label style={{display:'block', fontSize:'.8125rem', fontWeight:600, marginBottom:'5px'}}>Top K</label><input className="inp" style={{width:'100%'}} defaultValue="40" /></div>}
                </div>
              )}

              {isAnthropic && isReasoning && (
                <div className="field"><label>Output Config Effort</label><select className="inp" style={{maxWidth:'200px'}} defaultValue="medium"><option>low</option><option>medium</option><option>high</option></select></div>
              )}

              {isOpenAI && isReasoning && (
                <div style={{display:'flex', gap:'12px', flexWrap:'wrap', marginBottom:'14px'}}>
                  <div style={{flex: 1}}><label style={{display:'block', fontSize:'.8125rem', fontWeight:600, marginBottom:'5px'}}>Reasoning Effort</label><select className="inp" style={{width:'100%'}} defaultValue="medium"><option>none</option><option>low</option><option>medium</option><option>high</option><option>xhigh</option></select></div>
                  <div style={{flex: 1}}><label style={{display:'block', fontSize:'.8125rem', fontWeight:600, marginBottom:'5px'}}>Text Verbosity</label><select className="inp" style={{width:'100%'}} defaultValue="medium"><option>low</option><option>medium</option><option>high</option></select></div>
                </div>
              )}

              {isAnthropic && !isReasoning && (
                <div className="field"><label>Stop Sequences</label><input className="inp" placeholder="e.g. END, STOP" /></div>
              )}

              {isGoogle && (
                <div className="field"><label>Response Mime Type</label><select className="inp" style={{maxWidth:'200px'}} defaultValue="text/plain"><option>text/plain</option><option>application/json</option><option>text/x.enum</option></select></div>
              )}

              <div className="field"><label>{isOpenAI ? 'Max output tokens' : (isGoogle ? 'Max Output Tokens (generationConfig)' : 'Max tokens')}</label><div style={{display:'flex', gap:'8px', flexWrap:'wrap'}}>
                <div><label style={{fontSize:'.7rem'}}>L0 Sandbox</label><input className="inp" style={{width:'80px', height:'32px', textAlign:'center', fontSize:'.75rem'}} defaultValue="1024" /></div>
                <div><label style={{fontSize:'.7rem'}}>L1 Verified</label><input className="inp" style={{width:'80px', height:'32px', textAlign:'center', fontSize:'.75rem'}} defaultValue="4096" /></div>
                <div><label style={{fontSize:'.7rem'}}>L2 Trusted</label><input className="inp" style={{width:'80px', height:'32px', textAlign:'center', fontSize:'.75rem'}} defaultValue="8192" /></div>
                <div><label style={{fontSize:'.7rem'}}>L3 Autonomous</label><input className="inp" style={{width:'80px', height:'32px', textAlign:'center', fontSize:'.75rem'}} defaultValue={selectedModel?.capability?.max_output_tokens || '16384'} /></div>
              </div><div className="help">Max output per trust level. L3 pulls from {selectedModel?.identity?.display_name}'s known max limit.</div></div>
              
              {showThinkingBudget && (
                <div className="field"><label>{isGoogle ? 'Thinking Budget (thinkingConfig)' : 'Thinking budget (tokens)'}</label><div style={{display:'flex', gap:'8px', flexWrap:'wrap'}}>
                  <div><label style={{fontSize:'.7rem'}}>L0</label><input className="inp" style={{width:'70px', height:'32px', textAlign:'center', fontSize:'.75rem'}} defaultValue="0" /></div>
                  <div><label style={{fontSize:'.7rem'}}>L1</label><input className="inp" style={{width:'70px', height:'32px', textAlign:'center', fontSize:'.75rem'}} defaultValue="2048" /></div>
                  <div><label style={{fontSize:'.7rem'}}>L2</label><input className="inp" style={{width:'70px', height:'32px', textAlign:'center', fontSize:'.75rem'}} defaultValue="16384" /></div>
                  <div><label style={{fontSize:'.7rem'}}>L3</label><input className="inp" style={{width:'70px', height:'32px', textAlign:'center', fontSize:'.75rem'}} defaultValue={isGoogle ? "-1" : "∞"} /></div>
                </div>{isGoogle && <div className="help">-1 enables dynamic budget sizing for Gemini models.</div>}</div>
              )}

              <div className="field"><label>System prompt prefix (optional)</label><textarea className="inp" rows={2} placeholder="Additional system instructions for this model only..."></textarea></div>
              <div className="field"><label>Rate limit</label><div style={{display:'flex', alignItems:'center', gap:'8px'}}><input className="inp" style={{width:'80px'}} defaultValue="100" /><span style={{fontSize:'.75rem', color:'var(--carbon-400)'}}>requests per minute (0 = unlimited)</span></div></div>
              <div className="field"><label>Status</label><select className="inp" style={{maxWidth:'200px'}} defaultValue={selectedModel?.classify?.status || 'Active'}><option>Active</option><option>Standby (fallback only)</option><option>Disabled</option></select></div>
            </div>
            <div className="mfoot"><button className="btn btn-g" onClick={closeModal}>Cancel</button><button className="btn btn-p" onClick={closeModal}>Save configuration</button></div>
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