import React, { useState } from 'react';
import './App.css';
import Accounts from './components/Accounts';
import Cards from './components/Cards';
import Loans from './components/Loans';
import Gateway from './components/Gateway';
import ConfigServer from './components/ConfigServer';
import EurekaServer from './components/EurekaServer';
import KeyCloak from './components/KeyCloak';
import Messages from './components/Messages';

function App() {
  const [activeTab, setActiveTab] = useState('accounts');

  const tabs = [
    { id: 'accounts', label: 'Accounts', icon: '🏦' },
    { id: 'cards', label: 'Cards', icon: '💳' },
    { id: 'loans', label: 'Loans', icon: '💰' },
    { id: 'gateway', label: 'Gateway', icon: '🚪' },
    { id: 'config', label: 'Config Server', icon: '⚙️' },
    { id: 'eureka', label: 'Eureka', icon: '🔍' },
    { id: 'keycloak', label: 'KeyCloak', icon: '🔐' },
    { id: 'messages', label: 'Messages', icon: '📧' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'accounts':
        return <Accounts />;
      case 'cards':
        return <Cards />;
      case 'loans':
        return <Loans />;
      case 'gateway':
        return <Gateway />;
      case 'config':
        return <ConfigServer />;
      case 'eureka':
        return <EurekaServer />;
      case 'keycloak':
        return <KeyCloak />;
      case 'messages':
        return <Messages />;
      default:
        return <Accounts />;
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🏛️ My Banking System</h1>
        <p>Microservices API Client</p>
      </header>
      
      <nav className="tab-navigation">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="app-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;

