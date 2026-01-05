
import React, { useState, useMemo } from 'react';

interface KeyResult {
  id: string;
  description: string;
  target: number;
  current: number;
  unit: 'n' | '%';
}

interface OKRData {
  id: string;
  title: string;
  department: string;
  owner: string;
  horizon: 'Trimestral' | 'Semestral' | 'Anual';
  objective: string;
  keyResults: KeyResult[];
  status: 'Em andamento' | 'Concluído' | 'Atrasado' | 'Pausado' | 'Cancelado';
  involvedAreas: string;
  learning?: string;
  archived: boolean;
}

const OKRModule: React.FC = () => {
  const [showArchived, setShowArchived] = useState(false);
  const [okrs, setOkrs] = useState<OKRData[]>([
    {
      id: '1',
      title: 'Camaquã Digital 2026',
      department: 'Administração',
      owner: 'Sec. Cristiane',
      horizon: 'Anual',
      objective: 'Tornar o atendimento ao cidadão 100% digital e sem papel.',
      keyResults: [
        { id: 'kr1', description: 'Migrar protocolos físicos para digital', target: 100, current: 45, unit: '%' },
        { id: 'kr2', description: 'Treinar servidores em novas plataformas', target: 250, current: 120, unit: 'n' }
      ],
      status: 'Em andamento',
      involvedAreas: 'TI, Protocolo, RH',
      archived: false
    }
  ]);

  const calculateOKRProgress = (keyResults: KeyResult[]) => {
    if (keyResults.length === 0) return 0;
    const total = keyResults.reduce((acc, kr) => {
      const prog = (kr.current / kr.target) * 100;
      return acc + Math.min(prog, 100);
    }, 0);
    return Math.round(total / keyResults.length);
  };

  const updateOKR = (id: string, updates: Partial<OKRData>) => {
    setOkrs(prev => prev.map(o => o.id === id ? { ...o, ...updates } : o));
  };

  const addOKR = () => {
    const newOKR: OKRData = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'Nova Estratégia Estruturante',
      department: 'Gabinete',
      owner: '',
      horizon: 'Trimestral',
      objective: 'Descreva um objetivo inspirador...',
      keyResults: [{ id: 'kr-new', description: 'Novo Resultado-Chave', target: 100, current: 0, unit: '%' }],
      status: 'Em andamento',
      involvedAreas: '',
      archived: false
    };
    setOkrs([newOKR, ...okrs]);
  };

  const renderOKRCard = (okr: OKRData) => {
    const progress = calculateOKRProgress(okr.keyResults);
    const needsLearning = ['Pausado', 'Cancelado'].includes(okr.status);

    return (
      <div key={okr.id} className="bg-white border-2 border-slate-100 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all space-y-6">
        {/* Bloco 1: Estratégia Macro */}
        <div className="flex flex-col md:flex-row justify-between gap-4 border-b border-slate-50 pb-4">
          <div className="space-y-2 flex-grow">
            <input 
              className="w-full text-lg font-black uppercase text-slate-800 bg-transparent border-none p-0 focus:ring-0"
              value={okr.title}
              onChange={e => updateOKR(okr.id, { title: e.target.value })}
              placeholder="Título da Estratégia"
            />
            <div className="flex flex-wrap gap-4">
               <div className="flex flex-col">
                  <label className="text-[9px] font-black text-slate-400 uppercase">Secretaria</label>
                  <input className="text-xs font-bold text-slate-600 border-none p-0 bg-transparent focus:ring-0" value={okr.department} onChange={e => updateOKR(okr.id, { department: e.target.value })} />
               </div>
               <div className="flex flex-col">
                  <label className="text-[9px] font-black text-slate-400 uppercase">Dono</label>
                  <input className="text-xs font-bold text-slate-600 border-none p-0 bg-transparent focus:ring-0" value={okr.owner} onChange={e => updateOKR(okr.id, { owner: e.target.value })} />
               </div>
               <div className="flex flex-col">
                  <label className="text-[9px] font-black text-slate-400 uppercase">Horizonte</label>
                  <select className="text-xs font-bold text-blue-600 border-none p-0 bg-transparent focus:ring-0" value={okr.horizon} onChange={e => updateOKR(okr.id, { horizon: e.target.value as any })}>
                    <option>Trimestral</option>
                    <option>Semestral</option>
                    <option>Anual</option>
                  </select>
               </div>
            </div>
          </div>
          <div className="flex flex-col items-end justify-center min-w-[80px]">
             <span className="text-3xl font-black text-slate-800">{progress}%</span>
             <label className="text-[9px] font-black text-slate-400 uppercase">Progresso</label>
          </div>
        </div>

        {/* Bloco 2: Objetivo */}
        <div className="space-y-1 bg-blue-50/50 p-4 rounded-2xl border border-blue-100/50">
          <label className="text-[10px] font-black text-blue-400 uppercase tracking-widest flex items-center gap-2">
            🎯 Objetivo <span className="text-[8px] font-medium lowercase text-blue-300 italic">(Onde queremos chegar?)</span>
          </label>
          <textarea 
            className="w-full bg-transparent border-none p-0 text-sm font-bold text-blue-900 resize-none h-12 focus:ring-0"
            value={okr.objective}
            onChange={e => updateOKR(okr.id, { objective: e.target.value })}
          />
        </div>

        {/* Bloco 3: Resultados-Chave */}
        <div className="space-y-4">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-between">
            📊 Resultados-Chave <span className="text-[8px] font-medium lowercase italic">(Como medimos o sucesso?)</span>
          </label>
          <div className="grid gap-3">
            {okr.keyResults.map((kr, index) => (
              <div key={kr.id} className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-center gap-4">
                <input 
                  className="flex-grow bg-transparent border-none p-0 text-xs font-bold text-slate-700 focus:ring-0"
                  value={kr.description}
                  onChange={e => {
                    const newKRs = [...okr.keyResults];
                    newKRs[index].description = e.target.value;
                    updateOKR(okr.id, { keyResults: newKRs });
                  }}
                />
                <div className="flex items-center gap-3">
                  <input 
                    type="number"
                    className="w-16 bg-white border border-slate-200 rounded px-2 py-1 text-xs font-bold text-center"
                    value={kr.current}
                    onChange={e => {
                      const newKRs = [...okr.keyResults];
                      newKRs[index].current = Number(e.target.value);
                      updateOKR(okr.id, { keyResults: newKRs });
                    }}
                  />
                  <span className="text-xs text-slate-400 font-bold">de</span>
                  <input 
                    type="number"
                    className="w-16 bg-white border border-slate-200 rounded px-2 py-1 text-xs font-bold text-center"
                    value={kr.target}
                    onChange={e => {
                      const newKRs = [...okr.keyResults];
                      newKRs[index].target = Number(e.target.value);
                      updateOKR(okr.id, { keyResults: newKRs });
                    }}
                  />
                  <span className="text-xs font-black text-slate-400 w-4">{kr.unit === '%' ? '%' : 'n'}</span>
                </div>
              </div>
            ))}
            <button 
              onClick={() => {
                const newKR = { id: Math.random().toString(), description: 'Novo KR...', target: 100, current: 0, unit: '%' as const };
                updateOKR(okr.id, { keyResults: [...okr.keyResults, newKR] });
              }}
              className="text-[10px] font-black text-blue-500 uppercase hover:underline text-left px-2"
            >
              + Adicionar Resultado-Chave
            </button>
          </div>
        </div>

        {/* Bloco 5: Status e Governança */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-50">
           <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase">Status Estratégico</label>
              <select 
                className="w-full bg-slate-50 border border-slate-100 p-2 rounded-xl text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-100"
                value={okr.status}
                onChange={e => updateOKR(okr.id, { status: e.target.value as any })}
              >
                <option>Em andamento</option>
                <option>Concluído</option>
                <option>Atrasado</option>
                <option>Pausado</option>
                <option>Cancelado</option>
              </select>
           </div>
           <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase">Áreas Envolvidas</label>
              <input 
                className="w-full bg-slate-50 border border-slate-100 p-2 rounded-xl text-xs font-bold text-slate-700 outline-none"
                placeholder="Ex: TI, Obras, Gabinete"
                value={okr.involvedAreas}
                onChange={e => updateOKR(okr.id, { involvedAreas: e.target.value })}
              />
           </div>

           {needsLearning && (
             <div className="col-span-2 space-y-1 animate-in slide-in-from-top-2 duration-300">
                <label className="text-[10px] font-black text-red-600 uppercase flex items-center gap-2">
                  🧠 Lições Aprendidas <span className="text-[8px] font-medium lowercase text-red-400 italic">(O que travou? O que aprendemos?)</span>
                </label>
                <textarea 
                  className="w-full bg-red-50 border border-red-100 p-3 rounded-2xl text-xs font-bold text-red-900 h-20 resize-none outline-none placeholder-red-200"
                  placeholder="Justificativa obrigatória para transparência e aprendizado..."
                  value={okr.learning}
                  onChange={e => updateOKR(okr.id, { learning: e.target.value })}
                />
             </div>
           )}
        </div>

        <div className="flex justify-end gap-3 pt-2">
           <button 
             onClick={() => updateOKR(okr.id, { archived: !okr.archived })}
             className="text-[10px] font-black uppercase text-slate-400 hover:text-red-500 transition-colors"
           >
             {okr.archived ? 'Reativar Estratégia' : 'Arquivar OKR'}
           </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Banner Educativo (Reutilizado padrão SWOT) */}
      <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-800 flex flex-col md:flex-row">
        <div className="p-8 md:w-2/3 space-y-4">
          <div className="inline-block bg-green-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest">
            Gestão por Resultados
          </div>
          <h2 className="text-2xl font-black text-white leading-tight">O que são OKRs de Governo?</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            OKRs conectam a visão política do Gabinete à execução das Secretarias. 
            O <strong className="text-white">Objetivo</strong> é inspirador. 
            Os <strong className="text-white">Key Results</strong> são as métricas matemáticas que provam o impacto.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-green-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">O</span>
              <p className="text-[11px] text-slate-300 italic">"Se tudo é prioridade, nada é prioridade."</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-blue-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">KR</span>
              <p className="text-[11px] text-slate-300 italic">"O que não se mede, não se gerencia."</p>
            </div>
          </div>
        </div>
        <div className="md:w-1/3 bg-slate-800/50 flex items-center justify-center p-8 border-l border-slate-700">
          <div className="relative w-32 h-32 flex items-center justify-center">
             <div className="absolute inset-0 border-2 border-dashed border-slate-600 rounded-full animate-spin-slow"></div>
             <span className="text-4xl">🎯</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center px-2">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight text-slate-800">Mapa de OKRs e Metas</h2>
          <p className="text-xs text-slate-500 font-medium italic">Foco total na entrega de valor público</p>
        </div>
        <button 
          onClick={addOKR}
          className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg hover:bg-green-700 transition-all active:scale-95"
        >
          + Nova Estratégia
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {okrs.filter(o => !o.archived).map(renderOKRCard)}
      </div>

      {/* Gaveta de Arquivados */}
      <div className="pt-8 border-t border-slate-200">
        <button 
          onClick={() => setShowArchived(!showArchived)}
          className="flex items-center gap-3 text-slate-400 hover:text-slate-600 transition-colors group"
        >
          <span className={`transform transition-transform ${showArchived ? 'rotate-90' : ''}`}>▶</span>
          <span className="text-xs font-black uppercase tracking-widest">Estratégias Concluídas ou Arquivadas ({okrs.filter(o => o.archived).length})</span>
        </button>
        
        {showArchived && (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in slide-in-from-bottom-4 duration-500">
            {okrs.filter(o => o.archived).map(renderOKRCard)}
            {okrs.filter(o => o.archived).length === 0 && (
              <p className="text-sm text-slate-300 italic p-8 border-2 border-dashed rounded-3xl text-center col-span-2">Nenhuma estratégia arquivada.</p>
            )}
          </div>
        )}
      </div>

      <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl flex items-center gap-4">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-xl">💡</div>
        <p className="text-xs text-blue-800 leading-relaxed italic">
          <strong>Regra de Ouro:</strong> OKR não é cobrança, é <strong>alinhamento</strong>. Se uma meta não foi batida, o sistema quer saber o <strong>aprendizado</strong>, não o culpado.
        </p>
      </div>
    </div>
  );
};

export default OKRModule;
