import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const componentsDir = path.join(__dirname, 'src', 'components');

const appJsx = `import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Overview from './components/Overview';
import Tabs from './components/Tabs';
import ModelCatalog from './components/ModelCatalog';
import IntentMap from './components/IntentMap';
import RoutingRules from './components/RoutingRules';
import Providers from './components/Providers';
import TestWorkbench from './components/TestWorkbench';
import Modals from './components/Modals';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('catalog');
  const [activeModal, setActiveModal] = useState(null);
  const [selectedModel, setSelectedModel] = useState(null);

  const openModal = (modalId, model = null) => {
    setActiveModal(modalId);
    if (model) setSelectedModel(model);
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedModel(null);
  };

  return (
    <>
      <Sidebar />
      <div className="main">
        <Topbar />
        <div className="content">
          <div className="al"></div>
          <div className="pt">Model Intelligence</div>
          <div className="ps">Catalog, routing rules, and intent-based model selection.</div>
          
          <Overview />
          
          <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
          
          {activeTab === 'catalog' && <ModelCatalog openModal={openModal} />}
          {activeTab === 'intents' && <IntentMap />}
          {activeTab === 'rules' && <RoutingRules />}
          {activeTab === 'providers' && <Providers />}
          {activeTab === 'test' && <TestWorkbench />}
        </div>
      </div>
      
      <Modals activeModal={activeModal} closeModal={closeModal} selectedModel={selectedModel} />
    </>
  );
}

export default App;
`;

const sidebarJsx = `export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sb-logo">
        <div className="sb-lm">t<span className="gd"></span></div>
        <span className="sb-lt">niha</span>
      </div>
      <div className="sb-item"><span className="ic">📊</span><span>Dashboard</span></div>
      <div className="sb-item"><span className="ic">📁</span><span>Workspaces</span></div>
      <div className="sb-item"><span className="ic">🤖</span><span>Agents</span></div>
      <div className="sb-item"><span className="ic">📜</span><span>Rules</span></div>
      <div className="sb-item on"><span className="ic">🧠</span><span>Models</span></div>
      <div className="sb-item"><span className="ic">⚡</span><span>Tokens</span></div>
      <div className="sb-item"><span className="ic">💚</span><span>Health</span></div>
      <div className="sb-sep">Settings</div>
      <div className="sb-item"><span className="ic">⚙</span><span>Settings</span></div>
    </div>
  );
}`;

const topbarJsx = `export default function Topbar() {
  return (
    <div className="topbar">
      <div className="bc"><b>Model Intelligence</b></div>
      <div className="av">JS</div>
    </div>
  );
}`;

const overviewJsx = `export default function Overview() {
  return (
    <>
      <div className="ov">
        <div className="ov-c"><div className="ov-n">29</div><div className="ov-l">Active models</div></div>
        <div className="ov-c"><div className="ov-n">73%</div><div className="ov-l">Fast tier</div></div>
        <div className="ov-c"><div className="ov-n">22%</div><div className="ov-l">Standard</div></div>
        <div className="ov-c"><div className="ov-n">5%</div><div className="ov-l">Powerful</div></div>
        <div className="ov-c"><div className="ov-n">12</div><div className="ov-l">Active rules</div></div>
        <div className="ov-c"><div className="ov-n">94%</div><div className="ov-l">Optimal match</div></div>
      </div>
      <div className="ov-sum">4,847 routing decisions · 94% optimal match · 6% escalated mid-task</div>
    </>
  );
}`;

const tabsJsx = `export default function Tabs({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'catalog', label: 'Model Catalog' },
    { id: 'intents', label: 'Intent Map' },
    { id: 'rules', label: 'Routing Rules' },
    { id: 'providers', label: 'Providers' },
    { id: 'test', label: 'Test Workbench' },
  ];

  return (
    <div className="tabs">
      {tabs.map(t => (
        <div 
          key={t.id} 
          className={\`tab \${activeTab === t.id ? 'on' : ''}\`} 
          onClick={() => setActiveTab(t.id)}
        >
          {t.label}
        </div>
      ))}
    </div>
  );
}`;

