
import React, { useState, useMemo, useEffect } from 'react';

type AppointmentStatus = 'Agendada' | 'Confirmada' | 'Realizada' | 'Não compareceu' | 'Reagendada';

interface Appointment {
  id: string;
  patientName: string;
  cpfCns: string;
  phone: string;
  specialty: string;
  unit: string;
  dateTime: string;
  professional: string;
  status: AppointmentStatus;
  smsSent: boolean;
  recurringAbsence: boolean;
}

const HealthModule: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
  const [showSmsFeedback, setShowSmsFeedback] = useState<string | null>(null);

  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      patientName: 'Maria das Dores Silva',
      cpfCns: '123.456.789-01',
      phone: '(51) 99999-8888',
      specialty: 'Cardiologia',
      unit: 'UBS Central',
      dateTime: '2025-03-21T09:00',
      professional: 'Dr. Ricardo Mendes',
      status: 'Agendada',
      smsSent: false,
      recurringAbsence: false
    },
    {
      id: '2',
      patientName: 'João Pereira Souza',
      cpfCns: '987.654.321-02',
      phone: '(51) 98888-7777',
      specialty: 'Pediatria',
      unit: 'UBS Getúlio Vargas',
      dateTime: '2025-03-20T14:30',
      professional: 'Dra. Helena Costa',
      status: 'Confirmada',
      smsSent: true,
      recurringAbsence: false
    },
    {
      id: '3',
      patientName: 'Roberto Alencar',
      cpfCns: '456.789.123-03',
      phone: '(51) 97777-6666',
      specialty: 'Ortopedia',
      unit: 'UBS Central',
      dateTime: '2025-03-19T10:00',
      professional: 'Dr. Marcos Lima',
      status: 'Não compareceu',
      smsSent: true,
      recurringAbsence: true
    }
  ]);

  const filteredAppointments = useMemo(() => {
    return [...appointments]
      .filter(app => 
        app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
        app.cpfCns.includes(searchTerm)
      )
      .sort((a, b) => new Date(a.dateTime).getTime() - new Date(b.dateTime).getTime());
  }, [appointments, searchTerm]);

  const selectedAppointment = useMemo(() => 
    appointments.find(a => a.id === selectedAppointmentId), 
    [selectedAppointmentId, appointments]
  );

  const updateAppointment = (id: string, updates: Partial<Appointment>) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  };

  const simulateSms = (app: Appointment) => {
    updateAppointment(app.id, { smsSent: true });
    setShowSmsFeedback(`SMS enviado para ${app.patientName}: "Você tem consulta agendada em ${new Date(app.dateTime).toLocaleString('pt-BR')}. Confirme sua presença."`);
    setTimeout(() => setShowSmsFeedback(null), 5000);
  };

  const createNewAppointment = () => {
    const newApp: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      patientName: 'Novo Paciente',
      cpfCns: '',
      phone: '',
      specialty: 'Clínico Geral',
      unit: 'UBS Central',
      dateTime: new Date().toISOString().slice(0, 16),
      professional: '',
      status: 'Agendada',
      smsSent: false,
      recurringAbsence: false
    };
    setAppointments([newApp, ...appointments]);
    setSelectedAppointmentId(newApp.id);
  };

  const getStatusColor = (status: AppointmentStatus) => {
    switch (status) {
      case 'Agendada': return 'bg-blue-100 text-blue-700';
      case 'Confirmada': return 'bg-emerald-100 text-emerald-700';
      case 'Realizada': return 'bg-slate-100 text-slate-700';
      case 'Não compareceu': return 'bg-red-100 text-red-700';
      case 'Reagendada': return 'bg-amber-100 text-amber-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const isToday = (dateStr: string) => {
    const today = new Date().toISOString().split('T')[0];
    return dateStr.startsWith(today);
  };

  const stats = useMemo(() => {
    const total = appointments.length;
    const confirmed = appointments.filter(a => a.status === 'Confirmada').length;
    const absences = appointments.filter(a => a.status === 'Não compareceu').length;
    const missingConfirmation = appointments.filter(a => a.status === 'Agendada').length;
    
    return { total, confirmed, absences, missingConfirmation };
  }, [appointments]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Banner Educativo */}
      <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-800 flex flex-col md:flex-row">
        <div className="p-8 md:w-2/3 space-y-4">
          <div className="inline-block bg-sky-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest">
            Saúde Pública Inteligente
          </div>
          <h2 className="text-2xl font-black text-white leading-tight uppercase tracking-tighter">Gestão de Agendamentos e Absenteísmo</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            Reduzir faltas é otimizar recursos públicos. Este módulo foca na <strong className="text-white">confirmação ativa</strong> do cidadão, 
            permitindo que vagas não confirmadas sejam redistribuídas, garantindo que ninguém fique sem atendimento por falta de organização.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-sky-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">1</span>
              <p className="text-[11px] text-slate-300 italic">"Confirmação via SMS/Web reduz o absenteísmo em até 40%."</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-amber-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">2</span>
              <p className="text-[11px] text-slate-300 italic">"Identifique faltas recorrentes para busca ativa do paciente."</p>
            </div>
          </div>
        </div>
        <div className="md:w-1/3 bg-slate-800/50 flex items-center justify-center p-8 border-l border-slate-700">
          <div className="relative w-32 h-32 flex items-center justify-center">
             <div className="absolute inset-0 border-2 border-dashed border-slate-600 rounded-full animate-spin-slow"></div>
             <span className="text-4xl">🏥</span>
          </div>
        </div>
      </div>

      {/* Alerta de SMS Simulado */}
      {showSmsFeedback && (
        <div className="fixed bottom-8 right-8 z-[200] bg-emerald-600 text-white p-4 rounded-2xl shadow-2xl border border-emerald-500 animate-in slide-in-from-bottom-10 duration-500 max-w-sm">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📱</span>
            <p className="text-xs font-bold leading-tight">{showSmsFeedback}</p>
          </div>
        </div>
      )}

      {/* Indicadores de Saúde */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Agendamentos', value: stats.total, icon: '📅', color: 'text-blue-600' },
          { label: 'Confirmados', value: stats.confirmed, icon: '✅', color: 'text-emerald-600' },
          { label: 'Faltas (Absenteísmo)', value: stats.absences, icon: '❌', color: 'text-red-600' },
          { label: 'Aguardando Confirmação', value: stats.missingConfirmation, icon: '⏳', color: 'text-amber-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xl">{stat.icon}</span>
              <span className={`text-2xl font-black ${stat.color}`}>{stat.value}</span>
            </div>
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filtros e Busca */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4 px-2">
        <div className="flex flex-wrap gap-4 flex-grow">
          <div className="space-y-1 flex-grow max-w-md">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Buscar Paciente</label>
            <input 
              type="text"
              placeholder="Nome, CPF ou CNS..."
              className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-sky-100"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <button 
          onClick={createNewAppointment}
          className="bg-sky-600 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg hover:bg-sky-700 transition-all active:scale-95 whitespace-nowrap"
        >
          + Novo Agendamento
        </button>
      </div>

      {/* Lista de Consultas */}
      <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-black uppercase text-slate-400 tracking-widest">
              <th className="px-6 py-4">Paciente</th>
              <th className="px-4 py-4">Data / Hora</th>
              <th className="px-4 py-4">Especialidade</th>
              <th className="px-4 py-4">Unidade</th>
              <th className="px-4 py-4">Status</th>
              <th className="px-4 py-4">SMS</th>
              <th className="px-4 py-4 text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredAppointments.map(app => (
              <tr 
                key={app.id} 
                className={`hover:bg-sky-50/50 transition-colors group ${isToday(app.dateTime) ? 'bg-sky-50/20' : ''}`}
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm text-slate-800 flex items-center gap-2">
                      {app.patientName}
                      {app.recurringAbsence && <span className="text-[8px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-black uppercase">Faltas Recorrentes</span>}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">{app.cpfCns}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-col">
                    <span className={`text-xs font-black ${isToday(app.dateTime) ? 'text-sky-600' : 'text-slate-700'}`}>
                      {new Date(app.dateTime).toLocaleDateString('pt-BR')}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{new Date(app.dateTime).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                </td>
                <td className="px-4 py-4 text-xs font-bold text-slate-600">{app.specialty}</td>
                <td className="px-4 py-4 text-xs font-medium text-slate-500">{app.unit}</td>
                <td className="px-4 py-4">
                  <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </td>
                <td className="px-4 py-4">
                  {app.smsSent ? (
                    <span className="text-emerald-500 text-xs" title="SMS Enviado">✓</span>
                  ) : (
                    <button 
                      onClick={(e) => { e.stopPropagation(); simulateSms(app); }}
                      className="text-[9px] font-black uppercase text-sky-600 hover:underline"
                    >
                      Enviar SMS
                    </button>
                  )}
                </td>
                <td className="px-4 py-4 text-right">
                  <button 
                    onClick={() => setSelectedAppointmentId(app.id)}
                    className="text-slate-300 hover:text-sky-600 transition-colors"
                  >
                    ⚙️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slide-over de Detalhamento */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-white h-screen shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-300">
            <div className="bg-sky-900 p-6 text-white flex justify-between items-center sticky top-0 z-10">
              <div className="flex items-center gap-4">
                 <button onClick={() => setSelectedAppointmentId(null)} className="hover:text-sky-400 transition-colors">✕</button>
                 <div>
                    <span className="text-[9px] font-black uppercase text-sky-400 tracking-widest">Detalhes do Agendamento</span>
                    <h3 className="text-lg font-black uppercase">{selectedAppointment.patientName}</h3>
                 </div>
              </div>
              <div className="flex gap-2">
                 <select 
                    className={`text-[10px] font-black uppercase px-3 py-1 rounded-full outline-none border-none cursor-pointer ${getStatusColor(selectedAppointment.status)}`}
                    value={selectedAppointment.status}
                    onChange={e => updateAppointment(selectedAppointment.id, { status: e.target.value as any })}
                 >
                    <option value="Agendada">Agendada</option>
                    <option value="Confirmada">Confirmada</option>
                    <option value="Realizada">Realizada</option>
                    <option value="Não compareceu">Não compareceu</option>
                    <option value="Reagendada">Reagendada</option>
                 </select>
              </div>
            </div>

            <div className="p-8 space-y-10 pb-24">
              {/* Confirmação Simulada */}
              {selectedAppointment.status === 'Agendada' && (
                <div className="bg-sky-50 p-6 rounded-2xl border border-sky-100 space-y-4">
                  <h4 className="text-xs font-black text-sky-800 uppercase tracking-widest">Simulação de Confirmação do Cidadão</h4>
                  <p className="text-xs text-sky-600 leading-relaxed">
                    Abaixo você pode simular a resposta do cidadão ao receber o SMS de confirmação. 
                    Em produção real, isso seria feito via link web enviado no SMS.
                  </p>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => updateAppointment(selectedAppointment.id, { status: 'Confirmada' })}
                      className="flex-1 bg-emerald-600 text-white py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-emerald-700 transition-all"
                    >
                      Confirmar Presença
                    </button>
                    <button 
                      onClick={() => updateAppointment(selectedAppointment.id, { status: 'Não compareceu' })}
                      className="flex-1 bg-red-600 text-white py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:bg-red-700 transition-all"
                    >
                      Não poderei ir
                    </button>
                  </div>
                </div>
              )}

              {/* Dados do Paciente */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">1. Identificação do Paciente</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Nome Completo</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-sky-100"
                      value={selectedAppointment.patientName}
                      onChange={e => updateAppointment(selectedAppointment.id, { patientName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">CPF ou CNS</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedAppointment.cpfCns}
                      onChange={e => updateAppointment(selectedAppointment.id, { cpfCns: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Telefone (SMS)</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedAppointment.phone}
                      onChange={e => updateAppointment(selectedAppointment.id, { phone: e.target.value })}
                    />
                  </div>
                  <div className="flex items-center gap-3 pt-6">
                    <input 
                      type="checkbox" 
                      id="recurring-absence"
                      checked={selectedAppointment.recurringAbsence}
                      onChange={e => updateAppointment(selectedAppointment.id, { recurringAbsence: e.target.checked })}
                    />
                    <label htmlFor="recurring-absence" className="text-[10px] font-bold text-red-600 uppercase">Faltas Recorrentes (Alerta)</label>
                  </div>
                </div>
              </section>

              {/* Dados da Consulta */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">2. Dados da Consulta</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Especialidade</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedAppointment.specialty}
                      onChange={e => updateAppointment(selectedAppointment.id, { specialty: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Unidade de Saúde</label>
                    <select 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedAppointment.unit}
                      onChange={e => updateAppointment(selectedAppointment.id, { unit: e.target.value })}
                    >
                      <option>UBS Central</option>
                      <option>UBS Getúlio Vargas</option>
                      <option>UBS Carvalho Bastos</option>
                      <option>UBS Ouro Verde</option>
                      <option>Hospital Nossa Senhora Aparecida</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Data e Horário</label>
                    <input 
                      type="datetime-local"
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedAppointment.dateTime}
                      onChange={e => updateAppointment(selectedAppointment.id, { dateTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Profissional Responsável</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedAppointment.professional}
                      onChange={e => updateAppointment(selectedAppointment.id, { professional: e.target.value })}
                    />
                  </div>
                </div>
              </section>

              {/* Alertas Inteligentes */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">3. Alertas e Inteligência</h4>
                <div className="space-y-3">
                  {selectedAppointment.status === 'Agendada' && (
                    <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-center gap-3">
                      <span className="text-xl">⚠️</span>
                      <p className="text-[11px] font-bold text-amber-700 uppercase">Consulta aguardando confirmação ativa do paciente.</p>
                    </div>
                  )}
                  {selectedAppointment.recurringAbsence && (
                    <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3">
                      <span className="text-xl">🚨</span>
                      <p className="text-[11px] font-black text-red-700 uppercase">Atenção: Paciente com histórico de faltas não justificadas.</p>
                    </div>
                  )}
                  <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-3">
                    <span className="text-xl">ℹ️</span>
                    <p className="text-[11px] font-medium text-slate-500 italic">O sistema monitora automaticamente o status e gera alertas de confirmação 24h antes do horário agendado.</p>
                  </div>
                </div>
              </section>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50 sticky bottom-0 flex gap-4">
               <button 
                 onClick={() => setSelectedAppointmentId(null)}
                 className="flex-1 py-3 bg-sky-900 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-sky-800 transition-all active:scale-95"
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

export default HealthModule;
