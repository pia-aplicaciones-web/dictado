import React, { useState, useEffect } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const InstallInstructionsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [os, setOs] = useState<'ios' | 'android' | 'other'>('other');

  useEffect(() => {
    if (isOpen) {
      const userAgent = window.navigator.userAgent;
      if (/iPad|iPhone|iPod/.test(userAgent)) {
        setOs('ios');
      } else if (/Android/.test(userAgent)) {
        setOs('android');
      } else {
        setOs('other');
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const renderInstructions = () => {
    if (os === 'ios') {
      return (
        <>
          <p className="text-slate-500 text-sm mb-6 text-center">Sigue estos pasos en tu navegador Safari:</p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="bg-slate-100 rounded-lg p-2 text-cyan-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
              </div>
              <p className="text-slate-700 text-sm">Toca el botón de **Compartir**.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-slate-100 rounded-lg p-2 text-cyan-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <p className="text-slate-700 text-sm">Busca y selecciona **"Agregar a la pantalla de inicio"**.</p>
            </div>
          </div>
        </>
      );
    }
    if (os === 'android') {
      return (
        <>
          <p className="text-slate-500 text-sm mb-6 text-center">Sigue estos pasos en tu navegador Chrome:</p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="bg-slate-100 rounded-lg p-2 text-cyan-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
              </div>
              <p className="text-slate-700 text-sm">Toca el menú de los **tres puntos**.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-slate-100 rounded-lg p-2 text-cyan-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              </div>
              <p className="text-slate-700 text-sm">Selecciona **"Instalar aplicación"** o **"Agregar a la pantalla principal"**.</p>
            </div>
          </div>
        </>
      );
    }
    return <p className="text-slate-500 text-sm text-center">Abre esta página en el navegador de tu móvil (Safari en iOS o Chrome en Android) y busca la opción "Añadir a pantalla de inicio" en el menú para crear un acceso directo.</p>;
  };

  return (
    <div 
      className={`fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[120] flex items-center justify-center transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} 
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-[32px] w-[90%] max-w-sm p-8 shadow-2xl m-4 animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-black text-slate-800 tracking-tighter uppercase">Crear Acceso Directo</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-800 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        
        {renderInstructions()}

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

export default InstallInstructionsModal;