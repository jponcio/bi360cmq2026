
import React, { useState } from 'react';
import GovernanceProjectsEdicts from './GovernanceProjectsEdicts';
import GovernanceAIEditais from './GovernanceAIEditais';

type MeetingType = 'Secretariado' | 'Estratégica' | 'Crise';
type Status = 'Em andamento' | 'Concluído' | 'Atrasado' | 'Cancelado';

interface ActionItem {
  id: string;
  task: string;
  responsible: string;
  deadline: string;
  status: Status;
  impediment?: string;
  lessonLearned?: string;
}

interface Meeting {
  id: string;
  date: string;
  type: MeetingType;
  participants: string;
  objective: string;
  actions: ActionItem[];
}

interface WeeklyLearning {
  id: string;
  date: string;
  learned: string;
  worked: string;
  failed: string;
  differentNextTime: string;
  category: string;
}

const GovernanceModule: React.FC = () => {
  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: 'm1',
      date: '2025-05-20',
      type: 'Secretariado',
      participants: 'Abner, Luciano, Cristiane, Roberto, Ana',
      objective: 'Alinhamento semestral de metas fiscais.',
      actions: [
        { id: 'a1', task: 'Revisão do custeio administrativo', responsible: 'Fazenda', deadline: '2025-06-10', status: 'Em andamento' }
      ]
    }
  ]);

  const [weeklyLearnings, setWeeklyLearnings] = useState<WeeklyLearning[]>([
    {
      id: 'l1',
      date: '2025-05-18',
      category: 'Comunicação',
      learned: 'Avisos físicos funcionam melhor que digitais para idosos.',
      worked: 'Carro de som no bairro Ouro Verde.',
      failed: 'Postagem apenas no Instagram para avisar sobre falta de água.',
      differentNextTime: 'Protocolo misto (digital + sonoro) obrigatório.'
    }
  ]);

  const [showArchivedLearnings, setShowArchivedLearnings] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'ritos' | 'editais' | 'ia'>('ritos');

  const addMeeting = () => {
    const newMeeting: Meeting = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      type: 'Estratégica',
      participants: '',
      objective: 'Nova Reunião Estratégica',
      actions: []
    };
    setMeetings([newMeeting, ...meetings]);
  };

  const addAction = (meetingId: string) => {
    setMeetings(prev => prev.map(m => {
      if (m.id === meetingId) {
        return {
          ...m,
          actions: [
            ...m.actions,
            { id: Math.random().toString(36).substr(2, 9), task: '', responsible: '', deadline: '', status: 'Em andamento' }
          ]
        };
      }
      return m;
    }));
  };

  const updateAction = (meetingId: string, actionId: string, updates: Partial<ActionItem>) => {
    setMeetings(prev => prev.map(m => {
      if (m.id === meetingId) {
        return {
          ...m,
          actions: m.actions.map(a => a.id === actionId ? { ...a, ...updates } : a)
        };
      }
      return m;
    }));
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500 pb-20">
      {/* Sub-navegação do Módulo */}
      <div className="flex gap-4 border-b border-slate-100 pb-4">
        <button 
          onClick={() => setActiveSubTab('ritos')}
          className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
            activeSubTab === 'ritos' 
              ? 'bg-slate-900 text-white shadow-md' 
              : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
          }`}
        >
          Ritos & Escola de Governo
        </button>
        <button 
          onClick={() => setActiveSubTab('editais')}
          className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
            activeSubTab === 'editais' 
              ? 'bg-blue-600 text-white shadow-md' 
              : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
          }`}
        >
          📊 Projetos & Editais
        </button>
        <button 
          onClick={() => setActiveSubTab('ia')}
          className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
            activeSubTab === 'ia' 
              ? 'bg-indigo-600 text-white shadow-md' 
              : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
          }`}
        >
          🤖 IA de Editais
        </button>
      </div>

      {activeSubTab === 'editais' ? (
        <GovernanceProjectsEdicts />
      ) : activeSubTab === 'ia' ? (
        <GovernanceAIEditais />
      ) : (
        <>
          {/* Header do Módulo */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-6">
        <div>
          <h2 className="text-2xl font-black uppercase tracking-tight text-slate-800 flex items-center gap-3">
            <span className="bg-slate-900 text-white p-1 rounded">GVR</span> 
            Governança & Escola de Governo
          </h2>
          <p className="text-sm text-slate-500 italic mt-1 italic">"Governar também é aprender. Erro não registrado é erro repetido."</p>
        </div>
        <button 
          onClick={addMeeting}
          className="bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-blue-700 transition-all active:scale-95 flex items-center gap-2"
        >
          <span>+ Nova Reunião de Rito</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lado Esquerdo: Reuniões e Decisões */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              Ritos de Gestão & Decisões
            </h3>
            <p className="text-[10px] font-bold text-slate-400 italic">Reuniões boas geram decisões claras, não mais reuniões.</p>
          </div>

          {meetings.map(meeting => (
            <div key={meeting.id} className="bg-white border-2 border-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm hover:border-slate-200 transition-all">
              <div className="bg-slate-50 p-8 border-b border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-3">
                  <div className="flex items-center gap-3">
                    <select 
                      className="text-[10px] font-black uppercase bg-blue-600 text-white px-3 py-1 rounded-full border-none outline-none cursor-pointer"
                      value={meeting.type}
                      onChange={(e) => setMeetings(prev => prev.map(m => m.id === meeting.id ? {...m, type: e.target.value as MeetingType} : m))}
                    >
                      <option>Secretariado</option>
                      <option>Estratégica</option>
                      <option>Crise</option>
                    </select>
                    <input 
                      type="date" 
                      className="text-xs font-bold text-slate-400 bg-transparent border-none p-0 focus:ring-0" 
                      value={meeting.date}
                      onChange={(e) => setMeetings(prev => prev.map(m => m.id === meeting.id ? {...m, date: e.target.value} : m))}
                    />
                  </div>
                  <textarea 
                    className="w-full bg-transparent border-none p-0 text-xl font-black text-slate-800 focus:ring-0 resize-none h-auto min-h-[40px] leading-tight"
                    value={meeting.objective}
                    placeholder="Qual o objetivo principal desta reunião?"
                    onChange={(e) => setMeetings(prev => prev.map(m => m.id === meeting.id ? {...m, objective: e.target.value} : m))}
                  />
                </div>
                <div className="bg-white/50 p-4 rounded-2xl border border-slate-200/50">
                   <label className="text-[9px] font-black text-slate-400 uppercase block mb-1">Participantes</label>
                   <textarea 
                     className="w-full text-xs font-bold text-slate-600 bg-transparent border-none p-0 focus:ring-0 h-12 resize-none leading-relaxed"
                     value={meeting.participants}
                     placeholder="Quem participou?"
                     onChange={(e) => setMeetings(prev => prev.map(m => m.id === meeting.id ? {...m, participants: e.target.value} : m))}
                   />
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    🛡️ Compromissos & Decisões
                  </span>
                  <button 
                    onClick={() => addAction(meeting.id)}
                    className="text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase bg-blue-50 px-4 py-2 rounded-xl transition-all"
                  >
                    + Registrar Decisão
                  </button>
                </div>

                <div className="space-y-4">
                  {meeting.actions.map(action => (
                    <div key={action.id} className="group bg-slate-50 border border-slate-100 rounded-3xl p-6 transition-all hover:bg-white hover:shadow-md hover:border-blue-100">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-grow space-y-2">
                          <label className="text-[9px] font-black text-slate-300 uppercase">Ação / Decisão</label>
                          <textarea 
                            className="w-full bg-transparent border-none p-0 text-sm font-bold text-slate-700 focus:ring-0 resize-none h-auto min-h-[20px] leading-snug"
                            value={action.task}
                            placeholder="O que foi decidido?"
                            onChange={(e) => updateAction(meeting.id, action.id, { task: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-2 md:flex md:flex-col gap-4 min-w-[150px]">
                           <div className="space-y-1">
                              <label className="text-[9px] font-black text-slate-300 uppercase">Status</label>
                              <select 
                                className="w-full text-[10px] font-black uppercase bg-white border border-slate-200 rounded-lg px-2 py-1.5 outline-none shadow-sm"
                                value={action.status}
                                onChange={(e) => updateAction(meeting.id, action.id, { status: e.target.value as Status })}
                              >
                                <option>Em andamento</option>
                                <option>Concluído</option>
                                <option>Atrasado</option>
                                <option>Cancelado</option>
                              </select>
                           </div>
                           <div className="space-y-1">
                              <label className="text-[9px] font-black text-slate-300 uppercase">Prazo</label>
                              <input 
                                type="date" 
                                className="w-full text-[10px] font-bold text-slate-500 bg-white border border-slate-200 rounded-lg px-2 py-1 shadow-sm"
                                value={action.deadline}
                                onChange={(e) => updateAction(meeting.id, action.id, { deadline: e.target.value })}
                              />
                           </div>
                        </div>
                      </div>

                      <div className="flex gap-6 mt-4 pt-4 border-t border-slate-200/40">
                         <div className="flex-grow">
                            <label className="text-[9px] font-black text-slate-300 uppercase block mb-1">Responsável Único</label>
                            <input 
                              className="text-[11px] font-bold text-slate-600 bg-transparent border-none p-0 focus:ring-0 w-full"
                              value={action.responsible}
                              placeholder="Quem responde pela entrega?"
                              onChange={(e) => updateAction(meeting.id, action.id, { responsible: e.target.value })}
                            />
                         </div>
                      </div>

                      {['Atrasado', 'Cancelado'].includes(action.status) && (
                        <div className="mt-4 p-4 bg-red-50 border border-red-100 rounded-2xl space-y-2 animate-in slide-in-from-top-2">
                           <div className="flex items-center gap-2 text-red-600">
                              <span className="text-xs">⚠️</span>
                              <label className="text-[9px] font-black uppercase">Aprendizado Institucional Obrigatório</label>
                           </div>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <textarea 
                                className="w-full bg-white/50 border-none p-3 text-[11px] font-medium text-red-900 rounded-xl h-20 placeholder-red-300 focus:ring-1 focus:ring-red-200"
                                placeholder="O que impediu a execução?"
                                value={action.impediment}
                                onChange={(e) => updateAction(meeting.id, action.id, { impediment: e.target.value })}
                              />
                              <textarea 
                                className="w-full bg-white/50 border-none p-3 text-[11px] font-medium text-red-900 rounded-xl h-20 placeholder-red-300 focus:ring-1 focus:ring-red-200"
                                placeholder="O que faremos diferente na próxima vez?"
                                value={action.lessonLearned}
                                onChange={(e) => updateAction(meeting.id, action.id, { lessonLearned: e.target.value })}
                              />
                           </div>
                        </div>
                      )}
                    </div>
                  ))}
                  {meeting.actions.length === 0 && (
                    <div className="text-center py-10 border-2 border-dashed border-slate-100 rounded-3xl">
                      <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">Nenhuma decisão registrada ainda.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lado Direito: Escola de Governo */}
        <div className="space-y-8">
          <div className="flex items-center gap-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Escola de Governo</h3>
          </div>

          {/* Card: Aprendizado da Semana */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-125 transition-transform duration-700">
               <span className="text-8xl">🎓</span>
            </div>
            
            <div className="relative z-10 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] font-black uppercase text-blue-400 tracking-widest">Ativo de Inteligência</span>
                <h4 className="text-xl font-black uppercase leading-tight">Aprendizado da Semana</h4>
                <p className="text-[10px] text-slate-400 italic">"Governar também é ser aluno da própria gestão."</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-slate-500 uppercase">O que aprendemos nesta semana?</label>
                  <textarea 
                    className="w-full bg-slate-800 border-none rounded-2xl p-4 text-xs font-medium text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500 transition-all h-24"
                    placeholder="Reflexão central do time..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-green-500 uppercase">Deu Certo</label>
                    <textarea 
                      className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-[10px] text-white h-24 placeholder-slate-700" 
                      placeholder="Boas práticas..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-black text-red-400 uppercase">Deu Errado</label>
                    <textarea 
                      className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-[10px] text-white h-24 placeholder-slate-700" 
                      placeholder="Falhas..."
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9px] font-black text-blue-400 uppercase">O que faremos diferente?</label>
                  <textarea 
                    className="w-full bg-slate-800 border-none rounded-2xl p-4 text-xs font-medium text-white placeholder-slate-600 focus:ring-2 focus:ring-blue-500 transition-all h-20"
                    placeholder="Nova atitude ou processo..."
                  />
                </div>

                <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all active:scale-95">
                  Salvar na Memória do Governo
                </button>
              </div>
            </div>
          </div>

          {/* Card de Mini-Texto Educativo */}
          <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl space-y-3">
             <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm">💡</div>
             <p className="text-[11px] text-blue-800 font-bold leading-relaxed italic">
                "Governança inteligente não é sobre quem errou, é sobre o quão rápido a Prefeitura aprende a não errar mais o mesmo erro."
             </p>
          </div>
        </div>
      </div>

      {/* Gaveta de Aprendizados - Memória Institucional */}
      <div className="pt-10 border-t border-slate-200">
        <button 
          onClick={() => setShowArchivedLearnings(!showArchivedLearnings)}
          className="flex items-center justify-between w-full group"
        >
          <div className="flex items-center gap-4">
             <span className={`w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-xs transform transition-transform ${showArchivedLearnings ? 'rotate-90' : ''}`}>▶</span>
             <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-600 transition-colors">
               Banco de Memória & Lições Aprendidas ({weeklyLearnings.length})
             </h3>
          </div>
          <span className="text-[10px] font-bold text-slate-300 italic uppercase">Acesso à Memória Institucional de Camaquã</span>
        </button>

        {showArchivedLearnings && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8 animate-in slide-in-from-bottom-4 duration-500">
            {weeklyLearnings.map(log => (
              <div key={log.id} className="bg-white border-2 border-slate-50 rounded-[2rem] p-6 space-y-4 hover:border-blue-100 hover:shadow-lg transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-black bg-slate-100 text-slate-500 px-3 py-1 rounded-full uppercase tracking-widest">{log.category}</span>
                  <span className="text-[10px] font-bold text-slate-300">{log.date}</span>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-[8px] font-black text-slate-300 uppercase block mb-1">Aprendizado da Semana</label>
                    <p className="text-xs font-bold text-slate-800 leading-snug">{log.learned}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="text-[8px] font-black text-green-400 uppercase block mb-1">O que funcionou</label>
                        <p className="text-[10px] font-medium text-slate-500 italic">{log.worked}</p>
                     </div>
                     <div>
                        <label className="text-[8px] font-black text-red-400 uppercase block mb-1">O que falhou</label>
                        <p className="text-[10px] font-medium text-slate-500 italic">{log.failed}</p>
                     </div>
                  </div>
                  <div className="bg-blue-50/50 p-3 rounded-xl border border-blue-100/30">
                     <label className="text-[8px] font-black text-blue-400 uppercase block mb-1">Evolução no Processo</label>
                     <p className="text-[10px] font-bold text-blue-900">{log.differentNextTime}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

          {/* Roda-pé educativo do módulo */}
          <div className="flex items-center justify-center py-10 opacity-30">
             <div className="h-px bg-slate-200 flex-grow max-w-[100px]"></div>
             <span className="px-6 text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">BI 360° Inteligência Governamental</span>
             <div className="h-px bg-slate-200 flex-grow max-w-[100px]"></div>
          </div>
        </>
      )}
    </div>
  );
};

export default GovernanceModule;
