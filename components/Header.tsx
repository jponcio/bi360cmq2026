
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-900 text-white py-6 px-8 shadow-md border-b-4 border-blue-600">
      <div className="container mx-auto">
        <h1 className="text-2xl font-bold tracking-tight">BI 360° Camaquã – Inteligência Pública de Camaquã</h1>
        <p className="text-blue-300 text-sm mt-1 uppercase tracking-widest font-medium">
          Cuidando da nossa gente com dados e decisões
        </p>
      </div>
    </header>
  );
};

export default Header;
