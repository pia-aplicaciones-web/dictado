import React from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  currentIconUrl: string;
  onSelect: (url: string) => void;
}

const icons = [
  { name: 'Clásico', url: 'https://i.ibb.co/hL4B91g/dictapro-square-01-classic.png' },
  { name: 'Nocturno', url: 'https://i.ibb.co/D8600h8/dictapro-square-02-dark.png' },
  { name: 'Calypso', url: 'https://i.ibb.co/L6VjJkM/dictapro-square-03-calypso.png' },
  { name: 'Monocromo', url: 'https://i.ibb.co/yQjQjQ5/dictapro-square-04-mono.png' },
  { name: 'Negativo', url: 'https://i.ibb.co/y5yF9qM/dictapro-square-05-negative.png' },
  { name: 'Aqua', url: 'https://i.ibb.co/ZGBYd2b/dictapro-square-06-aqua.png' },
  { name: 'Impacto', url: 'https://i.ibb.co/CBr21x7/dictapro-square-07-impact.png' },
  { name: 'Moderno', url: 'https://i.ibb.co/zZfWzYk/dictapro-square-08-modern.png' },
  { name: 'Enmarcado', url: 'https://i.ibb.co/MfZCq2d/dictapro-square-09-framed.png' },
];


const IconShowcaseModal: React.FC<Props> = ({ isOpen, onClose, currentIconUrl, onSelect }) => {
  if (!isOpen) return null;

  const handleSelect = (url: string) => {
    onSelect(url);
    onClose();
  };

  return (
    <div 
      className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[120] flex items-center justify-center transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-[32px] w-[90%] max-w-xs p-6 shadow-2xl m-4 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-black text-slate-800 tracking-tighter uppercase">Elige un Icono</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-800 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        <p className="text-center text-slate-500 text-xs mb-6">El icono se aplicará la próxima vez que añadas la app a tu pantalla de inicio.</p>

        <div className="grid grid-cols-3 gap-3">
          {icons.map((icon) => (
            <button 
              key={icon.name}
              onClick={() => handleSelect(icon.url)}
              className={`p-1.5 rounded-xl transition-all border-2 ${currentIconUrl === icon.url ? 'border-cyan-500 bg-cyan-50 shadow-md' : 'border-transparent hover:bg-slate-50'}`}
            >
              <img src={icon.url} alt={icon.name} className="w-full h-auto rounded-lg shadow-sm" />
              <span className="block text-[9px] font-bold text-slate-600 mt-2 text-center leading-tight">{icon.name}</span>
            </button>
          ))}
        </div>

        <button 
          onClick={onClose} 
          className="w-full bg-slate-100 text-slate-700 font-bold py-4 rounded-2xl mt-6 active:scale-95 transition-transform"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};

export default IconShowcaseModal;