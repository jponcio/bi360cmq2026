
import React, { useState, useMemo } from 'react';

interface RHEvent {
  id: string;
  type: 'Férias' | 'Licença Médica' | 'Licença Maternidade' | 'Afastamento' | 'Outros';
  startDate: string;
  endDate: string;
  observation: string;
}

interface Employee {
  id: string;
  name: string;
  cpf: string;
  role: string;
  department: string;
  admissionDate: string;
  contractType: 'Efetivo' | 'Contratado' | 'Comissionado';
  phone: string;
  email: string;
  status: 'Ativo' | 'Afastado' | 'Desligado';
  observations: string;
  events: RHEvent[];
}

const HRModule: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('Todos');
  const [filterStatus, setFilterStatus] = useState('Todos');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null);
  
  const [employees, setEmployees] = useState<Employee[]>([
    {
      id: '1',
      name: 'Ana Silva Oliveira',
      cpf: '123.456.789-00',
      role: 'Analista Administrativo',
      department: 'Administração',
      admissionDate: '2022-03-15',
      contractType: 'Efetivo',
      phone: '(51) 98888-7777',
      email: 'ana.silva@camaqua.rs.gov.br',
      status: 'Ativo',
      observations: 'Funcionária exemplar, destaque no setor.',
      events: [
        { id: 'e1', type: 'Férias', startDate: '2024-01-02', endDate: '2024-01-31', observation: 'Período aquisitivo 2023' }
      ]
    },
    {
      id: '2',
      name: 'Carlos Eduardo Santos',
      cpf: '987.654.321-11',
      role: 'Médico Clínico Geral',
      department: 'Saúde',
      admissionDate: '2021-06-10',
      contractType: 'Contratado',
      phone: '(51) 97777-6666',
      email: 'carlos.santos@camaqua.rs.gov.br',
      status: 'Afastado',
      observations: 'Afastado por licença médica prolongada.',
      events: [
        { id: 'e2', type: 'Licença Médica', startDate: '2025-02-10', endDate: '2025-05-10', observation: 'Tratamento de saúde' }
      ]
    }
  ]);

  const departments = ['Todos', 'Administração', 'Saúde', 'Educação', 'Obras', 'Planejamento', 'Fazenda'];
  const statuses = ['Todos', 'Ativo', 'Afastado', 'Desligado'];

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           emp.cpf.includes(searchTerm);
      const matchesDept = filterDepartment === 'Todos' || emp.department === filterDepartment;
      const matchesStatus = filterStatus === 'Todos' || emp.status === filterStatus;
      return matchesSearch && matchesDept && matchesStatus;
    });
  }, [employees, searchTerm, filterDepartment, filterStatus]);

  const selectedEmployee = useMemo(() => 
    employees.find(e => e.id === selectedEmployeeId), 
    [selectedEmployeeId, employees]
  );

  const stats = useMemo(() => {
    const total = employees.length;
    const active = employees.filter(e => e.status === 'Ativo').length;
    const away = employees.filter(e => e.status === 'Afastado').length;
    
    // Simulated turnover and avg tenure
    const turnover = 2.4; 
    const avgTenure = 3.2; 

    return { total, active, away, turnover, avgTenure };
  }, [employees]);

  const updateEmployee = (id: string, updates: Partial<Employee>) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const createNewEmployee = () => {
    const newEmp: Employee = {
      id: Math.random().toString(36).substr(2, 9),
      name: 'Novo Funcionário',
      cpf: '',
      role: '',
      department: 'Administração',
      admissionDate: new Date().toISOString().split('T')[0],
      contractType: 'Efetivo',
      phone: '',
      email: '',
      status: 'Ativo',
      observations: '',
      events: []
    };
    setEmployees([newEmp, ...employees]);
    setSelectedEmployeeId(newEmp.id);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Banner Educativo */}
      <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-xl border border-slate-800 flex flex-col md:flex-row">
        <div className="p-8 md:w-2/3 space-y-4">
          <div className="inline-block bg-emerald-600 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-widest">
            Gestão de Capital Humano
          </div>
          <h2 className="text-2xl font-black text-white leading-tight uppercase tracking-tighter">Gestão Estratégica de Pessoas</h2>
          <p className="text-slate-400 text-sm leading-relaxed">
            O sucesso da gestão pública depende da capacidade de execução das equipes. 
            Este módulo permite monitorar a <strong className="text-white">disponibilidade real</strong> da força de trabalho, 
            gerenciar afastamentos e planejar a continuidade dos serviços.
          </p>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-emerald-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">1</span>
              <p className="text-[11px] text-slate-300 italic">"Gente certa no lugar certo. Monitore cargos e competências."</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="bg-slate-800 text-blue-400 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">2</span>
              <p className="text-[11px] text-slate-300 italic">"Antecipe gargalos de pessoal acompanhando licenças e férias."</p>
            </div>
          </div>
        </div>
        <div className="md:w-1/3 bg-slate-800/50 flex items-center justify-center p-8 border-l border-slate-700">
          <div className="relative w-32 h-32 flex items-center justify-center">
             <div className="absolute inset-0 border-2 border-dashed border-slate-600 rounded-full animate-spin-slow"></div>
             <span className="text-4xl">👥</span>
          </div>
        </div>
      </div>

      {/* Dashboard de Indicadores */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {[
          { label: 'Total Funcionários', value: stats.total, icon: '👥', color: 'text-blue-600' },
          { label: 'Ativos', value: stats.active, icon: '✅', color: 'text-emerald-600' },
          { label: 'Afastados/Licença', value: stats.away, icon: '🏥', color: 'text-amber-600' },
          { label: 'Taxa Turnover', value: `${stats.turnover}%`, icon: '🔄', color: 'text-slate-600' },
          { label: 'Tempo Médio (Anos)', value: stats.avgTenure, icon: '⏳', color: 'text-indigo-600' },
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
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Buscar Funcionário</label>
            <input 
              type="text"
              placeholder="Nome ou CPF..."
              className="w-full bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-bold text-slate-700 outline-none focus:ring-2 focus:ring-emerald-100"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Secretaria</label>
            <select 
              className="bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-bold text-slate-700 outline-none"
              value={filterDepartment}
              onChange={e => setFilterDepartment(e.target.value)}
            >
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase text-slate-400 ml-1">Status</label>
            <select 
              className="bg-white border border-slate-200 p-2.5 rounded-xl text-xs font-bold text-slate-700 outline-none"
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
            >
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <button 
          onClick={createNewEmployee}
          className="bg-emerald-600 text-white px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg hover:bg-emerald-700 transition-all active:scale-95 whitespace-nowrap"
        >
          + Novo Funcionário
        </button>
      </div>

      {/* Lista de Funcionários */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredEmployees.map(emp => (
          <div 
            key={emp.id}
            onClick={() => setSelectedEmployeeId(emp.id)}
            className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-emerald-200 cursor-pointer transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-xl group-hover:bg-emerald-50 transition-colors">
                👤
              </div>
              <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase ${
                emp.status === 'Ativo' ? 'bg-emerald-100 text-emerald-700' : 
                emp.status === 'Afastado' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
              }`}>
                {emp.status}
              </span>
            </div>
            <h3 className="font-black text-slate-800 uppercase tracking-tight mb-1">{emp.name}</h3>
            <p className="text-[11px] font-bold text-emerald-600 uppercase mb-3">{emp.role}</p>
            
            <div className="space-y-2 border-t border-slate-50 pt-3">
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400 font-bold uppercase">Secretaria</span>
                <span className="text-slate-700 font-black">{emp.department}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400 font-bold uppercase">Vínculo</span>
                <span className="text-slate-700 font-black">{emp.contractType}</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-slate-400 font-bold uppercase">Admissão</span>
                <span className="text-slate-700 font-mono">{emp.admissionDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slide-over de Detalhamento */}
      {selectedEmployee && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-2xl bg-white h-screen shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-300">
            <div className="bg-emerald-900 p-6 text-white flex justify-between items-center sticky top-0 z-10">
              <div className="flex items-center gap-4">
                 <button onClick={() => setSelectedEmployeeId(null)} className="hover:text-emerald-400 transition-colors">✕</button>
                 <div>
                    <span className="text-[9px] font-black uppercase text-emerald-400 tracking-widest">Ficha do Funcionário</span>
                    <h3 className="text-lg font-black uppercase">{selectedEmployee.name}</h3>
                 </div>
              </div>
              <div className="flex gap-2">
                 <select 
                    className="bg-emerald-800 text-white text-[10px] font-black uppercase px-3 py-1 rounded-full outline-none border-none cursor-pointer"
                    value={selectedEmployee.status}
                    onChange={e => updateEmployee(selectedEmployee.id, { status: e.target.value as any })}
                 >
                    <option value="Ativo">Ativo</option>
                    <option value="Afastado">Afastado</option>
                    <option value="Desligado">Desligado</option>
                 </select>
              </div>
            </div>

            <div className="p-8 space-y-10 pb-24">
              {/* Dados Básicos */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">1. Informações Cadastrais</h4>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Nome Completo</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-100"
                      value={selectedEmployee.name}
                      onChange={e => updateEmployee(selectedEmployee.id, { name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">CPF</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEmployee.cpf}
                      onChange={e => updateEmployee(selectedEmployee.id, { cpf: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Cargo</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEmployee.role}
                      onChange={e => updateEmployee(selectedEmployee.id, { role: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Secretaria</label>
                    <select 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEmployee.department}
                      onChange={e => updateEmployee(selectedEmployee.id, { department: e.target.value })}
                    >
                      {departments.filter(d => d !== 'Todos').map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Data de Admissão</label>
                    <input 
                      type="date"
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEmployee.admissionDate}
                      onChange={e => updateEmployee(selectedEmployee.id, { admissionDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Tipo de Vínculo</label>
                    <select 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEmployee.contractType}
                      onChange={e => updateEmployee(selectedEmployee.id, { contractType: e.target.value as any })}
                    >
                      <option value="Efetivo">Efetivo</option>
                      <option value="Contratado">Contratado</option>
                      <option value="Comissionado">Comissionado</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Telefone</label>
                    <input 
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEmployee.phone}
                      onChange={e => updateEmployee(selectedEmployee.id, { phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Email</label>
                    <input 
                      type="email"
                      className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm font-bold text-slate-800 outline-none"
                      value={selectedEmployee.email}
                      onChange={e => updateEmployee(selectedEmployee.id, { email: e.target.value })}
                    />
                  </div>
                </div>
              </section>

              {/* Eventos de RH */}
              <section className="space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">2. Histórico e Eventos (Férias/Licenças)</h4>
                  <button 
                    onClick={() => {
                      const newEvent: RHEvent = {
                        id: Math.random().toString(),
                        type: 'Férias',
                        startDate: '',
                        endDate: '',
                        observation: ''
                      };
                      updateEmployee(selectedEmployee.id, { events: [newEvent, ...selectedEmployee.events] });
                    }}
                    className="text-[10px] font-black text-emerald-600 hover:underline uppercase"
                  >
                    + Novo Evento
                  </button>
                </div>
                
                <div className="space-y-3">
                  {selectedEmployee.events.map(event => (
                    <div key={event.id} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                      <div className="grid grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase">Tipo</label>
                          <select 
                            className="w-full bg-white border border-slate-200 p-1.5 rounded text-xs font-bold outline-none"
                            value={event.type}
                            onChange={e => {
                              const newEvents = selectedEmployee.events.map(ev => ev.id === event.id ? { ...ev, type: e.target.value as any } : ev);
                              updateEmployee(selectedEmployee.id, { events: newEvents });
                            }}
                          >
                            <option>Férias</option>
                            <option>Licença Médica</option>
                            <option>Licença Maternidade</option>
                            <option>Afastamento</option>
                            <option>Outros</option>
                          </select>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase">Início</label>
                          <input 
                            type="date"
                            className="w-full bg-white border border-slate-200 p-1.5 rounded text-xs outline-none"
                            value={event.startDate}
                            onChange={e => {
                              const newEvents = selectedEmployee.events.map(ev => ev.id === event.id ? { ...ev, startDate: e.target.value } : ev);
                              updateEmployee(selectedEmployee.id, { events: newEvents });
                            }}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[9px] font-bold text-slate-400 uppercase">Fim</label>
                          <input 
                            type="date"
                            className="w-full bg-white border border-slate-200 p-1.5 rounded text-xs outline-none"
                            value={event.endDate}
                            onChange={e => {
                              const newEvents = selectedEmployee.events.map(ev => ev.id === event.id ? { ...ev, endDate: e.target.value } : ev);
                              updateEmployee(selectedEmployee.id, { events: newEvents });
                            }}
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-bold text-slate-400 uppercase">Observação</label>
                        <textarea 
                          className="w-full bg-white border border-slate-200 p-2 rounded text-xs outline-none h-16 resize-none"
                          value={event.observation}
                          onChange={e => {
                            const newEvents = selectedEmployee.events.map(ev => ev.id === event.id ? { ...ev, observation: e.target.value } : ev);
                            updateEmployee(selectedEmployee.id, { events: newEvents });
                          }}
                        />
                      </div>
                      <button 
                        onClick={() => {
                          const newEvents = selectedEmployee.events.filter(ev => ev.id !== event.id);
                          updateEmployee(selectedEmployee.id, { events: newEvents });
                        }}
                        className="text-[9px] font-bold text-red-500 uppercase hover:underline"
                      >
                        Remover Evento
                      </button>
                    </div>
                  ))}
                  {selectedEmployee.events.length === 0 && (
                    <p className="text-center py-6 text-xs text-slate-400 italic">Nenhum evento registrado.</p>
                  )}
                </div>
              </section>

              {/* Observações Gerais */}
              <section className="space-y-4">
                <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest border-b pb-2">3. Observações Gerais</h4>
                <textarea 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-lg text-sm text-slate-800 h-32 resize-none outline-none"
                  placeholder="Informações adicionais, competências, histórico..."
                  value={selectedEmployee.observations}
                  onChange={e => updateEmployee(selectedEmployee.id, { observations: e.target.value })}
                />
              </section>
            </div>

            <div className="p-6 border-t border-slate-100 bg-slate-50/50 sticky bottom-0 flex gap-4">
               <button 
                 onClick={() => setSelectedEmployeeId(null)}
                 className="flex-1 py-3 bg-emerald-900 text-white rounded-xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-emerald-800 transition-all active:scale-95"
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

export default HRModule;
