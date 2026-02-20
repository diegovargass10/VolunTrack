import React from 'react';
import { 
  ClipboardCheck, 
  LayoutDashboard, 
  FileText, 
  Calendar, 
  Users, 
  LogOut, 
  Menu 
} from 'lucide-react';

export type ViewType = 'attendance' | 'dashboard' | 'reports' | 'activities' | 'volunteers' | 'define-tasks' | 'create-activity' | 'register-volunteer';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  const menuGroups = [
    {
      title: 'TRACK',
      items: [
        { id: 'attendance', label: 'Registro de Asistencia', icon: ClipboardCheck },
      ]
    },
    {
      title: 'ANALIZAR',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'reports', label: 'Reporte', icon: FileText },
      ]
    },
    {
      title: 'GESTIONAR',
      items: [
        { id: 'activities', label: 'Actividades', icon: Calendar },
        { id: 'volunteers', label: 'Voluntario', icon: Users },
      ]
    }
  ];

  return (
    <div className="w-64 bg-white h-screen border-r border-slate-200 flex flex-col sticky top-0">
      <div className="p-4 flex items-center gap-3 border-b border-slate-100 bg-indigo-600 text-white">
        <div className="p-1.5 bg-white/20 rounded-lg">
          <Menu size={20} />
        </div>
        <h1 className="text-xl font-bold tracking-tight">VolunTrack</h1>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        {menuGroups.map((group) => (
          <div key={group.title} className="mb-6">
            <h2 className="px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              {group.title}
            </h2>
            <nav>
              {group.items.map((item) => {
                const isActive = currentView === item.id || 
                  (item.id === 'activities' && currentView === 'create-activity') ||
                  (item.id === 'volunteers' && currentView === 'register-volunteer');
                
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id as ViewType)}
                    className={`w-full flex items-center gap-3 px-6 py-3 text-sm font-medium transition-all ${
                      isActive 
                        ? 'text-indigo-600 bg-indigo-50 border-r-4 border-indigo-600' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <item.icon size={18} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      <div className="p-4 border-t border-slate-100">
        <h2 className="px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          SALIR
        </h2>
        <button className="w-full flex items-center gap-3 px-2 py-3 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all">
          <LogOut size={18} />
          Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
