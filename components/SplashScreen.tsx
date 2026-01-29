import React from 'react';

interface Props {
  onInstall: () => void;
  onContinue: () => void;
}

const SplashScreen: React.FC<Props> = ({ onInstall, onContinue }) => {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-between p-8 text-center bg-white animate-fadeIn safe-area-top safe-area-bottom">
      <div className="w-full">
        {/* Espaciador superior */}
      </div>

      <div className="flex flex-col items-center">
        <div className="w-32 h-32 rounded-[40px] bg-cyan-500 shadow-2xl shadow-cyan-500/30 flex items-center justify-center overflow-hidden mb-8 border-4 border-white ring-4 ring-cyan-200">
            <span className="text-white text-7xl font-black tracking-tighter">APP</span> {/* Changed from IA to APP */}
        </div>
        
        <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
            Bienvenido a DictaPro
        </h1>
        <p className="max-w-xs mx-auto text-slate-500 mt-4 leading-relaxed">
            Activa el acceso directo para una experiencia más rápida y fluida, ¡como una app nativa!
        </p>
      </div>

      <div className="w-full max-w-sm">
        <button
          onClick={onInstall}
          className="w-full bg-slate-900 text-white font-bold text-lg py-6 rounded-3xl shadow-lg active:scale-95 transition-transform"
        >
          Activar Acceso Directo
        </button>

        <button 
          onClick={onContinue}
          className="mt-4 text-slate-400 font-bold text-sm py-2"
        >
          Continuar a la versión web
        </button>
      </div>
    </div>
  );
};

export default SplashScreen;