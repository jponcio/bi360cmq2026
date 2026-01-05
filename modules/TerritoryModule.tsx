
import React, { useEffect, useRef, useState } from 'react';

// Extend Window interface to include Leaflet (L)
declare global {
  interface Window {
    L: any;
  }
}

interface Demand {
  id: string;
  title: string;
  lat: number;
  lng: number;
  critical: boolean;
  status: string;
  desc: string;
}

const TerritoryModule: React.FC = () => {
  const leafletRef = useRef<any>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    demand: '',
    cep: '',
    address: '',
    number: '',
    phone: '',
    department: 'Obras',
    status: 'Em andamento',
    justification: ''
  });

  const demands: Demand[] = [
    { id: '1', title: 'Reparo em Adutora - Viegas', lat: -30.8524, lng: -51.8124, critical: true, status: 'Crítico', desc: 'Aguardando peça especializada' },
    { id: '2', title: 'Iluminação Praça Central', lat: -30.8509, lng: -51.8091, critical: false, status: 'Atenção', desc: 'Cronograma de manutenção' },
    { id: '3', title: 'Limpeza de Valeta - Ouro Verde', lat: -30.8650, lng: -51.8200, critical: false, status: 'Pendente', desc: 'Solicitação via aplicativo' },
  ];

  useEffect(() => {
    const L = window.L;
    if (!L) return;

    if (leafletRef.current) {
        leafletRef.current.remove();
    }

    const map = L.map('map-container').setView([-30.8510, -51.8095], 14);
    leafletRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    demands.forEach(d => {
      const markerOptions = {
        className: d.critical ? 'pin-critical' : '',
        html: `<div style="width: 14px; height: 14px; background: ${d.critical ? '#dc2626' : '#f59e0b'}; border: 2px solid white; border-radius: 50%;"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      };

      const markerIcon = L.divIcon(markerOptions);
      const m = L.marker([d.lat, d.lng], { icon: markerIcon }).addTo(map);
      
      m.bindPopup(`<strong>${d.title}</strong><br/>${d.desc}`);
      m.on('click', () => setSelectedId(d.id));
    });

    setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      if (leafletRef.current) {
        leafletRef.current.remove();
        leafletRef.current = null;
      }
    };
  }, []);

  const handleCepChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const cep = e.target.value.replace(/\D/g, '');
    setFormData({ ...formData, cep });
    
    if (cep.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();
        if (!data.erro) {
          setFormData(prev => ({
            ...prev,
            address: `${data.logradouro}, ${data.bairro}, ${data.localidade} - ${data.uf}`
          }));
        }
      } catch (error) {
        console.error("Erro ao buscar CEP", error);
      }
    }
  };

  const focusDemand = (d: Demand) => {
    setSelectedId(d.id);
    if (leafletRef.current) {
      leafletRef.current.flyTo([d.lat, d.lng], 16, { animate: true, duration: 1.5 });
      leafletRef.current.eachLayer((layer: any) => {
        if (window.L && layer instanceof window.L.Marker) {
          const latLng = layer.getLatLng();
          if (latLng.lat === d.lat && latLng.lng === d.lng) {
            layer.openPopup();
          }
        }
      });
    }
  };

  const needsJustification = ['Depende de', 'Parado', 'Cancelado'].includes(formData.status);

  // Estilos de input aprimorados: fundo branco/claro e texto escuro para legibilidade máxima
  const inputClass = "w-full border border-slate-200 bg-white rounded-lg p-2.5 text-sm text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all shadow-sm";
  const labelClass = "text-[10px] font-bold text-slate-500 uppercase mb-1.5 block tracking-widest";

  return (
    <div className="space-y-6 relative">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Território Vivo (Inteligência Geográfica)</h2>
        <div className="flex gap-4">
           <span className="flex items-center text-[10px] text-slate-500 font-bold uppercase">
             <span className="w-3 h-3 bg-red-600 rounded-full mr-2 shadow-sm animate-pulse"></span> Crítico
           </span>
           <span className="flex items-center text-[10px] text-slate-500 font-bold uppercase">
             <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2 shadow-sm"></span> Atenção
           </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-2/3">
          <div 
            id="map-container" 
            className="border border-slate-200 shadow-inner bg-slate-100 overflow-hidden"
            style={{ minHeight: '400px' }}
          ></div>
        </div>

        <div className="w-full lg:w-1/3 space-y-4">
          <h3 className="font-black text-xs text-slate-400 uppercase tracking-widest px-1">Demandas em Destaque</h3>
          <div className="space-y-3 overflow-y-auto max-h-[430px] pr-2 custom-scrollbar">
            {demands.map(d => (
              <button
                key={d.id}
                onClick={() => focusDemand(d)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                  selectedId === d.id 
                    ? 'border-blue-500 bg-blue-50 shadow-md ring-2 ring-blue-100' 
                    : 'border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-md ${
                    d.critical ? 'bg-red-600 text-white' : 'bg-yellow-500 text-white'
                  }`}>
                    {d.status}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">ID_{d.id}</span>
                </div>
                <p className="font-bold text-sm text-slate-800 leading-snug">{d.title}</p>
                <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">{d.desc}</p>
              </button>
            ))}
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full py-4 bg-slate-900 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-blue-700 transition-all active:scale-95"
          >
            Abrir Chamado Territorial
          </button>
        </div>
      </div>

      {/* Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[95vh] animate-in zoom-in-95 duration-200">
            <div className="bg-slate-900 px-6 py-5 flex justify-between items-center text-white">
              <h3 className="font-bold uppercase tracking-widest text-sm">Novo Chamado Territorial</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors p-1">✕</button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-5">
              <div className="grid grid-cols-2 gap-5">
                <div className="col-span-2">
                  <label className={labelClass}>Nome do Requerente</label>
                  <input 
                    type="text" 
                    placeholder="Nome completo do cidadão"
                    className={inputClass}
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="col-span-2">
                  <label className={labelClass}>Demanda / Descrição</label>
                  <textarea 
                    placeholder="O que precisa ser resolvido?"
                    className={`${inputClass} h-24 resize-none`}
                    value={formData.demand}
                    onChange={e => setFormData({...formData, demand: e.target.value})}
                  ></textarea>
                </div>
                <div>
                  <label className={labelClass}>CEP (Busca Automática)</label>
                  <input 
                    type="text" 
                    maxLength={8}
                    className={inputClass}
                    value={formData.cep}
                    onChange={handleCepChange}
                    placeholder="96780000"
                  />
                </div>
                <div>
                  <label className={labelClass}>Número</label>
                  <input 
                    type="text" 
                    placeholder="S/N ou Nº"
                    className={inputClass}
                    value={formData.number}
                    onChange={e => setFormData({...formData, number: e.target.value})}
                  />
                </div>
                <div className="col-span-2">
                  <label className={labelClass}>Endereço Identificado</label>
                  <input 
                    type="text" 
                    readOnly
                    className="w-full border border-slate-100 bg-slate-50 rounded-lg p-2.5 text-sm text-slate-600 italic outline-none cursor-default"
                    value={formData.address || 'Aguardando CEP...'}
                  />
                </div>
                <div>
                  <label className={labelClass}>Telefone (Opcional)</label>
                  <input 
                    type="text" 
                    placeholder="(51) 9...."
                    className={inputClass}
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className={labelClass}>Secretaria Responsável</label>
                  <select 
                    className={inputClass}
                    value={formData.department}
                    onChange={e => setFormData({...formData, department: e.target.value})}
                  >
                    <option>Obras</option>
                    <option>Saúde</option>
                    <option>Educação</option>
                    <option>Infraestrutura</option>
                    <option>Meio Ambiente</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className={labelClass}>Status Inicial</label>
                  <select 
                    className={`${inputClass} font-bold`}
                    value={formData.status}
                    onChange={e => setFormData({...formData, status: e.target.value})}
                  >
                    <option>Em andamento</option>
                    <option>Concluído</option>
                    <option>Depende de</option>
                    <option>Parado</option>
                    <option>Cancelado</option>
                  </select>
                </div>

                {needsJustification && (
                  <div className="col-span-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-[10px] font-bold text-red-600 uppercase mb-1.5 block tracking-wider">Justificativa da Situação</label>
                    <textarea 
                      required
                      className="w-full border border-red-100 bg-red-50 rounded-lg p-2.5 text-sm text-red-900 h-20 outline-none resize-none placeholder-red-300"
                      placeholder="Por que o status foi alterado para esta condição?"
                      value={formData.justification}
                      onChange={e => setFormData({...formData, justification: e.target.value})}
                    ></textarea>
                  </div>
                )}
              </div>
            </div>
            
            <div className="p-6 bg-slate-50 border-t flex gap-4">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 text-slate-500 font-bold text-xs uppercase hover:bg-slate-200 rounded-xl transition-colors"
              >
                Cancelar
              </button>
              <button 
                className="flex-1 py-3 bg-blue-600 text-white font-bold text-xs uppercase rounded-xl shadow-lg hover:bg-blue-700 transition-all active:scale-[0.98]"
                onClick={() => {
                  console.log("Chamado salvo:", formData);
                  setIsModalOpen(false);
                }}
              >
                Salvar Chamado
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TerritoryModule;
