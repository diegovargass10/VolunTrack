import React from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';

const DefineTasks: React.FC = () => {
  const volunteers = [
    { id: 1, name: 'SHIJIN', subId: 'SHIJIN(E/AAA/227)', role: 'Apoyo', activity: 'Registro de ingreso', schedule: '17:00 - 19:00', status: 'Asignado', color: 'blue' },
    { id: 2, name: 'SHIJIN E.RAJITH', subId: 'SHIJIN(E.RAJITH/F0006)', role: 'Logística', activity: 'Entrega de materi...', schedule: '18:00 - 20:00', status: 'Pendiente', color: 'pink' },
    { id: 3, name: 'SHIJIN E.XAMAN', subId: 'SHIJIN(E.XAMAN/AA/141)', role: 'Asistente', activity: 'Guía de participa...', schedule: '17:00 - 20:00', status: 'Asignado', color: 'orange' },
    { id: 4, name: 'SHIJIN E.RAJITH', subId: 'SHIJIN(E.RAJITH/F0070)', role: 'Logística', activity: 'Control de asiste...', schedule: '17:00 - 19:00', status: 'Asignado', color: 'emerald' },
    { id: 5, name: 'SHIJIN E.RAJITH', subId: 'SHIJIN(E.RAJITH/F0080)', role: 'Coordinador', activity: 'Sin tarea asignada', schedule: '17:00 - 20:00', status: 'Sin tarea', color: 'yellow' },
    { id: 6, name: 'SHIJIN G.DILLIRAP', subId: 'SHIJIN(E.G.DILLIRAP)', role: 'Apoyo', activity: 'Registro de ingreso', schedule: '19:00 - 20:00', status: 'Asignado', color: 'cyan' },
  ];

  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Asignado': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Pendiente': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Sin tarea': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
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
        <h1 className="text-3xl font-bold text-indigo-900 mb-2">Dashboard</h1>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span>Analizar</span>
          <span>/</span>
          <span>Dashboard</span>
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
            <label className="label">Evento</label>
            <select className="select-field">
              <option>Ponencia Estruct...</option>
            </select>
          </div>
          <div>
            <label className="label">Horario</label>
            <select className="select-field">
              <option>17:00 - 20:00</option>
            </select>
          </div>
          <button className="btn-secondary w-full md:w-auto self-end h-[42px]">
            Aceptar
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-indigo-50/50 border-b border-slate-200">
                <th className="px-4 py-4 text-xs font-bold text-slate-600 uppercase">#</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-600 uppercase">Voluntario</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-600 uppercase">Rol</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-600 uppercase">Actividad asignada</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-600 uppercase">Horario asignado</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-600 uppercase">Estado</th>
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
                        {v.name.split(' ').length > 1 ? v.name.split(' ')[1].charAt(0) : ''}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">{v.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono bg-slate-100 px-1 rounded inline-block mt-0.5">{v.subId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <select className="select-field py-1 text-sm min-w-[120px]">
                      <option>{v.role}</option>
                    </select>
                  </td>
                  <td className="px-4 py-4">
                    <select className="select-field py-1 text-sm min-w-[160px]">
                      <option>{v.activity}</option>
                    </select>
                  </td>
                  <td className="px-4 py-4">
                    <select className="select-field py-1 text-sm min-w-[140px]">
                      <option>{v.schedule}</option>
                    </select>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-3 py-1 rounded-md text-xs font-medium border ${getStatusClass(v.status)}`}>
                      {v.status}
                    </span>
                  </td>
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
    </div>
  );
};

export default DefineTasks;
