import React from 'react';

const RegisterVolunteer: React.FC = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-indigo-900 mb-2">Registrar voluntario</h1>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <span className="text-indigo-600">Gestionar</span>
          <span>/</span>
          <span className="text-indigo-600">Voluntario</span>
          <span>/</span>
          <span>Registrar voluntario</span>
        </div>
      </div>

      <div className="card p-8">
        <form className="space-y-6">
          <div>
            <label className="label">Nombre y apellidos del voluntario</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Ingresar el nombre y apellidos del voluntario" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">DNI / Documento Nacional de Identidad</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Ingresar el número de DNI" 
              />
            </div>
            <div>
              <label className="label">Correo electrónico</label>
              <input 
                type="email" 
                className="input-field" 
                placeholder="voluntario@ejemplo.com" 
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">Número de teléfono</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="+51 900 000 000" 
              />
            </div>
            <div>
              <label className="label">Fecha de registro</label>
              <input 
                type="text" 
                className="input-field" 
                placeholder="18/02/2026" 
                defaultValue="18/02/2026"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="label">Departamento / Área</label>
              <select className="select-field">
                <option>Seleccionar departamento</option>
              </select>
            </div>
            <div>
              <label className="label">Tipo de actividad</label>
              <select className="select-field">
                <option>Seleccionar actividad</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between pt-6">
            <button type="submit" className="btn-primary px-10">
              Guardar
            </button>
            <button type="button" className="btn-secondary">
              Cancelar
            </button>
          </div>
        </form>
      </div>

      <div className="mt-12 text-center text-slate-400 text-sm">
        © 2024 VolunTrack. Todos los derechos reservados.
      </div>
    </div>
  );
};

export default RegisterVolunteer;
