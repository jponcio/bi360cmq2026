
import React, { useState, useMemo } from 'react';
import { ProjectStatus } from '../types';

interface ProjectDelivery {
  id: string;
  label: string;
  done: boolean;
}

interface ProjectData {
  id: string;
  name: string;
  department: string;
  owner: string;
  stakeholders?: string;
  objective: string;
  problemSolved: string;
  impact: string;
  complexity: 'Baixa' | 'Média' | 'Alta';
  effort: 'Pequeno' | 'Médio' | 'Grande';
  team: string;
  budget: string;
  hasDependency: boolean;
  dependencyDetails?: string;
  status: ProjectStatus;
  deliveries: ProjectDelivery[];
  lastUpdate: string;
  justification?: string;
  deadline: string;
}

const ProjectsModule: React.FC = () => {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [projects, setProjects] = useState<ProjectData[]>([
    {
      id: '1',
      name: 'Revitalização do Centro Histórico',
      department: 'Obras',
      owner: 'Eng. Roberto Miller',
      objective: 'Modernizar a infraestrutura urbana do quadrilátero central.',
      problemSolved: 'Degradação asfáltica e iluminação deficiente.',
      impact: 'Aumento de 20% no fluxo do comércio local.',
      complexity: 'Alta',
      effort: 'Grande',
      team: 'Obras, Planejamento, Trânsito',
      budget: 'R$ 2.500.000,00',
      hasDependency: true,
      dependencyDetails: 'Liberação de verba da Caixa Econômica',
      status: ProjectStatus.EM_ANDAMENTO,
      deliveries: [
        { id: 'd1', label: 'Projeto Executivo', done: true },
        { id: 'd2', label: 'Licitação', done: true },
        { id: 'd3', label: 'Drenagem Pluvial', done: false },
        { id: 'd4', label: 'Pavimentação', done: false }
      ],
      lastUpdate: '2025-05-10',
      deadline: '2026-12-20'
    }
  ]);

  const selectedProject = useMemo(() => 
    projects.find(p => p.id === selectedProjectId), 
    [selectedProjectId, projects]
  );

  const calculateProgress = (deliveries: ProjectDelivery[]) => {
    if (deliveries.length === 0) return 0;
    const done = deliveries.filter(d => d.done).length;
    return Math.round((done / deliveries.length) * 100);
  };

  const updateProject = (id: string, updates: Partial<ProjectData>) => {
    setProjects(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const createNewProject = () => {
    const newProj: ProjectData = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'Novo Projeto Estratégico',
      department: 'Administração',
      owner: '',
      objective: '',
      problemSolved: '',
      impact: '',
      complexity: 'Média',
      effort: 'Médio',
      team: '',
      budget: '',
      hasDependency: false,
      status: ProjectStatus.EM_ANDAMENTO,
      deliveries: [],
      lastUpdate: new Date().toISOString().split('T')[0],
      deadline: ''
    };
    setProjects([newProj, ...projects]);
    setSelectedProjectId(newProj.id);
  };

  const statusColors: Record<ProjectStatus, string> = {
    [ProjectStatus.EM_ANDAMENTO]: 'bg-blue-100 text-blue-700',
    [ProjectStatus.CONCLUIDO]: 'bg-green-100 text-green-700',
    [ProjectStatus.PARADO]: 'bg-orange-100 text-orange-700',
    [ProjectStatus.DEPENDE_DE]: 'bg-purple-100 text-purple-700',
    [ProjectStatus.DESISTIDO]: 'bg-red-100 text-red-700',
    [ProjectStatus.ARQUIVADO]: 'bg-slate-100 text-slate-700'
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Banner Educativo Estilo Infográfico */}
      <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-800 flex flex-col md:flex-row">
        <div className="p-8 md:w-2/3 space-y-4">
          <div className="inline-block bg-blue-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest">
            Gestão de Portfólio
          </div>
          <h2 className="text-2xl font-black text-white leading-tight uppercase tracking-tighter">Como gerenciar Projetos Estratégicos?</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Projetos são esforços temporários para criar valor público. 
            No BI 360°, focamos no <strong className="text-white">Accountable</strong> (quem responde pela entrega) e no 
            <strong className="text-white">Progresso Real</strong> baseado em entregas físicas, não apenas tempo decorrido.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-blue-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">1</span>
              <p className="text-[11px] text-slate-300 italic">"O que não tem dono, não anda. Identifique o responsável único."</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-emerald-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">2</span>
              <p className="text-[11px] text-slate-300 italic">"Quebre grandes obras em entregas menores para visibilidade."</p>
            </div>
          </div>
        </div>
        <div className="md:w-1/3 bg-slate-800/50 flex items-center justify-center p-8 border-l border-slate-700">
          <div className="relative w-32 h-32 flex items-center justify-center">
             <div className="absolute inset-0 border-2 border-dashed border-slate-600 rounded-full animate-spin-slow"></div>
             <span className="text-4xl">🚧</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center px-2">
        <div>
          <h2 className="text-xl font-black uppercase tracking-tight text-slate-800">Portfólio de Projetos Estratégicos</h2>
          <p className="text-xs text-slate-500 font-medium italic">Visão consolidada estilo Monday.com</p>
        </div>
        <button 
          onClick={createNewProject}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg hover:bg-blue-700 transition-all active:scale-95"
        >
          + Novo Projeto
        </button>
      </div>

      {/* Tabela Estilo Monday.com */}
      <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-black uppercase text-slate-400 tracking-widest">
              <th className="px-6 py-4">Projeto</th>
              <th className="px-4 py-4">Secretaria</th>
              <th className="px-4 py-4">Dono</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">Progresso</th>
              <th className="px-4 py-4">Prazo</th>
              <th className="px-4 py-4">Esforço</th>
              <th className="px-4 py-4 text-right">Recursos</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {projects.map(p => (
              <tr 
                key={p.id} 
                onClick={() => setSelectedProjectId(p.id)}
                className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
              >
                <td className="px-6 py-4 font-bold text-sm text-slate-800 group-hover:text-blue-600">
                  {p.name}
                </td>
                <td className="px-4 py-4 text-xs font-medium text-slate-500">{p.department}</td>
                <td className="px-4 py-4 text-xs font-medium text-slate-500">{p.owner || 'Não definido'}</td>
                <td className="px-4 py-4">
                  <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase ${statusColors[p.status]}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-blue-500 h-full transition-all duration-1000" 
                        style={{ width: `${calculateProgress(p.deliveries)}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400">{calculateProgress(p.deliveries)}%</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-xs font-mono text-slate-400">{p.deadline || '--/--/--'}</td>
                <td className="px-4 py-4">
                  <span className={`text-[10px] font-bold ${p.effort === 'Grande' ? 'text-orange-500' : 'text-slate-400'}`}>
                    {p.effort}
                  </span>
                </td>
                <td className="px-4 py-4 text-right text-xs font-bold text-slate-600">
                  {p.budget || 'R$ 0,00'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slide-over ou Modal de Detalhamento do Projeto */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-white h-screen shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-300">
            <div className="bg-slate-900 p-6 text-white flex justify-between items-center sticky top-0 z-10">
              <div className="flex items-center gap-4">
                 <button onClick={() => setSelectedProjectId(null)} className="hover:text-blue-400 transition-colors">✕</button>
                 <div>
                    <span className="text-[9px] font-black uppercase text-blue-400 tracking-widest">Painel de Detalhes</span>
                    <h3 className="text-lg font-black uppercase">{selectedProject.name}</h3>
                 </div>
              </div>
              <div className="flex gap-2">
                 <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${statusColors[selectedProject.status]}`}>
                    {selectedProject.status}
                 </span>
              </div>
            </div>

            <div className="p-8 space-y-10 pb-24">
              {/* Bloco 1: Identidade */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">1. Identidade e Accountability</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Nome do Projeto</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-100"
                      value={selectedProject.name}
                      onChange={e => updateProject(selectedProject.id, { name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Secretaria</label>
                    <select 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedProject.department}
                      onChange={e => updateProject(selectedProject.id, { department: e.target.value })}
                    >
                      <option>Obras</option>
                      <option>Saúde</option>
                      <option>Educação</option>
                      <option>Administração</option>
                      <option>Planejamento</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Dono do Projeto (Accountable)</label>
                    <input 
                      placeholder="Nome do responsável direto"
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm text-slate-800 outline-none"
                      value={selectedProject.owner}
                      onChange={e => updateProject(selectedProject.id, { owner: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Stakeholders</label>
                    <input 
                      placeholder="Ex: Cidadãos, Ministério Público..."
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm text-slate-800 outline-none"
                      value={selectedProject.stakeholders}
                      onChange={e => updateProject(selectedProject.id, { stakeholders: e.target.value })}
                    />
                  </div>
                </div>
              </section>

              {/* Bloco 2: Objetivo e Valor */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">2. Objetivo e Valor Público</h4>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Objetivo Geral (1 frase clara)</label>
                    <textarea 
                      className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm text-slate-800 h-20 resize-none outline-none"
                      value={selectedProject.objective}
                      onChange={e => updateProject(selectedProject.id, { objective: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Problema Público que resolve</label>
                      <textarea 
                        className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm text-slate-800 h-20 resize-none outline-none"
                        value={selectedProject.problemSolved}
                        onChange={e => updateProject(selectedProject.id, { problemSolved: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Impacto Esperado</label>
                      <textarea 
                        className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm text-slate-800 h-20 resize-none outline-none"
                        value={selectedProject.impact}
                        onChange={e => updateProject(selectedProject.id, { impact: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Bloco 3: Complexidade e Esforço */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">3. Complexidade e Esforço</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Complexidade</label>
                    <div className="flex gap-2">
                       {['Baixa', 'Média', 'Alta'].map(lvl => (
                         <button 
                           key={lvl}
                           onClick={() => updateProject(selectedProject.id, { complexity: lvl as any })}
                           className={`flex-1 py-2 text-[10px] font-bold uppercase border rounded-lg transition-all ${
                             selectedProject.complexity === lvl ? 'bg-slate-800 text-white border-slate-800 shadow-md' : 'bg-white text-slate-400 border-slate-200 hover:border-slate-300'
                           }`}
                         >
                           {lvl}
                         </button>
                       ))}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Esforço Estimado</label>
                    <div className="flex gap-2">
                       {['Pequeno', 'Médio', 'Grande'].map(lvl => (
                         <button 
                           key={lvl}
                           onClick={() => updateProject(selectedProject.id, { effort: lvl as any })}
                           className={`flex-1 py-2 text-[10px] font-bold uppercase border rounded-lg transition-all ${
                             selectedProject.effort === lvl ? 'bg-slate-800 text-white border-slate-800 shadow-md' : 'bg-white text-slate-400 border-slate-200 hover:border-slate-300'
                           }`}
                         >
                           {lvl}
                         </button>
                       ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Bloco 4: Pessoas e Recursos */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">4. Pessoas e Recursos</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Time Envolvido</label>
                    <input 
                      placeholder="Áreas ou nomes"
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm text-slate-800 outline-none"
                      value={selectedProject.team}
                      onChange={e => updateProject(selectedProject.id, { team: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Recursos Financeiros (R$)</label>
                    <input 
                      placeholder="Valor estimado"
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm text-slate-800 outline-none"
                      value={selectedProject.budget}
                      onChange={e => updateProject(selectedProject.id, { budget: e.target.value })}
                    />
                  </div>
                  <div className="col-span-2 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
                    <div className="flex items-center gap-3">
                      <input 
                        type="checkbox" 
                        id="dependency-check"
                        checked={selectedProject.hasDependency}
                        onChange={e => updateProject(selectedProject.id, { hasDependency: e.target.checked })}
                      />
                      <label htmlFor="dependency-check" className="text-xs font-bold text-slate-700">Dependência de outra secretaria ou órgão externo?</label>
                    </div>
                    {selectedProject.hasDependency && (
                      <textarea 
                        placeholder="Quais secretarias e por que?"
                        className="w-full bg-white border border-slate-200 p-3 rounded-lg text-sm text-slate-800 h-20 resize-none outline-none animate-in fade-in duration-300"
                        value={selectedProject.dependencyDetails}
                        onChange={e => updateProject(selectedProject.id, { dependencyDetails: e.target.value })}
                      />
                    )}
                  </div>
                </div>
              </section>

              {/* Bloco 5: Execução */}
              <section className="space-y-6">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">5. Execução e Progresso</h4>
                
                <div className="grid grid-cols-2 gap-6">
                   <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Status do Projeto</label>
                      <select 
                        className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                        value={selectedProject.status}
                        onChange={e => updateProject(selectedProject.id, { status: e.target.value as ProjectStatus })}
                      >
                        <option value={ProjectStatus.EM_ANDAMENTO}>Em andamento</option>
                        <option value={ProjectStatus.CONCLUIDO}>Concluído</option>
                        <option value={ProjectStatus.PARADO}>Parado</option>
                        <option value={ProjectStatus.DEPENDE_DE}>Depende de</option>
                        <option value={ProjectStatus.DESISTIDO}>Cancelado</option>
                      </select>
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Progresso Atual</label>
                      <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-lg text-blue-600 font-black text-lg text-center">
                        {calculateProgress(selectedProject.deliveries)}%
                      </div>
                   </div>
                </div>

                <div className="space-y-3 bg-slate-50 p-6 rounded-2xl border border-slate-200">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Checklist de Entregas Principais</label>
                    <button 
                      onClick={() => {
                        const newDelivery = { id: Math.random().toString(), label: 'Nova entrega...', done: false };
                        updateProject(selectedProject.id, { deliveries: [...selectedProject.deliveries, newDelivery] });
                      }}
                      className="text-[10px] font-black text-blue-600 hover:underline uppercase"
                    >
                      + Add Item
                    </button>
                  </div>
                  <div className="space-y-2">
                    {selectedProject.deliveries.map(d => (
                      <div key={d.id} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm transition-all hover:border-blue-200">
                        <input 
                          type="checkbox" 
                          checked={d.done}
                          onChange={e => {
                            const newDeliveries = selectedProject.deliveries.map(item => item.id === d.id ? { ...item, done: e.target.checked } : item);
                            updateProject(selectedProject.id, { deliveries: newDeliveries });
                          }}
                          className="w-4 h-4 rounded-md border-slate-300 text-blue-600 focus:ring-blue-500"
                        />
                        <input 
                          className={`text-sm w-full bg-transparent border-none p-0 focus:ring-0 ${d.done ? 'line-through text-slate-400 font-medium' : 'text-slate-700 font-bold'}`}
                          value={d.label}
                          onChange={e => {
                            const newDeliveries = selectedProject.deliveries.map(item => item.id === d.id ? { ...item, label: e.target.value } : item);
                            updateProject(selectedProject.id, { deliveries: newDeliveries });
                          }}
                        />
                        <button 
                          onClick={() => {
                            const newDeliveries = selectedProject.deliveries.filter(item => item.id !== d.id);
                            updateProject(selectedProject.id, { deliveries: newDeliveries });
                          }}
                          className="text-slate-300 hover:text-red-500 p-1"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Bloco 6: Atualizações e Justificativas */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">6. Governança e Transparência</h4>
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Última Atualização Significativa</label>
                    <textarea 
                      placeholder="Descreva o que mudou na última semana..."
                      className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm text-slate-800 h-24 resize-none outline-none"
                      value={selectedProject.lastUpdate}
                      onChange={e => updateProject(selectedProject.id, { lastUpdate: e.target.value })}
                    />
                  </div>
                  
                  {['Parado', 'Depende de', 'Cancelado'].includes(selectedProject.status) && (
                    <div className="space-y-1 animate-in slide-in-from-top-2 duration-300">
                      <label className="text-[10px] font-bold text-red-600 uppercase">Justificativa de Impedimento (OBRIGATÓRIO)</label>
                      <textarea 
                        required
                        placeholder="Por que este projeto está nesta condition?"
                        className="w-full bg-red-50 border border-red-200 p-3 rounded-lg text-sm text-red-900 h-24 resize-none outline-none placeholder-red-300"
                        value={selectedProject.justification}
                        onChange={e => updateProject(selectedProject.id, { justification: e.target.value })}
                      />
                    </div>
                  )}
                </div>
              </section>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50 sticky bottom-0 flex gap-4">
               <button 
                 onClick={() => setSelectedProjectId(null)}
                 className="flex-1 py-3 bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-blue-700 transition-all active:scale-95"
               >
                 Fechar e Salvar
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectsModule;
