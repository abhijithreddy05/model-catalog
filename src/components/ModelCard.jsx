export default function ModelCard({ model, openModal }) {
  const name = model.identity?.display_name || 'Unknown';
  let tier = model.classify?.tier || 'Fallback';
  const provider = model.identity?.provider || 'Unknown';
  const status = model.classify?.status || 'Unknown';
  
  // Clean pricing numbers (some contain text like " / 1M")
  const getPrice = (p) => {
    if (!p) return '0.00';
    const match = p.match(/^[\d.]+/);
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
        <span className={`mc-tier ${tierClass}`}>{tier}</span>
      </div>
      <div className="mc-meta">{provider} · {status === 'Active' ? '✓' : '○'} {status} · ${inPrice}/1M in · ${outPrice}/1M out</div>
      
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
}