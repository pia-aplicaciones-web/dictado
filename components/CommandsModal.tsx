import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const commands = [
  { command: 'coma', description: 'Inserta una coma (,)' },
  { command: 'punto', description: 'Inserta un punto (.)' },
  { command: 'insertar fecha', description: 'Escribe la fecha y hora actual.' },
  { command: 'nueva linea', description: 'Crea un salto de línea.' },
  { command: 'nuevo párrafo', description: 'Crea un espacio para un nuevo párrafo.' },
  // Eliminado: { command: 'lista de compras', description: 'Activa el modo inteligente "Mi Lista".' },
];

const CommandsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[120] flex items-center justify-center transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-[32px] w-[90%] max-w-sm p-8 shadow-2xl m-4 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-black text-slate-800 tracking-tighter uppercase">Comandos de Voz</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-800 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <dl className="space-y-4">
          {commands.map(({ command, description }) => (
            <div key={command}>
              <dt className="font-mono font-bold text-cyan-600 bg-cyan-50 px-2 py-1 rounded-md inline-block text-sm">
                "{command}"
              </dt>
              <dd className="text-slate-500 text-sm mt-1 ml-1">{description}</dd>
            </div>
          ))}
        </dl>

        <button 
          onClick={onClose} 
          className="w-full bg-slate-100 text-slate-700 font-bold py-4 rounded-2xl mt-8 active:scale-95 transition-transform"
        >
          Entendido
        </button>
      </div>
    </div>
  );
};

export default CommandsModal;