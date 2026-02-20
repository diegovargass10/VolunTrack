import React from 'react';

const CreateActivity: React.FC = () => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-indigo-900 mb-2">Crear actividad</h1>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span className="text-indigo-600">Gestionar</span>
          <span>/</span>
          <span className="text-indigo-600">Actividades</span>
          <span>/</span>
          <span>Crear actividad</span>
        </div>
      </div>

      <div className="card p-8">
        <form className="space-y-6">
          <div>
            <label className="label">Nombre de actividad</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Ingresar el nombre de la actividad" 
            />
          </div>

          <div>
            <label className="label">Descripción de la actividad</label>
            <textarea 
              className="input-field min-h-[120px]" 
              placeholder="Ingresar una pequeña descripción de la actividad"
            ></textarea>
          </div>

          <div>
            <label className="label">Responsable de actividad</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Ingresar la organización o persona responsable" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">Sede</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Ingresar la sede" 
              />
            </div>
            <div>
              <label className="label">Cantidad de voluntarios</label>
              <input 
                type="number" 
                className="input-field" 
                defaultValue={3}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">Fecha de inicio</label>
              <div className="relative">
                <input 
                  type="date" 
                  className="input-field" 
                  defaultValue="2020-05-06"
                />
              </div>
            </div>
            <div>
              <label className="label">Fecha de fin</label>
              <div className="relative">
                <input 
                  type="date" 
                  className="input-field" 
                  defaultValue="2020-05-06"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6">
            <button type="button" className="btn-secondary">
              Cancelar
            </button>
            <button type="submit" className="btn-primary px-10">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateActivity;
