
import React, { useState, useEffect, useRef } from 'react';

// Extensão da interface Window para o Leaflet
declare global {
  interface Window {
    L: any;
  }
}

const MacroPanel: React.FC = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [showPrompt, setShowPrompt] = useState(false);
  const mapRef = useRef<any>(null);

  // Mock de dados consolidados
  const managementHealth = 82;
  
  const financialKpis = [
    { 
      label: 'Saldo em Caixa', 
      value: 'R$ 14.2M', 
      detail: 'Disponibilidade Real', 
      color: 'text-emerald-600',
      sensitive: true 
    },
    { 
      label: 'Despesa Pessoal', 
      value: '48.2%', 
      detail: 'Limite Prudencial: 51.3%', 
      color: 'text-amber-600',
      sensitive: false 
    },
    { 
      label: 'Receita Corrente', 
      value: 'R$ 28.5M', 
      detail: 'Acumulado Mês', 
      color: 'text-blue-600',
      sensitive: true 
    },
  ];

  const executionAlerts = [
    { module: 'Projetos', label: 'Revitalização Centro', status: 'Risco de Prazo', severity: 'high' },
    { module: 'OKRs', label: 'Camaquã Digital', status: 'Atraso em KR-2', severity: 'medium' },
    { module: 'Território', label: 'Adutora Viegas', status: 'Emergência Ativa', severity: 'critical' },
  ];

  // Efeito para inicializar o mapa no Painel Macro
  useEffect(() => {
    const L = window.L;
    if (!L || !document.getElementById('macro-map')) return;

    if (mapRef.current) {
      mapRef.current.remove();
    }

    const map = L.map('macro-map', {
      zoomControl: false,
      attributionControl: false
    }).setView([-30.8510, -51.8095], 13);
    
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

    // Mock de pins para o macro
    const macroDemands = [
      { lat: -30.8524, lng: -51.8124, critical: true },
      { lat: -30.8509, lng: -51.8091, critical: false },
      { lat: -30.8650, lng: -51.8200, critical: false },
    ];

    macroDemands.forEach(d => {
      const icon = L.divIcon({
        className: '',
        html: `<div style="width: 12px; height: 12px; background: ${d.critical ? '#dc2626' : '#3b82f6'}; border: 2px solid white; border-radius: 50%; ${d.critical ? 'box-shadow: 0 0 10px #ef4444;' : ''}"></div>`,
        iconSize: [12, 12],
        iconAnchor: [6, 6]
      });
      L.marker([d.lat, d.lng], { icon }).addTo(map);
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'bi360gabinete') {
      setIsUnlocked(true);
      setShowPrompt(false);
      setPassword('');
    } else {
      alert('Senha incorreta.');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Banner Educativo Contextualizado */}
      <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-800 flex flex-col md:flex-row">
        <div className="p-10 md:w-2/3 space-y-4">
          <div className="inline-block bg-blue-600 text-white text-[10px] font-black uppercase px-4 py-1.5 rounded-full tracking-[0.2em]">
            Single Source of Truth
          </div>
          <h2 className="text-3xl font-black text-white leading-tight uppercase tracking-tighter">O que é o BI 360° Camaquã?</h2>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xl">
            Este é o <strong className="text-white text-blue-400 font-black">Sistema Operacional de Gestão</strong> da Prefeitura. Ele centraliza dados de todas as secretarias em tempo real para apoiar decisões rápidas do Prefeito e Secretários. 
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest leading-tight">Decisões Rápidas</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest leading-tight">Dados em Tempo Real</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🎯</span>
              <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest leading-tight">Foco no Resultado</p>
            </div>
          </div>
        </div>
        <div className="md:w-1/3 bg-blue-600 flex flex-col items-center justify-center p-10 text-white text-center">
           <div className="text-6xl mb-4">🌍</div>
           <p className="text-xs font-black uppercase tracking-[0.3em]">Camaquã Conectada</p>
           <p className="text-[9px] mt-2 opacity-70 italic">Onde a estratégia encontra a execução</p>
        </div>
      </div>

      {/* 1. Termômetro Geral e KPIs Financeiros */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 bg-white border-2 border-slate-50 rounded-[2rem] p-8 flex flex-col justify-between relative overflow-hidden shadow-sm">
          <div className="relative z-10">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Saúde da Máquina</span>
            <h3 className="text-3xl font-black mt-2 leading-none uppercase text-slate-800">Status Geral</h3>
          </div>
          <div className="relative z-10 mt-8 mb-4">
             <div className="flex items-baseline gap-2">
                <span className="text-6xl font-black text-emerald-500">{managementHealth}%</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Estável</span>
             </div>
             <div className="w-full bg-slate-100 h-3 rounded-full mt-4 overflow-hidden border border-slate-200">
                <div 
                  className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-emerald-500 transition-all duration-1000"
                  style={{ width: `${managementHealth}%` }}
                ></div>
             </div>
          </div>
          <p className="text-[10px] text-slate-400 italic relative z-10">Monitoramento 360° Gabinete</p>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {financialKpis.map((kpi, idx) => (
            <div key={idx} className="bg-white border-2 border-slate-50 rounded-[2rem] p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-center relative group">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{kpi.label}</span>
                {kpi.sensitive && (
                  <button 
                    onClick={() => isUnlocked ? setIsUnlocked(false) : setShowPrompt(true)}
                    className={`text-[10px] p-1 rounded transition-colors ${isUnlocked ? 'text-blue-500 hover:bg-blue-50' : 'text-slate-300 hover:bg-slate-50'}`}
                  >
                    {isUnlocked ? '🔓' : '🔒'}
                  </button>
                )}
              </div>
              <div className="mt-2 relative">
                <span className={`text-3xl font-black transition-all duration-500 ${kpi.sensitive && !isUnlocked ? 'blur-md select-none opacity-30' : kpi.color}`}>
                  {kpi.sensitive && !isUnlocked ? 'R$ 88.8M' : kpi.value}
                </span>
                {kpi.sensitive && !isUnlocked && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter bg-white/80 px-2 py-1 rounded border border-slate-100">Dados Restritos</span>
                  </div>
                )}
              </div>
              <p className="text-[11px] font-bold text-slate-400 mt-2">{kpi.detail}</p>
            </div>
          ))}
          
          <div className="bg-white border-2 border-slate-50 rounded-[2rem] p-8 shadow-sm flex flex-col justify-center border-l-red-500 border-l-4">
            <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Projetos Críticos</span>
            <span className="text-4xl font-black text-slate-800 mt-2">04</span>
            <p className="text-[11px] font-bold text-slate-400 mt-2">Ação Imediata Necessária</p>
          </div>

          <div className="bg-white border-2 border-slate-50 rounded-[2rem] p-8 shadow-sm flex flex-col justify-center border-l-amber-500 border-l-4">
            <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest">OKRs em Alerta</span>
            <span className="text-4xl font-black text-slate-800 mt-2">07</span>
            <p className="text-[11px] font-bold text-slate-400 mt-2">Métricas abaixo da meta</p>
          </div>

          <div className="bg-blue-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-blue-100 flex flex-col justify-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-blue-200">Território Vivo</span>
            <span className="text-4xl font-black mt-2">12</span>
            <p className="text-[11px] font-bold text-blue-100 mt-2">Demandas resolvidas/semana</p>
          </div>
        </div>
      </div>

      {/* Password Prompt Modal */}
      {showPrompt && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-900/80 backdrop-blur-md p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-slate-200 animate-in zoom-in-95">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto text-2xl">🔐</div>
              <h3 className="text-lg font-black uppercase text-slate-800">Acesso Restrito</h3>
              <p className="text-xs text-slate-500 font-medium">Insira a senha do Gabinete para visualizar dados financeiros sensíveis.</p>
              <form onSubmit={handleUnlock} className="space-y-4">
                <input 
                  type="password" 
                  autoFocus
                  className="w-full border-2 border-slate-100 rounded-xl p-4 text-center text-lg font-black focus:ring-0 focus:border-blue-500 transition-all outline-none"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <div className="flex gap-2">
                  <button type="button" onClick={() => setShowPrompt(false)} className="flex-1 py-3 bg-slate-100 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest">Cancelar</button>
                  <button type="submit" className="flex-1 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-200">Desbloquear</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Alertas Críticos */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 bg-red-600 rounded-full animate-ping"></span>
              Alertas Prioritários
            </h3>
          </div>
          <div className="space-y-3">
            {executionAlerts.map((alert, idx) => (
              <div key={idx} className="bg-white border border-slate-100 rounded-2xl p-5 flex items-center justify-between hover:border-red-200 transition-all group">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-[10px] ${alert.severity === 'critical' ? 'bg-red-600 text-white' : 'bg-blue-100 text-blue-600'}`}>
                    {alert.module.substring(0, 4)}
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-slate-800 uppercase">{alert.label}</h4>
                    <p className="text-[11px] font-bold text-slate-400">{alert.status}</p>
                  </div>
                </div>
                <button className="text-[10px] font-black text-blue-600 uppercase opacity-0 group-hover:opacity-100 transition-opacity">Ver Detalhes →</button>
              </div>
            ))}
          </div>
          <div className="bg-slate-50 border border-slate-200 p-6 rounded-[2rem] flex items-center gap-6">
             <div className="text-4xl">💡</div>
             <p className="text-xs text-slate-600 font-medium leading-relaxed italic">
               <strong>Análise de IA:</strong> Sugere gargalo logístico por chuvas recentes. Recomenda-se remanejamento de frentes no setor norte.
             </p>
          </div>
        </div>

        {/* Mapa Ativo no Painel Macro */}
        <div className="space-y-6">
           <div className="flex items-center justify-between px-2">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 text-slate-400">Território Vivo (Real-time)</h3>
            <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">Visualização Ativa</span>
          </div>
          <div className="relative">
            <div id="macro-map" className="bg-slate-200 rounded-[2.5rem] h-[400px] border-2 border-white shadow-xl z-0 overflow-hidden"></div>
            {/* Overlay estético para o painel de 75" */}
            <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl border border-white shadow-2xl pointer-events-none">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Inteligência Espacial</p>
              <div className="flex gap-4 mt-2">
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                    <span className="text-[9px] font-black text-slate-700">Crítico</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-[9px] font-black text-slate-700">Operacional</span>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Roda-pé Técnico */}
      <div className="flex items-center justify-center pt-8 opacity-20">
         <div className="h-px bg-slate-300 flex-grow max-w-[200px]"></div>
         <span className="px-8 text-[9px] font-black uppercase tracking-[0.5em] text-slate-500">BI 360° • Inteligência Pública de Camaquã</span>
         <div className="h-px bg-slate-300 flex-grow max-w-[200px]"></div>
      </div>
    </div>
  );
};

export default MacroPanel;
