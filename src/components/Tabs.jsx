export default function Tabs({ activeTab, setActiveTab }) {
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
          className={`tab ${activeTab === t.id ? 'on' : ''}`} 
          onClick={() => setActiveTab(t.id)}
        >
          {t.label}
        </div>
      ))}
    </div>
  );
}