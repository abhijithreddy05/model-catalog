import { useState } from 'react';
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
