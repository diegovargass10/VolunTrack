import React from 'react';
import { UserPlus, Users, Search, Filter } from 'lucide-react';

interface VolunteersViewProps {
  onRegisterVolunteer: () => void;
}

const VolunteersView: React.FC<VolunteersViewProps> = ({ onRegisterVolunteer }) => {
  const volunteers = [
    { id: 1, name: 'Juan Pérez', email: 'juan.perez@example.com', phone: '+51 987 654 321', area: 'Logística', status: 'Activo' },
    { id: 2, name: 'María García', email: 'maria.garcia@example.com', phone: '+51 912 345 678', area: 'Soporte', status: 'Activo' },
    { id: 3, name: 'Carlos López', email: 'carlos.lopez@example.com', phone: '+51 955 443 221', area: 'Coordinación', status: 'Inactivo' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">Voluntarios</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="text-indigo-600">Gestionar</span>
            <span>/</span>
            <span>Voluntario</span>
          </div>
        </div>
        <button onClick={onRegisterVolunteer} className="btn-primary flex items-center gap-2">
          <UserPlus size={18} />
          Registrar Voluntario
        </button>
      </div>

      <div className="card p-4 mb-6 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input type="text" className="input-field pl-10" placeholder="Buscar voluntario por nombre, DNI o correo..." />
        </div>
        <button className="btn-secondary flex items-center gap-2 w-full md:w-auto">
          <Filter size={18} />
          Filtros
        </button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-indigo-50/50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-bold text-slate-600 uppercase">Voluntario</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-600 uppercase">Contacto</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-600 uppercase">Área</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-600 uppercase">Estado</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-600 uppercase text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {volunteers.map((v) => (
              <tr key={v.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                      {v.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{v.name}</div>
                      <div className="text-xs text-slate-500">ID: VOL-{v.id.toString().padStart(4, '0')}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-slate-600">{v.email}</div>
                  <div className="text-xs text-slate-400">{v.phone}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                    {v.area}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
                    v.status === 'Activo' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {v.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-indigo-600 font-bold text-sm hover:underline">Editar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default VolunteersView;
