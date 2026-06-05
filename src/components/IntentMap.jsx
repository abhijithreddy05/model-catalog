import { useState } from 'react';

export default function IntentMap() {
  const [openCategories, setOpenCategories] = useState({ CODE: true });

  const toggleCategory = (cat) => {
    setOpenCategories(prev => ({...prev, [cat]: !prev[cat]}));
  };

  return (
    <div className="sp on" id="sp-intents">
      <div className="info info-t">Define what your agents do, and which model handles each type. Click a category to expand.</div>
      
      <div className={`intent-cat ${openCategories['CODE'] ? 'open' : ''}`} onClick={() => toggleCategory('CODE')}>
        <div className="intent-cat-head">
          <span className="intent-cat-name">CODE</span><span className="intent-cat-count">6 intents</span><span className="intent-cat-chev">▶</span>
        </div>
        <div className="intent-subs" onClick={e => e.stopPropagation()}>
          <div className="intent-sub">
            <span className="intent-sub-name">Code generation</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>New code from spec</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Standard">
              <option>Fast</option><option value="Standard">Standard</option><option>Powerful</option>
            </select>
          </div>
          <div className="intent-sub">
            <span className="intent-sub-name">Code review</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>PR review</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Standard">
              <option>Fast</option><option value="Standard">Standard</option><option>Powerful</option>
            </select>
          </div>
          <div className="intent-sub">
            <span className="intent-sub-name">Code formatting</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>Style, lint</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Fast">
              <option value="Fast">Fast</option><option>Standard</option><option>Powerful</option>
            </select>
          </div>
          <div className="intent-sub">
            <span className="intent-sub-name">Code completion</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>Autocomplete</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Fast">
              <option value="Fast">Fast</option><option>Standard</option><option>Powerful</option>
            </select>
          </div>
        </div>
      </div>

      <div className={`intent-cat ${openCategories['REASONING'] ? 'open' : ''}`} onClick={() => toggleCategory('REASONING')}>
        <div className="intent-cat-head">
          <span className="intent-cat-name">REASONING</span><span className="intent-cat-count">5 intents</span><span className="intent-cat-chev">▶</span>
        </div>
        <div className="intent-subs" onClick={e => e.stopPropagation()}>
          <div className="intent-sub">
            <span className="intent-sub-name">Architecture design</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>System design</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Powerful">
              <option>Fast</option><option>Standard</option><option value="Powerful">Powerful</option>
            </select>
          </div>
          <div className="intent-sub">
            <span className="intent-sub-name">Multi-step planning</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>Complex</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Powerful">
              <option>Fast</option><option>Standard</option><option value="Powerful">Powerful</option>
            </select>
          </div>
          <div className="intent-sub">
            <span className="intent-sub-name">Impact analysis</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>Change assessment</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Standard">
              <option>Fast</option><option value="Standard">Standard</option><option>Powerful</option>
            </select>
          </div>
        </div>
      </div>

      <div className={`intent-cat ${openCategories['CONTENT'] ? 'open' : ''}`} onClick={() => toggleCategory('CONTENT')}>
        <div className="intent-cat-head">
          <span className="intent-cat-name">CONTENT</span><span className="intent-cat-count">4 intents</span><span className="intent-cat-chev">▶</span>
        </div>
        <div className="intent-subs" onClick={e => e.stopPropagation()}>
          <div className="intent-sub">
            <span className="intent-sub-name">Documentation</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>API docs</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Fast">
              <option value="Fast">Fast</option><option>Standard</option><option>Powerful</option>
            </select>
          </div>
          <div className="intent-sub">
            <span className="intent-sub-name">Summarisation</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>Condensing</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Fast">
              <option value="Fast">Fast</option><option>Standard</option><option>Powerful</option>
            </select>
          </div>
        </div>
      </div>

      <div className={`intent-cat ${openCategories['ANALYSIS'] ? 'open' : ''}`} onClick={() => toggleCategory('ANALYSIS')}>
        <div className="intent-cat-head">
          <span className="intent-cat-name">ANALYSIS</span><span className="intent-cat-count">3 intents</span><span className="intent-cat-chev">▶</span>
        </div>
        <div className="intent-subs" onClick={e => e.stopPropagation()}>
          <div className="intent-sub">
            <span className="intent-sub-name">Security scanning</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>Vulnerability</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Standard">
              <option>Fast</option><option value="Standard">Standard</option><option>Powerful</option>
            </select>
          </div>
        </div>
      </div>

      <div className={`intent-cat ${openCategories['OPERATIONAL'] ? 'open' : ''}`} onClick={() => toggleCategory('OPERATIONAL')}>
        <div className="intent-cat-head">
          <span className="intent-cat-name">OPERATIONAL</span><span className="intent-cat-count">3 intents</span><span className="intent-cat-chev">▶</span>
        </div>
        <div className="intent-subs" onClick={e => e.stopPropagation()}>
          <div className="intent-sub">
            <span className="intent-sub-name">Incident response</span><span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>Emergency</span>
            <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Powerful">
              <option>Fast</option><option>Standard</option><option value="Powerful">Powerful</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}