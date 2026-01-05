
import React, { useState, useMemo } from 'react';

type KanbanStatus = 'Backlog' | 'Em andamento' | 'Concluído' | 'Parado' | 'Depende de' | 'Cancelado';

interface KanbanCard {
  id: string;
  title: string;
  responsible: string;
  status: KanbanStatus;
  department: string;
  justification?: string;
  isCritical?: boolean;
  archived: boolean;
}

const SECRETARIAS = [
  'Saúde', 'Educação', 'Obras', 'Fazenda', 'Planejamento', 
  'Assistência Social', 'Agricultura', 'Meio Ambiente', 'Cultura', 
  'Esporte e Lazer', 'Desenvolvimento Econômico', 'Mobilidade Urbana', 
  'Administração', 'Governança'
];

const KanbanModule: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<string | null>(null);
  const [cards, setCards] = useState<KanbanCard[]>([
    { id: '1', title: 'Mutirão de Cirurgias Eletivas', responsible: 'Dr. Paulo', status: 'Em andamento', department: 'Saúde', archived: false, isCritical: true },
    { id: '2', title: 'Reforma da Escola Municipal', responsible: 'Ana Silva', status: 'Parado', department: 'Educação', justification: 'Aguardando liberação de verba estadual', archived: false },
    { id: '3', title: 'Operação Tapa Buraco Centro', responsible: 'Ricardo Obras', status: 'Em andamento', department: 'Obras', archived: false, isCritical: true },
    { id: '4', title: 'Iluminação LED Parque', responsible: 'Ricardo Obras', status: 'Backlog', department: 'Obras', archived: false },
    { id: '5', title: 'Licitação Novos Ônibus', responsible: 'Transp. Mun.', status: 'Depende de', department: 'Mobilidade Urbana', justification: 'Depende de parecer jurídico', archived: false },
  ]);

  const columns: KanbanStatus[] = ['Backlog', 'Em andamento', 'Concluído'];
  const specialStatus: KanbanStatus[] = ['Parado', 'Depende de', 'Cancelado'];

  const addCard = (dept: string, status: KanbanStatus = 'Backlog') => {
    const newCard: KanbanCard = {
      id: Math.random().toString(36).substr(2, 9),
      title: 'Novo Item de Gestão',
      responsible: 'Definir...',
      status: status,
      department: dept,
      archived: false
    };
    setCards([...cards, newCard]);
  };

  const updateCard = (id: string, updates: Partial<KanbanCard>) => {
    setCards(cards.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  // Lógica de Prioridade para o Preview (Top 5)
  const getTopCards = (dept: string) => {
    return cards
      .filter(c => c.department === dept && !c.archived)
      .sort((a, b) => {
        const priority = (s: KanbanStatus, crit?: boolean) => {
          if (crit) return 1;
          if (['Parado', 'Depende de'].includes(s)) return 2;
          if (s === 'Em andamento') return 3;
          return 4;
        };
        return priority(a.status, a.isCritical) - priority(b.status, b.isCritical);
      })
      .slice(0, 5);
  };

  const renderCard = (card: KanbanCard) => {
    const isSpecial = specialStatus.includes(card.status);
    return (
      <div key={card.id} className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 space-y-3 group hover:border-blue-400 transition-all">
        <div className="flex justify-between items-start">
          <textarea 
            className="w-full font-bold text-sm bg-transparent border-none focus:ring-0 p-0 resize-none overflow-hidden"
            rows={2}
            value={card.title}
            onChange={(e) => updateCard(card.id, { title: e.target.value })}
          />
          <button 
            onClick={() => updateCard(card.id, { isCritical: !card.isCritical })}
            className={`ml-2 ${card.isCritical ? 'text-red-500' : 'text-slate-300'}`}
            title="Marcar como Crítico"
          >
            🚩
          </button>
        </div>
        
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
             <label className="text-[9px] text-slate-400 font-black uppercase">Status</label>
             <select 
                className="text-[10px] uppercase font-bold text-blue-600 bg-blue-50 border-none rounded px-2 py-1 outline-none"
                value={card.status}
                onChange={(e) => updateCard(card.id, { status: e.target.value as KanbanStatus })}
              >
                {[...columns, ...specialStatus].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
          </div>

          <div className="flex justify-between items-center">
            <label className="text-[9px] text-slate-400 font-black uppercase">Responsável</label>
            <input 
              className="text-[11px] text-slate-600 bg-transparent border-none p-0 focus:ring-0 text-right font-medium"
              value={card.responsible}
              onChange={(e) => updateCard(card.id, { responsible: e.target.value })}
            />
          </div>
        </div>

        {isSpecial && (
          <div className="space-y-1 mt-2 p-2 bg-red-50 rounded-lg border border-red-100">
            <label className="text-[9px] font-black text-red-600 uppercase">Justificativa de Impedimento</label>
            <textarea 
              className="w-full text-[11px] bg-transparent border-none focus:ring-0 p-0 outline-none placeholder-red-300 text-red-800"
              placeholder="Descreva o motivo obrigatório..."
              required
              value={card.justification || ''}
              onChange={(e) => updateCard(card.id, { justification: e.target.value })}
            />
          </div>
        )}

        <div className="flex justify-end pt-2 border-t border-slate-100 gap-2">
          <button 
            onClick={() => updateCard(card.id, { archived: true })}
            className="text-[10px] text-slate-400 hover:text-red-500 font-bold uppercase transition-colors"
          >
            Arquivar
          </button>
        </div>
      </div>
    );
  };

  if (selectedDept) {
    const deptCards = cards.filter(c => c.department === selectedDept && !c.archived);
    return (
      <div className="flex flex-col h-full animate-in fade-in duration-300">
        <div className="flex justify-between items-center mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div>
            <button onClick={() => setSelectedDept(null)} className="text-blue-600 font-bold text-sm mb-1 hover:underline flex items-center">
              ← Voltar ao Consolidado
            </button>
            <h2 className="text-2xl font-black text-slate-800 uppercase tracking-tight">Quadro: {selectedDept}</h2>
          </div>
          <button 
            onClick={() => addCard(selectedDept)}
            className="bg-slate-900 text-white px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-blue-700 transition-all"
          >
            + Novo Card
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 overflow-x-auto pb-4 min-h-[600px]">
          {columns.map(col => (
            <div key={col} className="flex-1 min-w-[300px] bg-slate-100/70 rounded-2xl p-4 flex flex-col space-y-4 border border-slate-200/50">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <h3 className="font-black text-xs uppercase tracking-widest text-slate-500">{col}</h3>
                <span className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {deptCards.filter(c => c.status === col).length}
                </span>
              </div>
              <div className="space-y-4 overflow-y-auto max-h-[700px] pr-1 custom-scrollbar">
                {deptCards.filter(c => c.status === col).map(renderCard)}
                {/* Cards com status especiais aparecem na coluna 'Em andamento' para foco de resolução */}
                {col === 'Em andamento' && deptCards.filter(c => specialStatus.includes(c.status)).map(renderCard)}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight text-slate-800">Kanban Consolidado das Secretarias</h2>
          <p className="text-sm text-slate-500 font-medium">Visão executiva dos 5 principais itens por pasta</p>
        </div>
        <div className="flex gap-4 items-center">
          <div className="flex gap-2">
            <span className="w-3 h-3 bg-red-500 rounded-full"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Crítico</span>
          </div>
          <div className="flex gap-2">
            <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
            <span className="text-[10px] font-bold text-slate-400 uppercase">Impedido</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {SECRETARIAS.map(dept => {
          const topCards = getTopCards(dept);
          return (
            <div 
              key={dept} 
              onClick={() => setSelectedDept(dept)}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-blue-200 transition-all cursor-pointer group flex flex-col"
            >
              <div className="bg-slate-50 px-5 py-4 border-b border-slate-200 flex justify-between items-center group-hover:bg-blue-50 transition-colors">
                <h3 className="font-black text-sm uppercase tracking-tight text-slate-700">{dept}</h3>
                <span className="text-[10px] font-bold text-blue-500 uppercase opacity-0 group-hover:opacity-100 transition-opacity">Ver Quadro →</span>
              </div>
              
              <div className="p-4 space-y-2 flex-grow min-h-[220px]">
                {topCards.length > 0 ? (
                  topCards.map(card => (
                    <div key={card.id} className={`p-2.5 rounded-lg border text-xs flex justify-between items-center transition-all ${
                      card.isCritical ? 'bg-red-50 border-red-100 text-red-900 font-bold' : 
                      specialStatus.includes(card.status) ? 'bg-orange-50 border-orange-100 text-orange-900 font-semibold' :
                      'bg-slate-50 border-slate-100 text-slate-700'
                    }`}>
                      <span className="truncate pr-4">{card.title}</span>
                      <span className={`text-[8px] px-1.5 py-0.5 rounded uppercase font-black whitespace-nowrap ${
                        card.isCritical ? 'bg-red-200' : 'bg-slate-200'
                      }`}>
                        {card.status === 'Em andamento' ? 'EXEC' : card.status.substring(0, 4)}
                      </span>
                    </div>
                  ))
                ) : (
                  <div className="h-full flex items-center justify-center border-2 border-dashed border-slate-100 rounded-xl">
                    <p className="text-[10px] font-bold text-slate-300 uppercase italic">Nenhum item ativo</p>
                  </div>
                )}
              </div>
              
              <div className="px-5 py-3 bg-slate-50/50 border-t border-slate-100 flex justify-between items-center">
                 <span className="text-[9px] font-bold text-slate-400 uppercase">Total: {cards.filter(c => c.department === dept && !c.archived).length} cards</span>
                 <button className="text-[9px] font-black text-blue-600 uppercase hover:underline">+ Adicionar</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default KanbanModule;
