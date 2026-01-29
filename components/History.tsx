import React, { useState } from 'react';
import { DictationEntry, FontSize } from '../types'; // Eliminado CategorizedList
import { shareToWhatsApp } from '../utils/exportUtils';

interface Props {
  entries: DictationEntry[];
  fontSize: FontSize;
  onDelete: (id: string) => void;
  onOpen: (entry: DictationEntry) => void;
  onUpdateTitle: (id: string, newTitle: string) => void;
}

const History: React.FC<Props> = ({ entries, fontSize, onDelete, onOpen, onUpdateTitle }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempTitle, setTempTitle] = useState('');

  const startEditing = (e: React.MouseEvent, entry: DictationEntry) => {
    e.stopPropagation();
    setEditingId(entry.id);
    setTempTitle(entry.title);
  };

  const saveTitle = (e: React.FormEvent | React.FocusEvent, id: string) => {
    e.stopPropagation();
    if (tempTitle.trim()) {
      onUpdateTitle(id, tempTitle.trim());
    }
    setEditingId(null);
  };
  
  const getPreviewText = (entry: DictationEntry): string => {
    // Ya no hay modos de IA que generen JSON. Siempre es texto plano.
    return entry.text;
  };

  const getModeIndicatorColor = (modeId: number) => {
    switch (modeId) {
      case 1: return 'bg-slate-300'; // 'Dictar'
      // Eliminados los casos para los modos de IA (2, 3, 4)
      default: return 'bg-slate-300';
    }
  };


  return (
    <div className="h-full overflow-y-auto px-8 py-6 space-y-4 animate-fadeIn no-scrollbar pb-24">
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">REGISTROS</h2>
        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{entries.length} items</span>
      </div>

      {entries.length === 0 ? (
        <div className="h-[60vh] flex flex-col items-center justify-center text-center px-6">
          <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6 border border-slate-100">
              <svg className="h-12 w-12 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
          </div>
          <h3 className="font-black text-slate-600 tracking-tighter text-lg">Tu historial está vacío</h3>
          <p className="text-slate-400 text-sm mt-2 max-w-xs">Cuando guardes un dictado, aparecerá aquí para que puedas revisarlo más tarde.</p>
        </div>
      ) : (
        entries.map((entry) => (
          <div 
            key={entry.id} 
            className="bg-white border border-slate-100 p-4 rounded-[28px] shadow-sm active:scale-[0.98] transition-all relative overflow-hidden group"
            onClick={() => onOpen(entry)}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-1.5 h-1.5 rounded-full ${getModeIndicatorColor(entry.modeId)}`}></div>
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">
                    {entry.modeName}
                  </span>
                </div>
                
                {editingId === entry.id ? (
                  <form onSubmit={(e) => saveTitle(e, entry.id)} className="flex items-center gap-2 pr-4">
                    <input 
                      autoFocus
                      className="font-black text-slate-800 tracking-tighter text-lg leading-tight w-full bg-slate-50 border-b-2 border-cyan-500 outline-none px-1"
                      value={tempTitle}
                      onChange={(e) => setTempTitle(e.target.value)}
                      onBlur={(e) => saveTitle(e, entry.id)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </form>
                ) : (
                  <div className="flex items-center group/title gap-2">
                    <h3 className="font-black text-slate-800 tracking-tighter text-lg leading-tight truncate pr-4">
                      {entry.title}
                    </h3>
                    <button 
                      onClick={(e) => startEditing(e, entry)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-slate-300 hover:text-cyan-500"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" strokeWidth="2.5"/></svg>
                    </button>
                  </div>
                )}
              </div>
              <span className="text-[9px] text-slate-400 font-bold bg-slate-50 px-2 py-1 rounded-lg shrink-0">
                {entry.date}
              </span>
            </div>
            
            <p className="text-slate-500 line-clamp-2 leading-relaxed text-[13px] font-medium opacity-70 mb-4">
              {getPreviewText(entry)}
            </p>

            <div className="flex items-center justify-between border-t border-slate-50 pt-3">
               <div className="flex gap-4">
                 <button 
                   onClick={(e) => { e.stopPropagation(); shareToWhatsApp(entry); }}
                   className="text-[#25D366] active:scale-90 transition-transform cursor-pointer"
                 >
                   <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12.012 2c-5.508 0-9.987 4.479-9.987 9.987 0 1.763.459 3.418 1.263 4.862l-1.343 4.909 5.035-1.321c1.404.767 3.012 1.204 4.717 1.204 5.508 0 9.988-4.479 9.988-9.987 0-5.508-4.479-9.987-9.987-9.987z"/></svg>
                 </button>
               </div>
               
               <div className="flex items-center gap-1.5 text-[10px] font-black text-[#06b6d4] uppercase tracking-widest">
                 ABRIR
                 <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="4"/></svg>
               </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default History;