
import React from 'react';

const InstitutionalCard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm flex items-center space-x-4">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">AD</div>
        <div>
          <h3 className="text-slate-500 text-xs uppercase font-bold tracking-wider">Prefeito</h3>
          <p className="text-lg font-bold text-slate-800">Abner Dillmann</p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm flex items-center space-x-4">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold text-xl">LD</div>
        <div>
          <h3 className="text-slate-500 text-xs uppercase font-bold tracking-wider">Vice-Prefeito</h3>
          <p className="text-lg font-bold text-slate-800">Luciano P. Dias</p>
        </div>
      </div>
    </div>
  );
};

export default InstitutionalCard;
