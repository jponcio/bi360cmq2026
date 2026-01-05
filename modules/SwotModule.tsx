
import React, { useState } from 'react';

interface SwotData {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

const SwotModule: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [swot, setSwot] = useState<SwotData>({
    strengths: ['Equipe técnica qualificada', 'Equilíbrio fiscal'],
    weaknesses: ['Dependência de repasses estaduais', 'Obsolescência de frota pesada'],
    opportunities: ['Novos editais federais para saneamento', 'Expansão do polo tecnológico'],
    threats: ['Oscilação climática (enchentes)', 'Migração de jovens talentos'],
  });

  const handleUpdate = (category: keyof SwotData, index: number, value: string) => {
    const newData = { ...swot };
    newData[category][index] = value;
    setSwot(newData);
  };

  const addItem = (category: keyof SwotData) => {
    setSwot({ ...swot, [category]: [...swot[category], 'Novo item...'] });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Banner Educativo Estilo Infográfico */}
      <div className="bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-800 flex flex-col md:flex-row">
        <div className="p-8 md:w-2/3 space-y-4">
          <div className="inline-block bg-blue-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest">
            Guia de Estratégia
          </div>
          <h2 className="text-2xl font-black text-white leading-tight">Como preencher sua Matriz SWOT?</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            A análise SWOT é a base do planejamento estratégico de Camaquã. 
            Dividimos o cenário em <strong className="text-white">Ambiente Interno</strong> (o que controlamos) 
            e <strong className="text-white">Ambiente Externo</strong> (o que o mercado/clima impõe).
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-blue-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">1</span>
              <p className="text-[11px] text-slate-300">Identifique forças e fraquezas da própria máquina pública.</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-green-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">2</span>
              <p className="text-[11px] text-slate-300">Mapeie riscos e chances vindas de fora da Prefeitura.</p>
            </div>
          </div>
        </div>
        <div className="md:w-1/3 bg-slate-800/50 flex items-center justify-center p-8 border-l border-slate-700">
          <div className="relative w-32 h-32 flex items-center justify-center">
             <div className="absolute inset-0 border-2 border-dashed border-slate-600 rounded-full animate-spin-slow"></div>
             <span className="text-4xl">📊</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center px-2">
        <div>
          <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Matriz Situacional de Camaquã</h3>
          <p className="text-xs text-slate-500">Última atualização: 15 de Maio de 2026</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
              isEditing ? 'bg-green-600 text-white shadow-green-200' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            } shadow-lg`}
          >
            {isEditing ? '✅ Salvar Matriz' : '📝 Editar Quadrantes'}
          </button>
          <button className="bg-slate-100 text-slate-500 px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-200 transition-all">
            📥 Exportar PDF
          </button>
        </div>
      </div>

      {/* Grid SWOT Inspirado na Imagem */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 p-2">
        {/* Linha Divisória de Ambiente (Estético) */}
        <div className="absolute top-1/2 left-0 right-0 h-px bg-slate-100 hidden md:block -translate-y-1/2"></div>
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-100 hidden md:block -translate-x-1/2"></div>
        
        {/* Quadrante S - Forças */}
        <div className="bg-white rounded-3xl p-8 border-2 border-slate-50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-110"></div>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-12 bg-red-600 text-white rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg shadow-red-100">S</span>
            <div>
              <h4 className="font-black text-red-600 uppercase tracking-widest text-sm">Forças</h4>
              <p className="text-[10px] text-slate-400 font-bold">AMBIENTE INTERNO (+)</p>
            </div>
          </div>
          <ul className="space-y-3">
            {swot.strengths.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-red-400 rounded-full"></span>
                <input 
                  disabled={!isEditing}
                  className={`text-sm text-slate-700 w-full bg-transparent border-none focus:ring-0 p-0 ${isEditing ? 'border-b border-slate-100 pb-1 cursor-text' : 'cursor-default'}`}
                  value={item}
                  onChange={(e) => handleUpdate('strengths', i, e.target.value)}
                />
              </li>
            ))}
            {isEditing && (
              <button onClick={() => addItem('strengths')} className="text-[10px] font-bold text-red-400 hover:text-red-600 uppercase">+ Adicionar</button>
            )}
          </ul>
        </div>

        {/* Quadrante W - Fraquezas */}
        <div className="bg-white rounded-3xl p-8 border-2 border-slate-50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-50 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-110"></div>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-12 bg-amber-500 text-white rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg shadow-amber-100">W</span>
            <div>
              <h4 className="font-black text-amber-600 uppercase tracking-widest text-sm">Fraquezas</h4>
              <p className="text-[10px] text-slate-400 font-bold">AMBIENTE INTERNO (-)</p>
            </div>
          </div>
          <ul className="space-y-3">
            {swot.weaknesses.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full"></span>
                <input 
                  disabled={!isEditing}
                  className={`text-sm text-slate-700 w-full bg-transparent border-none focus:ring-0 p-0 ${isEditing ? 'border-b border-slate-100 pb-1 cursor-text' : 'cursor-default'}`}
                  value={item}
                  onChange={(e) => handleUpdate('weaknesses', i, e.target.value)}
                />
              </li>
            ))}
            {isEditing && (
              <button onClick={() => addItem('weaknesses')} className="text-[10px] font-bold text-amber-400 hover:text-amber-600 uppercase">+ Adicionar</button>
            )}
          </ul>
        </div>

        {/* Quadrante O - Oportunidades */}
        <div className="bg-white rounded-3xl p-8 border-2 border-slate-50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-110"></div>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-12 bg-green-500 text-white rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg shadow-green-100">O</span>
            <div>
              <h4 className="font-black text-green-600 uppercase tracking-widest text-sm">Oportunidades</h4>
              <p className="text-[10px] text-slate-400 font-bold">AMBIENTE EXTERNO (+)</p>
            </div>
          </div>
          <ul className="space-y-3">
            {swot.opportunities.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                <input 
                  disabled={!isEditing}
                  className={`text-sm text-slate-700 w-full bg-transparent border-none focus:ring-0 p-0 ${isEditing ? 'border-b border-slate-100 pb-1 cursor-text' : 'cursor-default'}`}
                  value={item}
                  onChange={(e) => handleUpdate('opportunities', i, e.target.value)}
                />
              </li>
            ))}
            {isEditing && (
              <button onClick={() => addItem('opportunities')} className="text-[10px] font-bold text-green-400 hover:text-green-600 uppercase">+ Adicionar</button>
            )}
          </ul>
        </div>

        {/* Quadrante T - Ameaças */}
        <div className="bg-white rounded-3xl p-8 border-2 border-slate-50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-110"></div>
          <div className="flex items-center gap-4 mb-6">
            <span className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl font-black shadow-lg shadow-blue-100">T</span>
            <div>
              <h4 className="font-black text-blue-600 uppercase tracking-widest text-sm">Ameaças</h4>
              <p className="text-[10px] text-slate-400 font-bold">AMBIENTE EXTERNO (-)</p>
            </div>
          </div>
          <ul className="space-y-3">
            {swot.threats.map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full"></span>
                <input 
                  disabled={!isEditing}
                  className={`text-sm text-slate-700 w-full bg-transparent border-none focus:ring-0 p-0 ${isEditing ? 'border-b border-slate-100 pb-1 cursor-text' : 'cursor-default'}`}
                  value={item}
                  onChange={(e) => handleUpdate('threats', i, e.target.value)}
                />
              </li>
            ))}
            {isEditing && (
              <button onClick={() => addItem('threats')} className="text-[10px] font-bold text-blue-400 hover:text-blue-600 uppercase">+ Adicionar</button>
            )}
          </ul>
        </div>
      </div>

      <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-xl">💡</div>
          <p className="text-xs text-slate-600 italic">
            Dica de Gestão: Use as <strong className="text-red-600">Forças</strong> para mitigar as <strong className="text-blue-600">Ameaças</strong> e potencializar as <strong className="text-green-600">Oportunidades</strong>.
          </p>
        </div>
        <button className="text-[10px] font-black uppercase text-slate-400 hover:text-slate-600 tracking-widest">Ver Histórico de Matrizes</button>
      </div>
    </div>
  );
};

export default SwotModule;
