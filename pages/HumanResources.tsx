
import React, { useState, useMemo } from 'react';

interface Collaborator {
  id: string;
  name: string;
  role: string;
  secretariat: string;
  type: 'Efetivo' | 'Comissionado' | 'Terceirizado';
  status: 'Ativo' | 'Afastado' | 'Férias' | 'Arquivado';
  availability: 'Disponível' | 'Sobrecarregado' | 'Ocioso';
  performance: 'Verde' | 'Amarelo' | 'Vermelho';
  performanceRating: number; // 1 to 5
  performanceJustification?: string;
  projects: string[];
  phone: string;
  email: string;
  presence: 'Presente' | 'Ausente' | 'Atrasado';
}

const HumanResources: React.FC = () => {
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: '1',
      name: 'Ricardo Almeida',
      role: 'Coordenador de TI',
      secretariat: 'Planejamento',
      type: 'Efetivo',
      status: 'Ativo',
      availability: 'Sobrecarregado',
      performance: 'Verde',
      performanceRating: 5,
      projects: ['Modernização Digital', 'Infraestrutura 5G'],
      phone: '(51) 99999-1111',
      email: 'ricardo.almeida@camaqua.rs.gov.br',
      presence: 'Presente'
    },
    {
      id: '2',
      name: 'Juliana Costa',
      role: 'Gestora de Projetos',
      secretariat: 'Saúde',
      type: 'Comissionado',
      status: 'Ativo',
      availability: 'Disponível',
      performance: 'Amarelo',
      performanceRating: 3,
      performanceJustification: 'Necessita de apoio técnico adicional para cumprir prazos do novo edital.',
      projects: ['UBS Centro', 'Saúde na Hora'],
      phone: '(51) 99999-2222',
      email: 'juliana.costa@camaqua.rs.gov.br',
      presence: 'Atrasado'
    },
    {
      id: '3',
      name: 'Marcos Souza',
      role: 'Engenheiro Civil',
      secretariat: 'Obras',
      type: 'Terceirizado',
      status: 'Férias',
      availability: 'Ocioso',
      performance: 'Verde',
      performanceRating: 4,
      projects: [],
      phone: '(51) 99999-3333',
      email: 'marcos.souza@camaqua.rs.gov.br',
      presence: 'Ausente'
    },
    {
      id: '4',
      name: 'Fernanda Lima',
      role: 'Assistente Social',
      secretariat: 'Assistência Social',
      type: 'Efetivo',
      status: 'Ativo',
      availability: 'Disponível',
      performance: 'Vermelho',
      performanceRating: 2,
      performanceJustification: 'Baixa produtividade recorrente e falta de engajamento nos novos fluxos.',
      projects: ['Cesta Solidária'],
      phone: '(51) 99999-4444',
      email: 'fernanda.lima@camaqua.rs.gov.br',
      presence: 'Presente'
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const [editingCollaborator, setEditingCollaborator] = useState<Collaborator | null>(null);

  const [formData, setFormData] = useState<Partial<Collaborator>>({
    name: '',
    role: '',
    secretariat: 'Administração',
    type: 'Efetivo',
    status: 'Ativo',
    availability: 'Disponível',
    performance: 'Verde',
    performanceRating: 5,
    projects: [],
    phone: '',
    email: '',
    presence: 'Presente'
  });

  const availableProjects = ['Modernização Digital', 'Infraestrutura 5G', 'UBS Centro', 'Saúde na Hora', 'Cesta Solidária', 'Pavimentação Bairro Sul', 'Educação Conectada'];
  const secretariats = ['Administração', 'Saúde', 'Educação', 'Obras', 'Planejamento', 'Fazenda', 'Assistência Social', 'Cultura'];

  const stats = useMemo(() => {
    const active = collaborators.filter(c => c.status !== 'Arquivado');
    const alerts = active.filter(c => 
      c.performance === 'Vermelho' || 
      c.presence === 'Ausente' || 
      c.presence === 'Atrasado' ||
      c.availability === 'Sobrecarregado'
    );

    return {
      total: active.length,
      ativos: active.filter(c => c.status === 'Ativo').length,
      afastados: active.filter(c => c.status === 'Afastado' || c.status === 'Férias').length,
      emProjetos: active.filter(c => c.projects.length > 0).length,
      performanceMedia: (active.reduce((acc, c) => acc + c.performanceRating, 0) / active.length).toFixed(1),
      alerts: alerts.length
    };
  }, [collaborators]);

  const handleSave = () => {
    if (!formData.name || !formData.role) return;

    if (editingCollaborator) {
      setCollaborators(prev => prev.map(c => c.id === editingCollaborator.id ? { ...c, ...formData } as Collaborator : c));
    } else {
      const newCollab: Collaborator = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData as Collaborator
      };
      setCollaborators(prev => [newCollab, ...prev]);
    }
    setIsModalOpen(false);
    setEditingCollaborator(null);
    setFormData({ name: '', role: '', secretariat: 'Administração', type: 'Efetivo', status: 'Ativo', availability: 'Disponível', performance: 'Verde', projects: [], phone: '', email: '', presence: 'Presente' });
  };

  const archiveCollaborator = (id: string) => {
    setCollaborators(prev => prev.map(c => c.id === id ? { ...c, status: 'Arquivado' } : c));
  };

  const activeCollaborators = collaborators.filter(c => c.status !== 'Arquivado');
  const archivedCollaborators = collaborators.filter(c => c.status === 'Arquivado');

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header & KPIs */}
      <div className="bg-emerald-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <span className="text-9xl">👥</span>
        </div>
        <div className="relative z-10 space-y-6">
          <div>
            <span className="text-[10px] font-black uppercase text-emerald-400 tracking-[0.3em]">Gestão de Pessoas (RH Inteligente)</span>
            <h2 className="text-3xl font-black uppercase tracking-tight mt-2">Dashboard de Performance Humana</h2>
            <p className="text-emerald-200/60 font-medium italic mt-1">"Visão estratégica sobre quem faz a gestão acontecer"</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-4">
            {[
              { label: 'Total Colaboradores', value: stats.total, icon: '👥' },
              { label: 'Ativos Agora', value: stats.ativos, icon: '✅' },
              { label: 'Afastados/Férias', value: stats.afastados, icon: '🏥' },
              { label: 'Em Execução/Projetos', value: stats.emProjetos, icon: '🚀' },
              { label: 'Alertas de Atenção', value: stats.alerts, icon: '⚠️', highlight: stats.alerts > 0 }
            ].map((stat, i) => (
              <div key={i} className={`bg-white/10 backdrop-blur-md p-4 rounded-2xl border ${stat.highlight ? 'border-red-400/50 bg-red-500/10' : 'border-white/10'}`}>
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xl">{stat.icon}</span>
                  <span className="text-2xl font-black text-white">{stat.value}</span>
                </div>
                <p className="text-[9px] font-black uppercase text-emerald-300 tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ações e Filtros */}
      <div className="flex justify-between items-center px-2">
        <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
          <span>📋</span> Quadro de Servidores
        </h3>
        <button 
          onClick={() => {
            setEditingCollaborator(null);
            setFormData({ name: '', role: '', secretariat: 'Administração', type: 'Efetivo', status: 'Ativo', availability: 'Disponível', performance: 'Verde', projects: [], phone: '', email: '', presence: 'Presente' });
            setIsModalOpen(true);
          }}
          className="bg-emerald-600 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg hover:bg-emerald-700 transition-all active:scale-95"
        >
          + Novo Colaborador
        </button>
      </div>

      {/* Lista de Colaboradores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activeCollaborators.map(collab => (
          <div key={collab.id} className="bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col group">
            <div className="p-6 space-y-4 flex-grow">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl relative ${
                    collab.performance === 'Verde' ? 'bg-emerald-50 text-emerald-600' :
                    collab.performance === 'Amarelo' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                  }`}>
                    👤
                    {(collab.performance === 'Vermelho' || collab.presence === 'Ausente' || collab.presence === 'Atrasado' || collab.availability === 'Sobrecarregado') && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                        ⚠️
                      </span>
                    )}
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 uppercase tracking-tight leading-none">{collab.name}</h4>
                    <span className="text-[10px] font-bold text-emerald-600 uppercase">{collab.role}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase ${
                    collab.status === 'Ativo' ? 'bg-emerald-100 text-emerald-700' : 
                    collab.status === 'Férias' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {collab.status}
                  </span>
                  <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase ${
                    collab.availability === 'Disponível' ? 'bg-slate-100 text-slate-600' :
                    collab.availability === 'Sobrecarregado' ? 'bg-red-100 text-red-600' : 'bg-indigo-100 text-indigo-600'
                  }`}>
                    {collab.availability}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400 font-bold uppercase">Secretaria</span>
                  <span className="text-slate-700 font-black">{collab.secretariat}</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400 font-bold uppercase">Vínculo</span>
                  <span className="text-slate-700 font-black">{collab.type}</span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400 font-bold uppercase">Presença Hoje</span>
                  <span className={`font-black ${
                    collab.presence === 'Presente' ? 'text-emerald-600' :
                    collab.presence === 'Atrasado' ? 'text-amber-600' : 'text-red-600'
                  }`}>{collab.presence}</span>
                </div>
              </div>

              {/* Projetos Vinculados */}
              <div className="space-y-2 pt-2">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Projetos Ativos</span>
                <div className="flex flex-wrap gap-1">
                  {collab.projects.length > 0 ? collab.projects.map((p, i) => (
                    <span key={i} className="bg-slate-50 text-slate-500 px-2 py-0.5 rounded text-[9px] font-bold border border-slate-100">
                      {p}
                    </span>
                  )) : (
                    <span className="text-[9px] text-slate-300 italic">Nenhum projeto vinculado</span>
                  )}
                </div>
              </div>

              {/* Performance Section */}
              <div className={`p-3 rounded-xl border ${
                collab.performance === 'Verde' ? 'bg-emerald-50/50 border-emerald-100' :
                collab.performance === 'Amarelo' ? 'bg-amber-50/50 border-amber-100' : 'bg-red-50/50 border-red-100'
              }`}>
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-black uppercase text-slate-500">Performance</span>
                    <span className="text-[10px] font-black text-slate-700 bg-white px-1.5 rounded border border-slate-100">{collab.performanceRating}/5</span>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    collab.performance === 'Verde' ? 'bg-emerald-500' :
                    collab.performance === 'Amarelo' ? 'bg-amber-500' : 'bg-red-500'
                  }`} />
                </div>
                {collab.performanceJustification && (
                  <p className="text-[10px] text-slate-600 italic leading-tight">"{collab.performanceJustification}"</p>
                )}
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-between gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button 
                onClick={() => {
                  setEditingCollaborator(collab);
                  setFormData(collab);
                  setIsModalOpen(true);
                }}
                className="flex-1 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-[10px] font-black uppercase hover:bg-slate-100 transition-all"
              >
                Editar
              </button>
              <button 
                onClick={() => archiveCollaborator(collab.id)}
                className="flex-1 py-2 bg-white border border-slate-200 text-red-400 rounded-lg text-[10px] font-black uppercase hover:bg-red-50 hover:border-red-100 transition-all"
              >
                Arquivar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Gaveta de Histórico / Arquivados */}
      <div className="pt-8 border-t border-slate-200">
        <button 
          onClick={() => setShowArchive(!showArchive)}
          className="flex items-center justify-between w-full group bg-slate-50 p-6 rounded-[2rem] border border-slate-100 hover:border-slate-200 transition-all"
        >
          <div className="flex items-center gap-4">
             <span className={`w-8 h-8 rounded-xl bg-white flex items-center justify-center text-xs transform transition-transform shadow-sm ${showArchive ? 'rotate-90' : ''}`}>▶</span>
             <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-600 transition-colors">
               Colaboradores Arquivados ({archivedCollaborators.length})
             </h3>
          </div>
          <span className="text-[10px] font-bold text-slate-300 italic uppercase tracking-widest">Histórico de Gestão</span>
        </button>

        {showArchive && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-in slide-in-from-top-4 duration-500">
            {archivedCollaborators.map(p => (
              <div 
                key={p.id} 
                className="bg-white border border-slate-100 rounded-2xl p-4 space-y-2 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest">{p.secretariat}</span>
                  <button 
                    onClick={() => setCollaborators(prev => prev.map(c => c.id === p.id ? { ...c, status: 'Ativo' } : c))}
                    className="text-[9px] font-black text-blue-500 uppercase hover:underline"
                  >
                    Reativar
                  </button>
                </div>
                <h4 className="font-black text-xs text-slate-800 uppercase">{p.name}</h4>
                <p className="text-[10px] text-slate-400 font-medium">{p.role}</p>
              </div>
            ))}
            {archivedCollaborators.length === 0 && (
              <div className="col-span-full py-10 text-center border-2 border-dashed border-slate-100 rounded-2xl">
                <p className="text-xs font-bold text-slate-300 uppercase italic">Nenhum registro arquivado.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal Novo/Editar Colaborador */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-emerald-900 p-6 text-white flex justify-between items-center">
              <div>
                <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest">Formulário de Gestão</span>
                <h3 className="text-xl font-black uppercase">{editingCollaborator ? 'Editar Colaborador' : 'Novo Colaborador'}</h3>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-white/60 hover:text-white transition-colors text-2xl">✕</button>
            </div>

            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Nome Completo</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-100"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Cargo</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-100"
                  value={formData.role}
                  onChange={e => setFormData({...formData, role: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Secretaria</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                  value={formData.secretariat}
                  onChange={e => setFormData({...formData, secretariat: e.target.value})}
                >
                  {secretariats.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Tipo de Vínculo</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value as any})}
                >
                  <option value="Efetivo">Efetivo</option>
                  <option value="Comissionado">Comissionado</option>
                  <option value="Terceirizado">Terceirizado</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Status</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value as any})}
                >
                  <option value="Ativo">Ativo</option>
                  <option value="Afastado">Afastado</option>
                  <option value="Férias">Férias</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Disponibilidade</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                  value={formData.availability}
                  onChange={e => setFormData({...formData, availability: e.target.value as any})}
                >
                  <option value="Disponível">Disponível</option>
                  <option value="Sobrecarregado">Sobrecarregado</option>
                  <option value="Ocioso">Ocioso</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Performance (Status)</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                  value={formData.performance}
                  onChange={e => setFormData({...formData, performance: e.target.value as any})}
                >
                  <option value="Verde">Verde (Alta)</option>
                  <option value="Amarelo">Amarelo (Média)</option>
                  <option value="Vermelho">Vermelho (Baixa)</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Nota Performance (1-5)</label>
                <input 
                  type="number"
                  min="1"
                  max="5"
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                  value={formData.performanceRating}
                  onChange={e => setFormData({...formData, performanceRating: parseInt(e.target.value)})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Presença Hoje</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                  value={formData.presence}
                  onChange={e => setFormData({...formData, presence: e.target.value as any})}
                >
                  <option value="Presente">Presente</option>
                  <option value="Ausente">Ausente</option>
                  <option value="Atrasado">Atrasado</option>
                </select>
              </div>

              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Vincular a Projetos</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                  {availableProjects.map(project => (
                    <label key={project} className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="checkbox"
                        className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                        checked={formData.projects?.includes(project)}
                        onChange={e => {
                          const current = formData.projects || [];
                          if (e.target.checked) {
                            setFormData({...formData, projects: [...current, project]});
                          } else {
                            setFormData({...formData, projects: current.filter(p => p !== project)});
                          }
                        }}
                      />
                      <span className="text-[10px] font-bold text-slate-600 group-hover:text-emerald-600 transition-colors">{project}</span>
                    </label>
                  ))}
                </div>
              </div>

              {(formData.performance === 'Amarelo' || formData.performance === 'Vermelho') && (
                <div className="md:col-span-2 space-y-1 animate-in slide-in-from-top-2">
                  <label className="text-[10px] font-bold text-red-500 uppercase">Justificativa de Performance (Obrigatório)</label>
                  <textarea 
                    className="w-full bg-red-50/30 border border-red-100 p-3 rounded-xl text-sm text-slate-800 h-20 resize-none outline-none focus:ring-2 focus:ring-red-100"
                    placeholder="Explique o motivo da baixa performance ou atenção necessária..."
                    value={formData.performanceJustification}
                    onChange={e => setFormData({...formData, performanceJustification: e.target.value})}
                    required
                  />
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Telefone</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Email</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="p-8 bg-slate-50 border-t border-slate-100 flex gap-4">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-4 bg-white border border-slate-200 text-slate-500 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
              >
                Cancelar
              </button>
              <button 
                onClick={handleSave}
                disabled={(formData.performance === 'Amarelo' || formData.performance === 'Vermelho') && !formData.performanceJustification}
                className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-emerald-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Salvar Colaborador
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HumanResources;
