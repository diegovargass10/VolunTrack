import React from 'react';
import { Plus, Calendar as CalendarIcon, Filter } from 'lucide-react';

interface ActivitiesViewProps {
  onCreateActivity: () => void;
}

const ActivitiesView: React.FC<ActivitiesViewProps> = ({ onCreateActivity }) => {
  const activities = [
    { id: 1, name: 'Ponencia Estructuras de Datos', date: '20/05/2026', volunteers: 12, status: 'Activa' },
    { id: 2, name: 'Taller de React Avanzado', date: '22/05/2026', volunteers: 8, status: 'Pendiente' },
    { id: 3, name: 'Hackathon VolunTrack', date: '01/06/2026', volunteers: 25, status: 'Planificada' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">Actividades</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="text-indigo-600">Gestionar</span>
            <span>/</span>
            <span>Actividades</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={onCreateActivity} className="btn-primary flex items-center gap-2">
            <Plus size={18} />
            Nueva Actividad
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {activities.map((activity) => (
          <div key={activity.id} className="card p-6 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <CalendarIcon size={24} />
              </div>
              <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                activity.status === 'Activa' ? 'bg-emerald-100 text-emerald-700' : 
                activity.status === 'Pendiente' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
              }`}>
                {activity.status}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{activity.name}</h3>
            <div className="space-y-2 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <CalendarIcon size={14} />
                <span>{activity.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Plus size={14} />
                <span>{activity.volunteers} voluntarios requeridos</span>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button className="text-indigo-600 font-bold text-sm hover:underline">Ver detalles</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivitiesView;
