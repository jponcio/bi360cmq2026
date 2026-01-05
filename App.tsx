
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import InstitutionalCard from './components/InstitutionalCard';
import MacroPanel from './modules/MacroPanel';
import ProjectsModule from './modules/ProjectsModule';
import OKRModule from './modules/OKRModule';
import SwotModule from './modules/SwotModule';
import TerritoryModule from './modules/TerritoryModule';
import GovernanceModule from './modules/GovernanceModule';
import KanbanModule from './modules/KanbanModule';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('painel');

  const renderModule = () => {
    switch (activeTab) {
      case 'painel': return <MacroPanel />;
      case 'projetos': return <ProjectsModule />;
      case 'okrs': return <OKRModule />;
      case 'swot': return <SwotModule />;
      case 'territorio': return <TerritoryModule />;
      case 'governanca': return <GovernanceModule />;
      case 'kanban': return <KanbanModule />;
      default: return <MacroPanel />;
    }
  };

  const tabs = [
    { id: 'painel', label: 'Painel Macro' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'okrs', label: 'OKRs' },
    { id: 'swot', label: 'Matriz SWOT' },
    { id: 'territorio', label: 'Território Vivo' },
    { id: 'governanca', label: 'Governança' },
    { id: 'kanban', label: 'Kanban Secretarias' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow container mx-auto px-4 py-8 space-y-8">
        <InstitutionalCard />

        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-t-lg transition-colors ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white font-semibold' 
                  : 'bg-white text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 min-h-[500px] p-6">
          {renderModule()}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
