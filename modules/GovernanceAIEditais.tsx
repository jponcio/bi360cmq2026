
import React, { useState, useMemo } from 'react';

interface Proposal {
  id: string;
  date: string;
  area: string;
  name: string;
  objective: string;
  problem: string;
  beneficiaries: string;
  value: number;
  deadline: string;
  generatedContent: {
    titulo: string;
    justificativa: string;
    objetivoGeral: string;
    objetivosEspecificos: string;
    metodologia: string;
    publicoAlvo: string;
    impactoEsperado: string;
    indicadores: string;
  };
}

const GovernanceAIEditais: React.FC = () => {
  const [formData, setFormData] = useState({
    area: 'Saúde',
    name: '',
    objective: '',
    problem: '',
    beneficiaries: '',
    value: '',
    deadline: ''
  });

  const [improveText, setImproveText] = useState('');
  const [improvedResult, setImprovedResult] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isImproving, setIsImproving] = useState(false);
  const [currentProposal, setCurrentProposal] = useState<Proposal['generatedContent'] | null>(null);
  const [savedProposals, setSavedProposals] = useState<Proposal[]>([]);
  const [showHistory, setShowHistory] = useState(false);

  // Mock IA Generation
  const generateProposal = () => {
    if (!formData.name || !formData.objective) return;
    
    setIsGenerating(true);
    
    // Simulate API Delay
    setTimeout(() => {
      const mockResult: Proposal['generatedContent'] = {
        titulo: `Projeto Estratégico: ${formData.name}`,
        justificativa: `Considerando o problema de "${formData.problem}", esta proposta visa mitigar os impactos negativos através de uma abordagem técnica e estruturada, alinhada às diretrizes de ${formData.area}.`,
        objetivoGeral: formData.objective,
        objetivosEspecificos: "1. Implementar infraestrutura básica;\n2. Capacitar equipe técnica;\n3. Monitorar indicadores de desempenho trimestralmente.",
        metodologia: "O projeto será executado em quatro fases: Diagnóstico, Planejamento Operacional, Execução e Avaliação de Resultados. Utilizaremos metodologias ágeis para garantir a eficiência dos recursos públicos.",
        publicoAlvo: formData.beneficiaries,
        impactoEsperado: `Espera-se uma melhoria significativa na qualidade de vida dos beneficiários, com redução de custos operacionais e otimização dos serviços de ${formData.area}.`,
        indicadores: "• Taxa de adesão do público-alvo;\n• Redução percentual do problema identificado;\n• Índice de satisfação dos usuários."
      };
      
      setCurrentProposal(mockResult);
      setIsGenerating(false);
    }, 1500);
  };

  const handleImproveText = () => {
    if (!improveText) return;
    setIsImproving(true);
    
    setTimeout(() => {
      setImprovedResult(`[Versão Técnica Otimizada]\n\nA presente iniciativa propõe a otimização dos processos vigentes, visando a maximização da eficiência administrativa e o aprimoramento da entrega de valor ao cidadão. Através da reestruturação dos fluxos de trabalho e da implementação de métricas de controle rigorosas, busca-se estabelecer um novo patamar de excelência operacional na área de ${formData.area}.\n\nOriginal: ${improveText}`);
      setIsImproving(false);
    }, 1000);
  };

  const saveProposal = () => {
    if (!currentProposal) return;
    
    const newProposal: Proposal = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toLocaleDateString('pt-BR'),
      area: formData.area,
      name: formData.name,
      objective: formData.objective,
      problem: formData.problem,
      beneficiaries: formData.beneficiaries,
      value: Number(formData.value),
      deadline: formData.deadline,
      generatedContent: currentProposal
    };
    
    setSavedProposals([newProposal, ...savedProposals]);
    alert('Proposta salva com sucesso no histórico local!');
  };

  const loadProposal = (p: Proposal) => {
    setFormData({
      area: p.area,
      name: p.name,
      objective: p.objective,
      problem: p.problem,
      beneficiaries: p.beneficiaries,
      value: p.value.toString(),
      deadline: p.deadline
    });
    setCurrentProposal(p.generatedContent);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const smartChecklist = useMemo(() => {
    if (!formData.name) return [];
    return [
      { id: 1, label: 'Projeto Técnico Estruturado', status: currentProposal ? 'ready' : 'pending' },
      { id: 2, label: `Orçamento Detalhado (${formData.value ? 'R$ ' + formData.value : 'Pendente'})`, status: formData.value ? 'ready' : 'pending' },
      { id: 3, label: 'Documentação Jurídica da Secretaria', status: 'pending' },
      { id: 4, label: `Plano de Execução (${formData.deadline || 'Prazo não definido'})`, status: formData.deadline ? 'ready' : 'pending' },
      { id: 5, label: 'Indicadores de Monitoramento', status: currentProposal ? 'ready' : 'pending' },
    ];
  }, [formData, currentProposal]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      {/* Header */}
      <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <span className="text-9xl">🤖</span>
        </div>
        <div className="relative z-10">
          <span className="text-[10px] font-black uppercase text-blue-400 tracking-[0.3em]">Assistente de Inteligência Governamental</span>
          <h2 className="text-3xl font-black uppercase tracking-tight mt-2">IA de Editais Públicos</h2>
          <p className="text-slate-400 font-medium italic mt-1">"Transforme ideias em projetos estruturados e aprováveis"</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Coluna de Inputs */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b pb-3 flex items-center gap-2">
              <span className="text-blue-500">📥</span> Parâmetros do Projeto
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Área do Projeto</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-100"
                  value={formData.area}
                  onChange={e => setFormData({...formData, area: e.target.value})}
                >
                  <option>Saúde</option>
                  <option>Educação</option>
                  <option>Infraestrutura</option>
                  <option>Assistência Social</option>
                  <option>Outro</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Nome do Projeto</label>
                <input 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-blue-100"
                  placeholder="Ex: Modernização da UBS Centro"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Objetivo Principal</label>
                <textarea 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm text-slate-800 h-20 resize-none outline-none focus:ring-2 focus:ring-blue-100"
                  placeholder="O que se pretende alcançar?"
                  value={formData.objective}
                  onChange={e => setFormData({...formData, objective: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-500 uppercase">Problema que resolve</label>
                <textarea 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm text-slate-800 h-20 resize-none outline-none focus:ring-2 focus:ring-blue-100"
                  placeholder="Qual a dor da comunidade?"
                  value={formData.problem}
                  onChange={e => setFormData({...formData, problem: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Valor Estimado (R$)</label>
                  <input 
                    type="number"
                    className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                    value={formData.value}
                    onChange={e => setFormData({...formData, value: e.target.value})}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Prazo (Meses)</label>
                  <input 
                    className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-sm font-bold text-slate-800 outline-none"
                    placeholder="Ex: 12 meses"
                    value={formData.deadline}
                    onChange={e => setFormData({...formData, deadline: e.target.value})}
                  />
                </div>
              </div>

              <button 
                onClick={generateProposal}
                disabled={isGenerating || !formData.name}
                className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 ${
                  isGenerating ? 'bg-slate-100 text-slate-400' : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {isGenerating ? (
                  <>
                    <span className="w-4 h-4 border-2 border-slate-300 border-t-blue-500 rounded-full animate-spin"></span>
                    Processando Inteligência...
                  </>
                ) : (
                  <>🚀 Gerar Proposta com IA</>
                )}
              </button>
            </div>
          </div>

          {/* Melhorar Texto */}
          <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-200 space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <span>✍️</span> Refinar Linguagem Técnica
            </h3>
            <textarea 
              className="w-full bg-white border border-slate-200 p-4 rounded-xl text-sm text-slate-800 h-32 resize-none outline-none focus:ring-2 focus:ring-blue-100"
              placeholder="Cole aqui um parágrafo que deseja tornar mais formal e técnico..."
              value={improveText}
              onChange={e => setImproveText(e.target.value)}
            />
            <button 
              onClick={handleImproveText}
              disabled={isImproving || !improveText}
              className="w-full py-3 bg-slate-900 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-800 transition-all"
            >
              {isImproving ? 'Refinando...' : '✨ Melhorar Texto'}
            </button>
            
            {improvedResult && (
              <div className="bg-white p-4 rounded-xl border border-blue-100 animate-in slide-in-from-top-2">
                <p className="text-xs text-slate-600 font-medium leading-relaxed whitespace-pre-wrap">{improvedResult}</p>
                <button 
                  onClick={() => {
                    navigator.clipboard.writeText(improvedResult);
                    alert('Copiado!');
                  }}
                  className="mt-3 text-[9px] font-black text-blue-600 uppercase hover:underline"
                >
                  Copiar Resultado
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Coluna de Output */}
        <div className="lg:col-span-7 space-y-6">
          {currentProposal ? (
            <div className="bg-white rounded-[2rem] border border-slate-200 shadow-xl overflow-hidden animate-in zoom-in-95 duration-300">
              <div className="bg-blue-600 p-6 text-white flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-black uppercase opacity-70 tracking-widest">Documento Técnico Gerado</span>
                  <h4 className="text-lg font-black uppercase">{currentProposal.titulo}</h4>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={saveProposal}
                    className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-all"
                    title="Salvar Proposta"
                  >
                    💾
                  </button>
                  <button 
                    className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-all"
                    title="Vincular a Edital"
                  >
                    🔗
                  </button>
                </div>
              </div>
              
              <div className="p-8 space-y-8 max-h-[800px] overflow-y-auto custom-scrollbar">
                {[
                  { label: 'Justificativa', content: currentProposal.justificativa },
                  { label: 'Objetivo Geral', content: currentProposal.objetivoGeral },
                  { label: 'Objetivos Específicos', content: currentProposal.objetivosEspecificos },
                  { label: 'Metodologia de Execução', content: currentProposal.metodologia },
                  { label: 'Público-Alvo', content: currentProposal.publicoAlvo },
                  { label: 'Impacto Esperado', content: currentProposal.impactoEsperado },
                  { label: 'Indicadores de Resultado', content: currentProposal.indicadores },
                ].map((section, i) => (
                  <div key={i} className="space-y-2">
                    <h5 className="text-[10px] font-black text-blue-600 uppercase tracking-widest border-l-2 border-blue-600 pl-3">
                      {section.label}
                    </h5>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium whitespace-pre-wrap pl-3">
                      {section.content}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
                <p className="text-[10px] text-slate-400 font-bold italic">Este conteúdo foi gerado por IA e deve ser revisado por um técnico responsável.</p>
                <button 
                  onClick={() => setCurrentProposal(null)}
                  className="text-[10px] font-black text-slate-400 uppercase hover:text-red-500 transition-colors"
                >
                  Descartar
                </button>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[500px] bg-slate-50 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center p-12 text-center space-y-4">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-4xl shadow-sm">📑</div>
              <div className="max-w-xs">
                <h4 className="text-sm font-black text-slate-400 uppercase">Aguardando Parâmetros</h4>
                <p className="text-xs text-slate-400 font-medium mt-2">Preencha os campos ao lado e clique em "Gerar Proposta" para iniciar a estruturação do seu projeto técnico.</p>
              </div>
            </div>
          )}

          {/* Checklist Inteligente */}
          {smartChecklist.length > 0 && (
            <div className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm space-y-6">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 border-b pb-3 flex items-center gap-2">
                <span>📋</span> Checklist de Submissão Sugerido
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {smartChecklist.map(item => (
                  <div key={item.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                      item.status === 'ready' ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'
                    }`}>
                      {item.status === 'ready' ? '✓' : '!'}
                    </div>
                    <span className={`text-[11px] font-bold ${item.status === 'ready' ? 'text-slate-700' : 'text-slate-400'}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Gaveta de Histórico */}
      <div className="pt-8 border-t border-slate-200">
        <button 
          onClick={() => setShowHistory(!showHistory)}
          className="flex items-center justify-between w-full group bg-slate-50 p-6 rounded-[2rem] border border-slate-100 hover:border-slate-200 transition-all"
        >
          <div className="flex items-center gap-4">
             <span className={`w-8 h-8 rounded-xl bg-white flex items-center justify-center text-xs transform transition-transform shadow-sm ${showHistory ? 'rotate-90' : ''}`}>▶</span>
             <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-600 transition-colors">
               Propostas Geradas Recentemente ({savedProposals.length})
             </h3>
          </div>
          <span className="text-[10px] font-bold text-slate-300 italic uppercase tracking-widest">Memória de Projetos IA</span>
        </button>

        {showHistory && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in slide-in-from-top-4 duration-500">
            {savedProposals.map(p => (
              <div 
                key={p.id} 
                onClick={() => loadProposal(p)}
                className="bg-white border border-slate-100 rounded-2xl p-5 space-y-3 hover:border-blue-400 transition-all shadow-sm cursor-pointer group"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-black uppercase text-blue-500 tracking-widest">{p.area}</span>
                  <span className="text-[9px] font-bold text-slate-300">{p.date}</span>
                </div>
                <h4 className="font-black text-sm text-slate-800 uppercase group-hover:text-blue-600 transition-colors">{p.name}</h4>
                <p className="text-[10px] text-slate-400 font-medium line-clamp-2">{p.objective}</p>
              </div>
            ))}
            {savedProposals.length === 0 && (
              <div className="col-span-full py-10 text-center border-2 border-dashed border-slate-100 rounded-2xl">
                <p className="text-xs font-bold text-slate-300 uppercase italic">Nenhuma proposta salva ainda.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GovernanceAIEditais;