const modelCatalogJsx = `import { useState } from 'react';
import modelsData from '../data/models.json';
import ModelCard from './ModelCard';

export default function ModelCatalog({ openModal }) {
  const [search, setSearch] = useState('');
  const [providerFilter, setProviderFilter] = useState('All providers');

  const filteredModels = modelsData.filter(m => {
    const pName = m.identity?.provider || '';
    if (providerFilter !== 'All providers' && !pName.includes(providerFilter)) return false;
    const name = m.identity?.display_name || '';
    if (search && !name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="sp on">
      <div style={{display: 'flex', gap: '8px', marginBottom: '16px'}}>
        <input 
          className="inp" 
          style={{flex: 1, height: '36px', fontSize: '.8125rem'}} 
          placeholder="Search models..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select 
          className="inp" 
          style={{width: '130px', height: '36px', fontSize: '.75rem'}}
          value={providerFilter}
          onChange={e => setProviderFilter(e.target.value)}
        >
          <option>All providers</option>
          <option>Anthropic</option>
          <option>OpenAI</option>
          <option>Google</option>
        </select>
      </div>

      {filteredModels.map(model => (
        <ModelCard key={model.id} model={model} openModal={openModal} />
      ))}
    </div>
  );
}`;

const modelCardJsx = `export default function ModelCard({ model, openModal }) {
  const name = model.identity?.display_name || 'Unknown';
  let tier = model.classify?.tier || 'Fallback';
  const provider = model.identity?.provider || 'Unknown';
  const status = model.classify?.status || 'Unknown';
  
  // Clean pricing numbers (some contain text like " / 1M")
  const getPrice = (p) => {
    if (!p) return '0.00';
    const match = p.match(/^[\\d.]+/);
    return match ? match[0] : p;
  };
  const inPrice = getPrice(model.pricing?.input_price);
  const outPrice = getPrice(model.pricing?.output_price);

  const context = model.capability?.context_window || '?';
  const output = model.capability?.max_output_tokens || '?';
  const latency = model.classify?.latency_class || 'Unknown';

  const getTierClass = (t) => {
    t = t.toLowerCase();
    if (t.includes('fast')) return 'fast';
    if (t.includes('standard')) return 'standard';
    if (t.includes('powerful')) return 'powerful';
    return 'fallback';
  };

  const tierClass = getTierClass(tier);

  // Derive tags from capabilities
  const getTags = () => {
    if (!model.capability_scores) return [];
    const good = model.capability_scores.filter(c => c.score >= 80).slice(0, 4);
    const no = model.capability_scores.filter(c => c.score < 60 && c.score > 0).slice(0, 2);
    return { good, no };
  };

  const tags = getTags();

  return (
    <div className="mc">
      <div className="mc-head">
        <div className="mc-name">{name}</div>
        <span className={\`mc-tier \${tierClass}\`}>{tier}</span>
      </div>
      <div className="mc-meta">{provider} · {status === 'Active' ? '✓' : '○'} {status} · $\{inPrice}/1M in · $\{outPrice}/1M out</div>
      
      <div className="mc-best">
        <div className="mc-best-label">Best for</div>
        <div className="mc-tags">
          {tags.good?.map((t, i) => <span key={'g'+i} className="mc-tag good">{t.capability}</span>)}
          {tags.no?.map((t, i) => <span key={'n'+i} className="mc-tag no">{t.capability}</span>)}
        </div>
      </div>
      
      <div className="mc-specs">
        <span>Context: <b>{context}</b></span>
        <span>Output: <b>{output}</b></span>
        <span>Latency Class: <b>{latency.split('(')[0]}</b></span>
      </div>
      
      <div className="mc-actions">
        <button className="btn btn-g btn-sm" onClick={() => openModal('m-bench', model)}>View benchmarks</button>
        <button className="btn btn-g btn-sm" onClick={() => openModal('m-config', model)}>Configure</button>
        <button className="btn btn-s btn-sm" onClick={() => openModal('m-test-single', model)}>Test with prompt</button>
      </div>
    </div>
  );
}`;

