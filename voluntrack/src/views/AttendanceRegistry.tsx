import React from 'react';
import { ChevronLeft, ChevronRight, Download } from 'lucide-react';

const AttendanceRegistry: React.FC = () => {
  const volunteers = [
    { id: 1, name: 'SHIJIN', subId: 'SHIJIN(E/AAA/227)', area: 'STORE', color: 'blue', attendance: ['A', 'A', 'A', 'A', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'] },
    { id: 2, name: 'SHIJIN E.RAJITH', subId: 'SHIJIN(E.RAJITH/F0006)', area: 'PLANNING & BILLING', color: 'pink', attendance: ['P', 'P', 'T', 'P', 'P', 'P', 'P', 'P', 'P', 'T', 'P', 'P'] },
    { id: 3, name: 'SHIJIN E.XAMAN', subId: 'SHIJIN(E.XAMAN/AA/141)', area: 'STORE', color: 'orange', attendance: ['P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P', 'P'] },
    { id: 4, name: 'SHIJIN E.RAJITH', subId: 'SHIJIN(E.RAJITH/F0070)', area: 'PLANNING & BILLING', color: 'emerald', attendance: ['NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA'] },
    { id: 5, name: 'SHIJIN E.RAJITH', subId: 'SHIJIN(E.RAJITH/F0080)', area: 'PLANNING & BILLING', color: 'yellow', attendance: ['NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA', 'NA'] },
    { id: 6, name: 'SHIJIN G.DILLIRAP', subId: 'SHIJIN(E.G.DILLIRAP)', area: 'ADMIN', color: 'cyan', attendance: ['P', 'P', 'T', 'P', 'P', 'P', 'P', 'P', 'P', 'T', 'P', 'P'] },
  ];

  const days = [
    { num: 1, label: 'Thu' }, { num: 2, label: 'Fri' }, { num: 3, label: 'Sat' },
    { num: 4, label: 'Sun' }, { num: 5, label: 'Mon' }, { num: 6, label: 'Tue' },
    { num: 7, label: 'Wed' }, { num: 8, label: 'Thu' }, { num: 9, label: 'Fri' },
    { num: 10, label: 'Sat' }, { num: 11, label: 'Sun' }, { num: 12, label: 'Mon' },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'P': return 'bg-emerald-100 text-emerald-700';
      case 'A': return 'bg-red-100 text-red-700';
      case 'T': return 'bg-orange-100 text-orange-700';
      case 'NA': return 'bg-slate-100 text-slate-400';
      default: return 'bg-slate-50 text-slate-400';
    }
  };

  const getAvatarColor = (color: string) => {
    switch (color) {
      case 'blue': return 'bg-blue-600';
      case 'pink': return 'bg-pink-600';
      case 'orange': return 'bg-orange-600';
      case 'emerald': return 'bg-emerald-600';
      case 'yellow': return 'bg-yellow-500';
      case 'cyan': return 'bg-cyan-500';
      default: return 'bg-indigo-600';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-indigo-900 mb-2">Asistencia</h1>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Track</span>
          <span>/</span>
          <span className="text-indigo-600">Asistencia</span>
          <span>/</span>
          <span>Registro de Asistencia</span>
        </div>
      </div>

      <div className="card p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div>
            <label className="label">Sede</label>
            <select className="select-field">
              <option>Lima - San Miguel</option>
            </select>
          </div>
          <div>
            <label className="label">Grupo</label>
            <select className="select-field">
              <option>A</option>
            </select>
          </div>
          <div>
            <label className="label">Mes</label>
            <select className="select-field">
              <option>Febrero 2026</option>
            </select>
          </div>
          <button className="btn-secondary w-full md:w-auto self-end h-[42px]">
            Aceptar
          </button>
        </div>
      </div>

      <div className="card overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-indigo-50/50 border-b border-slate-200">
                <th className="px-4 py-4 text-xs font-bold text-slate-600 uppercase w-12">#</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-600 uppercase w-64">Voluntario</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-600 uppercase w-48">Área</th>
                {days.map(day => (
                  <th key={day.num} className="px-1 py-2 text-center w-10">
                    <div className="text-[10px] font-bold text-slate-900">{day.num}</div>
                    <div className="text-[8px] text-slate-400 uppercase">{day.label}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {volunteers.map((v) => (
                <tr key={v.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4 text-sm text-slate-600">{v.id}</td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${getAvatarColor(v.color)}`}>
                        {v.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{v.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{v.subId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[10px] font-bold">
                      {v.area}
                    </span>
                  </td>
                  {v.attendance.map((status, idx) => (
                    <td key={idx} className="px-1 py-4 text-center">
                      <div className={`w-7 h-7 mx-auto rounded flex items-center justify-center text-[10px] font-bold ${getStatusStyle(status)}`}>
                        {status === 'NA' ? '' : status}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-slate-100">
          <div className="text-sm text-slate-500">
            Mostrando 1-6 de 50 voluntarios
          </div>
          <div className="flex items-center gap-1">
            <button className="p-2 text-slate-400 hover:text-indigo-600 disabled:opacity-30" disabled>
              <ChevronLeft size={18} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md bg-indigo-600 text-white text-sm font-medium">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-slate-100 text-slate-600 text-sm font-medium">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-slate-100 text-slate-600 text-sm font-medium">3</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-slate-100 text-slate-600 text-sm font-medium">4</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-slate-100 text-slate-600 text-sm font-medium">5</button>
            <span className="px-1 text-slate-400">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-slate-100 text-slate-600 text-sm font-medium">15</button>
            <button className="p-2 text-slate-400 hover:text-indigo-600">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <div className="card p-6 mb-8">
        <h3 className="text-sm font-bold text-slate-900 mb-4">Leyenda de estatus</h3>
        <div className="flex flex-wrap gap-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-emerald-600 rounded"></div>
            <span className="text-xs font-medium text-slate-600"><span className="font-bold">P</span> Presente</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-600 rounded"></div>
            <span className="text-xs font-medium text-slate-600"><span className="font-bold">A</span> Ausente</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-orange-500 rounded"></div>
            <span className="text-xs font-medium text-slate-600"><span className="font-bold">T</span> Tardanza</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="btn-primary px-8">
          Guardar
        </button>
        <button className="btn-secondary flex items-center gap-2">
          <Download size={18} />
          Exportar
        </button>
      </div>
    </div>
  );
};

export default AttendanceRegistry;
