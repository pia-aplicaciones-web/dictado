import React, { useState } from 'react';
import { FontSize, DictationMode } from '../types';
import CommandsModal from './CommandsModal';
import InstallInstructionsModal from './InstallInstructionsModal';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  installPromptEvent: any;
  onInstallClick: () => void;
  dictationMode: number;
  setDictationMode: (mode: number) => void;
  dictationModes: DictationMode[];
}

const Menu: React.FC<Props> = ({ isOpen, onClose, fontSize, setFontSize, installPromptEvent, onInstallClick, dictationMode, setDictationMode, dictationModes }) => {
  const [showCommandsModal, setShowCommandsModal] = useState(false);
  const [showInstallInstructions, setShowInstallInstructions] = useState(false);

  return (
    <>
      <div 
        className={`fixed inset-0 bg-slate-900/20 backdrop-blur-md z-[100] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose} 
      />
      <div className={`fixed top-0 left-0 h-full w-[300px] bg-white z-[110] border-r border-slate-100 shadow-2xl transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col`}>
        <div className="p-10 pt-20 flex flex-col items-start border-b border-slate-50">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-[#06b6d4] text-white px-3 py-1.5 rounded-[5px] text-[14px] font-black tracking-tighter shrink-0 shadow-md leading-none"></div> {/* Removed IA */}
            <div className="flex items-center gap-1.5">
              <span className="font-black text-slate-800 text-xl tracking-tighter uppercase leading-none">DICTA</span>
              <div className="w-1.5 h-1.5 bg-[#06b6d4] rounded-full"></div>
              <div className="bg-slate-900 text-white px-2.5 py-0.5 rounded-full"><span className="text-[8.5px] font-black lowercase tracking-tight">pro</span></div>
            </div>
          </div>
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] ml-1">STUDIO EDITION</span>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-12 no-scrollbar">
          <section>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">MODO DE DICTADO</h3>
            <div className="grid grid-cols-1 gap-2"> {/* grid-cols-1 ya que solo hay 1 modo */}
              {dictationModes.map((mode) => (
                <button 
                  key={mode.id} 
                  onClick={() => {
                    setDictationMode(mode.id);
                    onClose();
                  }} 
                  className={`py-4 rounded-xl text-[11px] font-black border transition-all cursor-pointer ${dictationMode === mode.id ? 'bg-cyan-500 border-cyan-500 text-white shadow-sm' : 'bg-slate-50 border-slate-50 text-slate-500 active:bg-slate-100'}`}
                >
                  {mode.name}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">TAMAÑO DE FUENTE</h3>
            <div className="grid grid-cols-2 gap-2">
              {(['16px', '20px'] as FontSize[]).map((size) => (
                <button 
                  key={size} 
                  onClick={() => setFontSize(size)} 
                  className={`py-4 rounded-xl text-[11px] font-black border transition-all cursor-pointer ${fontSize === size ? 'bg-[#bef264] border-[#bef264] text-slate-900 shadow-sm' : 'bg-slate-50 border-slate-50 text-slate-400 active:bg-slate-100'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">COMANDOS DE VOZ</h3>
            <button 
              onClick={() => setShowCommandsModal(true)} 
              className="w-full flex justify-between items-center bg-slate-50 border border-slate-100 text-slate-700 font-bold text-sm py-4 px-5 rounded-2xl shadow-sm active:scale-95 transition-transform"
            >
              <span>Ver Comandos</span>
              <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </button>
          </section>

          <section>
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">ACCESO DIRECTO</h3>
                {installPromptEvent ? (
                    <div className="bg-cyan-50 border-2 border-cyan-100 rounded-3xl p-6 text-center">
                      <div className="flex justify-center mb-4">
                          <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                              <span className="text-white text-3xl font-black tracking-tighter">APP</span> {/* Changed from IA to APP */}
                          </div>
                      </div>
                      <h4 className="font-bold text-slate-800 text-base leading-tight">La mejor experiencia</h4>
                      <p className="text-xs text-cyan-800/70 mt-1 mb-5">Instala la app para un acceso más rápido y sin conexión.</p>
                      <button 
                          onClick={onInstallClick} 
                          className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl shadow-lg active:scale-95 transition-transform text-center"
                      >
                          Activar Acceso Directo
                      </button>
                    </div>
                ) : (
                    <div className="p-4 bg-slate-50 rounded-2xl text-center">
                        <p className="font-bold text-slate-700 text-sm leading-tight">La app ya está instalada</p>
                        <p className="text-xs text-slate-400 mt-1 mb-4">O el aviso fue ignorado.</p>
                        <button 
                          onClick={() => setShowInstallInstructions(true)}
                          className="w-full bg-white text-cyan-600 border border-slate-200 font-bold py-3 rounded-xl shadow-sm active:scale-95 transition-transform text-center text-xs"
                        >
                          ¿Ayuda para Instalar?
                        </button>
                    </div>
                )}
          </section>

        </div>

        <div className="p-10 border-t border-slate-50">
          <p className="text-[9px] font-black text-slate-200 uppercase tracking-[0.6em] text-center">v2.0 • STUDIO PRO</p>
        </div>
      </div>
      <CommandsModal isOpen={showCommandsModal} onClose={() => setShowCommandsModal(false)} />
      <InstallInstructionsModal isOpen={showInstallInstructions} onClose={() => setShowInstallInstructions(false)} />
    </>
  );
};

export default Menu;