const staticComponents = {
  'IntentMap.jsx': `export default function IntentMap() {
    return (
      <div className="sp on">
        <div className="info info-t">Define what your agents do, and which model handles each type.</div>
        <div className="intent-cat open">
          <div className="intent-cat-head">
            <span className="intent-cat-name">CODE</span>
            <span className="intent-cat-count">6 intents</span>
            <span className="intent-cat-chev">▶</span>
          </div>
          <div className="intent-subs" style={{display: 'block'}}>
            <div className="intent-sub">
              <span className="intent-sub-name">Code generation</span>
              <span style={{fontSize: '.7rem', color: 'var(--carbon-400)'}}>New code from spec</span>
              <select className="inp" style={{width: '120px', height: '28px', fontSize: '.7rem'}} defaultValue="Standard">
                <option>Fast</option><option>Standard</option><option>Powerful</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    );
  }`,
  'RoutingRules.jsx': `export default function RoutingRules() {
    return (
      <div className="sp on">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px'}}>
          <div style={{display: 'flex', gap: '6px'}}>
            <span className="btn btn-g btn-sm" style={{background: 'var(--pine-50)', color: 'var(--pine-700)', borderColor: 'var(--pine-200)'}}>Active (12)</span>
          </div>
          <button className="btn btn-p btn-sm">+ New Rule</button>
        </div>
        <div className="rule-card">
          <div className="rule-dot active"></div>
          <div className="rule-body">
            <div className="rule-name">"Architecture → Powerful" <span className="rule-type route">Route to</span></div>
            <div className="rule-desc">All architecture design intents → Powerful tier</div>
          </div>
        </div>
      </div>
    );
  }`,
  'Providers.jsx': `export default function Providers() {
    return (
      <div className="sp on">
        <div className="prov connected">
          <div className="prov-icon">🟢</div>
          <div className="prov-info">
            <div className="prov-name">Anthropic (Claude)</div>
            <div className="prov-meta">Primary</div>
          </div>
          <div className="prov-status">✓ Connected</div>
        </div>
        <div className="prov connected">
          <div className="prov-icon">🔵</div>
          <div className="prov-info">
            <div className="prov-name">OpenAI (GPT + DALL-E)</div>
            <div className="prov-meta">Fallback</div>
          </div>
          <div className="prov-status">✓ Connected</div>
        </div>
        <div className="prov" style={{borderStyle: 'dashed'}}>
          <div className="prov-icon">⚪</div>
          <div className="prov-info">
            <div className="prov-name">Google (Gemini)</div>
            <div className="prov-meta">Available</div>
          </div>
          <div className="prov-status off">Not connected</div>
        </div>
      </div>
    );
  }`,
  'TestWorkbench.jsx': `export default function TestWorkbench() {
    return (
      <div className="sp on">
        <div className="card">
          <h3>Compare Models Side-by-Side</h3>
          <div className="desc">Paste a real prompt and compare quality + cost.</div>
          <textarea className="inp" rows={4} defaultValue="Review this TypeScript function for security vulnerabilities..." />
          <button className="btn btn-p" style={{marginTop: '6px'}}>Run comparison</button>
        </div>
      </div>
    );
  }`,
  'Modals.jsx': `export default function Modals({ activeModal, closeModal, selectedModel }) {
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
                  <div className="cap-bar"><div className="cap-fill" style={{width: \`\${cap.score}%\`}}></div></div>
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
  }`
};

fs.writeFileSync(path.join(componentsDir, 'Sidebar.jsx'), sidebarJsx);
fs.writeFileSync(path.join(componentsDir, 'Topbar.jsx'), topbarJsx);
fs.writeFileSync(path.join(componentsDir, 'Overview.jsx'), overviewJsx);
fs.writeFileSync(path.join(componentsDir, 'Tabs.jsx'), tabsJsx);
fs.writeFileSync(path.join(componentsDir, 'ModelCatalog.jsx'), modelCatalogJsx);
fs.writeFileSync(path.join(componentsDir, 'ModelCard.jsx'), modelCardJsx);

for (const [file, content] of Object.entries(staticComponents)) {
  fs.writeFileSync(path.join(componentsDir, file), content);
}

fs.writeFileSync(path.join(__dirname, 'src', 'App.jsx'), appJsx);

// Update index.html slightly if needed to use Manrope font
const indexHtmlPath = path.join(__dirname, 'index.html');
if (fs.existsSync(indexHtmlPath)) {
  let content = fs.readFileSync(indexHtmlPath, 'utf8');
  if (!content.includes('Manrope')) {
    content = content.replace('</head>', '  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">\n  </head>');
    fs.writeFileSync(indexHtmlPath, content);
  }
}

console.log("React components generated successfully.");
