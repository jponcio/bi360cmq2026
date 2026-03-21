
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
import HumanResources from './pages/HumanResources';
import HealthModule from './modules/HealthModule';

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
      case 'rh': return <HumanResources />;
      case 'saude': return <HealthModule />;
      default: return <MacroPanel />;
    }
  };

  const tabs = [
    { id: 'painel', label: 'Painel Macro', color: 'bg-blue-600', borderColor: 'border-blue-600' },
    { id: 'projetos', label: 'Projetos', color: 'bg-slate-800', borderColor: 'border-slate-800' },
    { id: 'okrs', label: 'OKRs', color: 'bg-emerald-600', borderColor: 'border-emerald-600' },
    { id: 'swot', label: 'Matriz SWOT', color: 'bg-amber-600', borderColor: 'border-amber-600' },
    { id: 'territorio', label: 'Território Vivo', color: 'bg-indigo-600', borderColor: 'border-indigo-600' },
    { id: 'governanca', label: 'Governança', color: 'bg-slate-900', borderColor: 'border-slate-900' },
    { id: 'kanban', label: 'Kanban Secretarias', color: 'bg-sky-600', borderColor: 'border-sky-600' },
    { id: 'rh', label: 'Gestão de Pessoas', color: 'bg-emerald-600', borderColor: 'border-emerald-600' },
    { id: 'saude', label: 'Saúde Pública', color: 'bg-sky-500', borderColor: 'border-sky-500' },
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
              className={`px-5 py-2.5 rounded-t-xl transition-all duration-300 text-xs font-black uppercase tracking-widest ${
                activeTab === tab.id 
                  ? `${tab.color} text-white shadow-lg -translate-y-1` 
                  : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100 border-b-0'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={`bg-white rounded-xl shadow-sm border-t-4 transition-all duration-500 min-h-[500px] p-6 ${
          tabs.find(t => t.id === activeTab)?.borderColor || 'border-slate-200'
        }`}>
          {renderModule()}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
