
# BI 360° Camaquã – Inteligência Pública

## 1. Visão do Produto
O BI 360° Camaquã é o Single Source of Truth (SSOT) da Prefeitura de Camaquã. Não é um ERP nem um Portal da Transparência, mas um **Sistema Operacional de Gestão Pública**. Focado em apoiar decisões rápidas, comunicação estratégica e aprendizado institucional.

## 2. Stack Sugerida (Conceitual)
- **Frontend**: React 18+, TypeScript, Tailwind CSS.
- **Backend/DB**: Supabase (PostgreSQL + Auth + Realtime).
- **Hospedagem**: Vercel.
- **Visualização**: D3.js / Recharts (para indicadores) e Leaflet/Mapbox (para território).

## 3. Lista de Módulos
- **Painel Macro**: Visão consolidada de KPIs.
- **Projetos**: Gestão de portfólio estratégico (PMI/Ágil).
- **OKRs**: Alinhamento de metas e resultados-chave (Gestão por Resultados).
- **Matriz SWOT**: Planejamento e diagnóstico situacional.
- **Território Vivo**: Georreferenciamento de demandas com mapa real.
- **Governança**: Registro de decisões, ritos e Escola de Governo (Aprendizado Institucional).
- **Kanban das Secretarias**: Gestão visual de fluxos por colunas.

## 4. Regras de Isolamento
1. Cada módulo possui sua própria pasta e arquivos de componente/serviço.
2. Comunicação entre módulos deve ser feita via Props ou Global Store, respeitando interfaces em `types.ts`.
3. Módulos devem ser funcionais independentemente da presença de outros.

## 5. Changelog
- **LOG-001**: Criação da estrutura inicial modular (baseline estável). Arquitetura de dados definida.
- **LOG-002**: Reestruturação do Kanban para layout Trello e ativação do Mapa Real no Território Vivo (Leaflet).
- **LOG-003**: Consolidação do Kanban das 14 Secretarias com lógica de preview top-5 e isolamento de quadros por pasta.
- **LOG-004**: Novo Módulo de Projetos reestruturado com visão Monday.com, detalhamento de accountability e progresso por checklists de entregas.
- **LOG-005**: Reestruturação do Módulo OKR com banner educativo, gestão de lições aprendidas e cálculo automático de progresso baseado em múltiplos KRs.
- **LOG-006**: Reestruturação do Módulo de Governança com foco em Escola de Governo, registro de ritos de reunião, decisões com accountability e banco de memórias de aprendizado.
