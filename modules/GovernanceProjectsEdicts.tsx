
import React, { useState, useMemo } from 'react';

interface ChecklistItem {
  item: string;
  done: boolean;
}

interface Edict {
  id: string;
  name: string;
  organization: string;
  value: number;
  deadline: string;
  status: 'analise' | 'elaboracao' | 'submetido' | 'aprovado' | 'reprovado' | 'arquivado';
  responsible: string;
  department: string;
  checklist: ChecklistItem[];
  notes?: string;
  learnings?: string;
  counterpart?: string;
  linkedProjectId?: string;
}

const GovernanceProjectsEdicts: React.FC = () => {
  const [edicts, setEdicts] = useState<Edict[]>([
    {
      id: 'e1',
      name: 'Edital de Inovação Tecnológica 2025',
      organization: 'FINEP',
      value: 1500000,
      deadline: '2025-06-15',
      status: 'elaboracao',
      responsible: 'Ana Souza',
      department: 'Desenvolvimento Econômico',
      checklist: [
        { item: 'Projeto técnico', done: true },
        { item: 'Orçamento detalhado', done: false },
        { item: 'Documentação jurídica', done: false }
      ],
      counterpart: '10% do valor total em recursos próprios.'
    },
    {
      id: 'e2',
      name: 'Modernização de UBS - Fundo a Fundo',
      organization: 'Ministério da Saúde',
      value: 850000,
      deadline: '2025-04-10',
      status: 'analise',
      responsible: 'Dr. Roberto',
      department: 'Saúde',
      checklist: [
        { item: 'Plano de trabalho', done: false },
        { item: 'Certidões negativas', done: true }
      ]
    },
    {
      id: 'e3',
      name: 'Pavimentação Asfáltica Bairros Sul',
      organization: 'Ministério das Cidades',
      value: 3200000,
      deadline: '2025-03-25',
      status: 'submetido',
      responsible: 'Eng. Marcos',
      department: 'Obras',
      checklist: [
        { item: 'Projeto de engenharia', done: true },
        { item: 'Licença ambiental', done: true },
        { item: 'Aprovação da Caixa', done: true }
      ]
    }
  ]);

  const [selectedEdictId, setSelectedEdictId] = useState<string | null>(null);
  const [showArchive, setShowArchive] = useState(false);

  const columns: { id: Edict['status']; label: string; color: string }[] = [
    { id: 'analise', label: 'Em análise', color: 'bg-slate-100' },
    { id: 'elaboracao', label: 'Em elaboração', color: 'bg-blue-50' },
    { id: 'submetido', label: 'Submetido', color: 'bg-indigo-50' },
    { id: 'aprovado', label: 'Aprovado', color: 'bg-emerald-50' },
    { id: 'reprovado', label: 'Reprovado', color: 'bg-red-50' }
  ];

  const kpis = useMemo(() => {
    return {
      analise: edicts.filter(e => e.status === 'analise').length,
      elaboracao: edicts.filter(e => e.status === 'elaboracao').length,
      submetido: edicts.filter(e => e.status === 'submetido').length,
      aprovado: edicts.filter(e => e.status === 'aprovado').length
    };
  }, [edicts]);

  const getDeadlineStatus = (deadline: string) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'critical-vencido';
    if (diffDays <= 3) return 'critical';
    if (diffDays <= 7) return 'alert';
    return 'normal';
  };

  const updateEdict = (id: string, updates: Partial<Edict>) => {
    setEdicts(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const addEdict = () => {
    const newEdict: Edict = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'Novo Edital Estratégico',
      organization: '',
      value: 0,
      deadline: new Date().toISOString().split('T')[0],
      status: 'analise',
      responsible: '',
      department: '',
      checklist: []
    };
    setEdicts([newEdict, ...edicts]);
    setSelectedEdictId(newEdict.id);
  };

  const selectedEdict = useMemo(() => 
    edicts.find(e => e.id === selectedEdictId), 
    [selectedEdictId, edicts]
  );

  const renderCard = (edict: Edict) => {
    const deadlineStatus = getDeadlineStatus(edict.deadline);
    const deadlineColor = 
      deadlineStatus === 'critical-vencido' ? 'bg-red-600 text-white animate-pulse' :
      deadlineStatus === 'critical' ? 'bg-red-100 text-red-700 border-red-200' :
      deadlineStatus === 'alert' ? 'bg-amber-100 text-amber-700 border-amber-200' :
      'bg-slate-100 text-slate-600 border-slate-200';

    return (
      <div 
        key={edict.id} 
        onClick={() => setSelectedEdictId(edict.id)}
        className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 space-y-4 hover:border-blue-400 transition-all cursor-pointer group"
      >
        <div className="space-y-1">
          <div className="flex justify-between items-start">
            <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">{edict.organization || 'Órgão não definido'}</span>
            <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${deadlineColor}`}>
              {deadlineStatus === 'critical-vencido' ? 'VENCIDO' : edict.deadline}
            </span>
          </div>
          <h4 className="font-black text-sm text-slate-800 leading-tight group-hover:text-blue-600 transition-colors">{edict.name}</h4>
        </div>

        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-500 uppercase">Valor Potencial</p>
            <p className="text-xs font-black text-slate-800">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(edict.value)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[9px] font-bold text-slate-400 uppercase">{edict.responsible || 'Sem resp.'}</p>
            <p className="text-[9px] font-black text-blue-500 uppercase">{edict.department || 'Sem depto.'}</p>
          </div>
        </div>

        {edict.checklist.length > 0 && (
          <div className="pt-3 border-t border-slate-50">
            <div className="flex items-center gap-2">
              <div className="flex-grow bg-slate-100 h-1 rounded-full overflow-hidden">
                <div 
                  className="bg-blue-500 h-full transition-all" 
                  style={{ width: `${(edict.checklist.filter(c => c.done).length / edict.checklist.length) * 100}%` }}
                ></div>
              </div>
              <span className="text-[9px] font-bold text-slate-400">
                {edict.checklist.filter(c => c.done).length}/{edict.checklist.length}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Topo: KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Editais em análise', value: kpis.analise, color: 'text-slate-600', bg: 'bg-slate-50' },
          { label: 'Em elaboração', value: kpis.elaboracao, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Submetidos', value: kpis.submetido, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Aprovados', value: kpis.aprovado, color: 'text-emerald-600', bg: 'bg-emerald-50' }
        ].map((kpi, i) => (
          <div key={i} className={`${kpi.bg} p-6 rounded-[2rem] border border-white/50 shadow-sm space-y-1`}>
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{kpi.label}</p>
            <p className={`text-3xl font-black ${kpi.color}`}>{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Header e Botão Novo */}
      <div className="flex justify-between items-center px-2">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight text-slate-800">Pipeline de Captação de Recursos</h2>
          <p className="text-xs text-slate-500 font-medium italic">Gestão estratégica de editais e convênios</p>
        </div>
        <button 
          onClick={addEdict}
          className="bg-slate-900 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl hover:bg-blue-700 transition-all active:scale-95"
        >
          + Novo Edital
        </button>
      </div>

      {/* Kanban Pipeline */}
      <div className="flex flex-col lg:flex-row gap-4 overflow-x-auto pb-6 min-h-[600px] custom-scrollbar">
        {columns.map(col => (
          <div key={col.id} className={`flex-1 min-w-[280px] ${col.color} rounded-[2.5rem] p-5 flex flex-col space-y-4 border border-slate-200/50`}>
            <div className="flex justify-between items-center border-b border-slate-200/50 pb-3">
              <h3 className="font-black text-xs uppercase tracking-widest text-slate-500">{col.label}</h3>
              <span className="bg-white/80 text-slate-600 text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
                {edicts.filter(e => e.status === col.id).length}
              </span>
            </div>
            <div className="space-y-4 overflow-y-auto max-h-[700px] pr-1 custom-scrollbar">
              {edicts.filter(e => e.status === col.id).map(renderCard)}
              {edicts.filter(e => e.status === col.id).length === 0 && (
                <div className="py-10 text-center border-2 border-dashed border-slate-200 rounded-2xl">
                  <p className="text-[10px] font-bold text-slate-300 uppercase italic">Vazio</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Gaveta de Arquivados */}
      <div className="pt-8 border-t border-slate-200">
        <button 
          onClick={() => setShowArchive(!showArchive)}
          className="flex items-center justify-between w-full group bg-slate-50 p-6 rounded-[2rem] border border-slate-100 hover:border-slate-200 transition-all"
        >
          <div className="flex items-center gap-4">
             <span className={`w-8 h-8 rounded-xl bg-white flex items-center justify-center text-xs transform transition-transform shadow-sm ${showArchive ? 'rotate-90' : ''}`}>▶</span>
             <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-600 transition-colors">
               Editais Arquivados ({edicts.filter(e => e.status === 'arquivado').length})
             </h3>
          </div>
          <span className="text-[10px] font-bold text-slate-300 italic uppercase tracking-widest">Histórico de Captação</span>
        </button>

        {showArchive && (
          <div className="mt-6 space-y-3 animate-in slide-in-from-top-4 duration-500">
            {edicts.filter(e => e.status === 'arquivado').map(edict => (
              <div key={edict.id} className="bg-white border border-slate-100 rounded-2xl p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-blue-100 transition-all shadow-sm">
                <div className="space-y-1">
                  <h4 className="font-black text-sm text-slate-800 uppercase">{edict.name}</h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{edict.organization} • {edict.department}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-[9px] font-bold text-slate-400 uppercase">Valor Final</p>
                    <p className="text-xs font-black text-slate-700">{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(edict.value)}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedEdictId(edict.id)}
                    className="bg-slate-100 text-slate-600 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                  >
                    Ver Detalhes
                  </button>
                </div>
              </div>
            ))}
            {edicts.filter(e => e.status === 'arquivado').length === 0 && (
              <p className="text-center py-10 text-xs font-bold text-slate-300 uppercase italic">Nenhum edital arquivado.</p>
            )}
          </div>
        )}
      </div>

      {/* Modal de Detalhamento / Edição */}
      {selectedEdict && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-white h-screen shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-300">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center sticky top-0 z-10">
              <div className="flex items-center gap-4">
                 <button onClick={() => setSelectedEdictId(null)} className="hover:text-blue-400 transition-colors">✕</button>
                 <div>
                    <span className="text-[9px] font-black uppercase text-blue-400 tracking-widest">Gestão de Edital</span>
                    <h3 className="text-lg font-black uppercase">{selectedEdict.name}</h3>
                 </div>
              </div>
              <div className="flex gap-2">
                 <select 
                    className="text-[10px] font-black uppercase bg-blue-600 text-white px-3 py-1 rounded-full border-none outline-none cursor-pointer"
                    value={selectedEdict.status}
                    onChange={(e) => updateEdict(selectedEdict.id, { status: e.target.value as any })}
                 >
                    <option value="analise">Em análise</option>
                    <option value="elaboracao">Em elaboração</option>
                    <option value="submetido">Submetido</option>
                    <option value="aprovado">Aprovado</option>
                    <option value="reprovado">Reprovado</option>
                    <option value="arquivado">Arquivar</option>
                 </select>
              </div>
            </div>

            <div className="p-8 space-y-10 pb-24">
              {/* Bloco 1: Identidade */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">1. Identificação e Responsabilidade</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Nome do Edital</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-100"
                      value={selectedEdict.name}
                      onChange={e => updateEdict(selectedEdict.id, { name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Órgão / Instituição</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEdict.organization}
                      onChange={e => updateEdict(selectedEdict.id, { organization: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Valor Estimado (R$)</label>
                    <input 
                      type="number"
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEdict.value}
                      onChange={e => updateEdict(selectedEdict.id, { value: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Prazo Final</label>
                    <input 
                      type="date"
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEdict.deadline}
                      onChange={e => updateEdict(selectedEdict.id, { deadline: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Secretaria</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEdict.department}
                      onChange={e => updateEdict(selectedEdict.id, { department: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Responsável</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEdict.responsible}
                      onChange={e => updateEdict(selectedEdict.id, { responsible: e.target.value })}
                    />
                  </div>
                  <div className="col-span-2 space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Contrapartida do Município</label>
                    <textarea 
                      className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm text-slate-800 h-20 resize-none outline-none"
                      value={selectedEdict.counterpart}
                      onChange={e => updateEdict(selectedEdict.id, { counterpart: e.target.value })}
                    />
                  </div>
                </div>
              </section>

              {/* Bloco 2: Checklist */}
              <section className="space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">2. Checklist de Documentação</h4>
                  <button 
                    onClick={() => {
                      const newItem = { item: 'Novo documento...', done: false };
                      updateEdict(selectedEdict.id, { checklist: [...selectedEdict.checklist, newItem] });
                    }}
                    className="text-[10px] font-black text-blue-600 hover:underline uppercase"
                  >
                    + Adicionar Item
                  </button>
                </div>
                <div className="space-y-2">
                  {selectedEdict.checklist.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100 transition-all hover:border-blue-200">
                      <input 
                        type="checkbox" 
                        checked={item.done}
                        onChange={e => {
                          const newChecklist = [...selectedEdict.checklist];
                          newChecklist[idx].done = e.target.checked;
                          updateEdict(selectedEdict.id, { checklist: newChecklist });
                        }}
                        className="w-4 h-4 rounded-md border-slate-300 text-blue-600 focus:ring-blue-500"
                      />
                      <input 
                        className={`text-sm w-full bg-transparent border-none p-0 focus:ring-0 ${item.done ? 'line-through text-slate-400 font-medium' : 'text-slate-700 font-bold'}`}
                        value={item.item}
                        onChange={e => {
                          const newChecklist = [...selectedEdict.checklist];
                          newChecklist[idx].item = e.target.value;
                          updateEdict(selectedEdict.id, { checklist: newChecklist });
                        }}
                      />
                      <button 
                        onClick={() => {
                          const newChecklist = selectedEdict.checklist.filter((_, i) => i !== idx);
                          updateEdict(selectedEdict.id, { checklist: newChecklist });
                        }}
                        className="text-slate-300 hover:text-red-500 p-1"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  {selectedEdict.checklist.length === 0 && (
                    <p className="text-center py-6 text-xs text-slate-400 italic">Nenhum item no checklist.</p>
                  )}
                </div>
              </section>

              {/* Bloco 3: Vinculação e Notas */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">3. Vinculação e Aprendizado</h4>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Projeto Vinculado</label>
                    <select 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEdict.linkedProjectId || ''}
                      onChange={e => updateEdict(selectedEdict.id, { linkedProjectId: e.target.value })}
                    >
                      <option value="">Nenhum projeto selecionado</option>
                      <option value="p1">Revitalização do Centro Histórico</option>
                      <option value="p2">Modernização da Iluminação Pública</option>
                      <option value="new">+ Criar Novo Projeto</option>
                    </select>
                  </div>
                  
                  {selectedEdict.status === 'reprovado' && (
                    <div className="space-y-1 animate-in slide-in-from-top-2">
                      <label className="text-[10px] font-bold text-red-600 uppercase">Motivo da Reprovação</label>
                      <textarea 
                        className="w-full bg-red-50 border border-red-100 p-3 rounded-lg text-sm text-red-900 h-24 resize-none outline-none placeholder-red-300"
                        placeholder="Por que o edital foi reprovado?"
                        value={selectedEdict.notes}
                        onChange={e => updateEdict(selectedEdict.id, { notes: e.target.value })}
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Lições Aprendidas / Observações</label>
                    <textarea 
                      className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm text-slate-800 h-24 resize-none outline-none"
                      placeholder="O que aprendemos com este processo?"
                      value={selectedEdict.learnings}
                      onChange={e => updateEdict(selectedEdict.id, { learnings: e.target.value })}
                    />
                  </div>
                </div>
              </section>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50 sticky bottom-0 flex gap-4">
               <button 
                 onClick={() => setSelectedEdictId(null)}
                 className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-blue-700 transition-all active:scale-95"
               >
                 Salvar e Fechar
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GovernanceProjectsEdicts;
