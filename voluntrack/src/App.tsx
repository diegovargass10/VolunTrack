/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar, { ViewType } from './components/Sidebar';
import AttendanceRegistry from './views/AttendanceRegistry';
import DefineTasks from './views/DefineTasks';
import CreateActivity from './views/CreateActivity';
import RegisterVolunteer from './views/RegisterVolunteer';
import ActivitiesView from './views/ActivitiesView';
import VolunteersView from './views/VolunteersView';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('attendance');

  const renderView = () => {
    switch (currentView) {
      case 'attendance':
        return <AttendanceRegistry />;
      case 'activities':
        return (
          <ActivitiesView 
            onCreateActivity={() => setCurrentView('create-activity')} 
          />
        );
      case 'volunteers':
        return (
          <VolunteersView 
            onRegisterVolunteer={() => setCurrentView('register-volunteer')}
          />
        );
      case 'define-tasks':
        return <DefineTasks />;
      case 'create-activity':
        return <CreateActivity />;
      case 'register-volunteer':
        return <RegisterVolunteer />;
      case 'dashboard':
        return <DefineTasks />;
      case 'reports':
        return (
          <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-indigo-900 mb-6">Reportes</h1>
            <div className="card p-12 text-center flex flex-col items-center justify-center bg-white">
              <div className="text-6xl mb-6">📊</div>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Estamos preparando tus reportes</h2>
              <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                Muy pronto podrás analizar el rendimiento de tus voluntarios y descargar informes detallados al finalizar la actividad.
              </p>
              <div className="mt-8 flex gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce [animation-delay:0.4s]"></div>
              </div>
            </div>
          </div>
        );
      default:
        return <AttendanceRegistry />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
