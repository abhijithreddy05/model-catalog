import { useState } from 'react';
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
}