import React, { useState, useMemo, useEffect } from 'react';
import { DictationEntry, FontSize } from '../types'; // Eliminado CategorizedList, Category
import { exportToPNG, exportToTXT, shareToWhatsApp } from '../utils/exportUtils';

interface Props {
  entry: DictationEntry;
  fontSize: FontSize;
  onBack: () => void;
  onDelete: (id: string) => void;
  onUpdateText: (id: string, newText: string) => void;
}

const EntryDetail: React.FC<Props> = ({ entry, fontSize, onBack, onDelete, onUpdateText }) => {
  const [copied, setCopied] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(entry.text);

  useEffect(() => {
    setEditedText(entry.text);
  }, [entry.text]);

  // Memoiza el texto formateado para el rendimiento y para usarlo en copiar/compartir
  const formattedTextForExport = useMemo(() => {
    // Con la eliminación de la IA, todo el texto es plano.
    return entry.text;
  }, [entry]);


  const handleCopy = () => {
    navigator.clipboard.writeText(formattedTextForExport);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveEdit = () => {
    onUpdateText(entry.id, editedText);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedText(entry.text);
    setIsEditing(false);
  };

  const renderContent = () => {
    // Ya no hay modos de IA, por lo que siempre es texto plano.
    return <>{entry.text}</>;
  };

  return (
    <div className="h-full flex flex-col bg-white animate-fadeIn">
      <header className="px-8 py-6 flex items-center border-b border-slate-50 bg-white/80 backdrop-blur-xl sticky top-0 z-50">
        <button 
          onClick={onBack}
          className="w-12 h-12 flex items-center justify-center bg-slate-50 rounded-2xl text-slate-900 active:scale-90 transition-all mr-5 shadow-sm"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <div className="flex-1 overflow-hidden">
          <h2 className="font-black text-slate-900 text-xl tracking-tighter leading-tight truncate">{entry.title}</h2>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{entry.date}</p>
        </div>
        
        {isEditing ? (
          <div className="flex items-center gap-2">
            <button onClick={handleSaveEdit} className="w-12 h-12 flex items-center justify-center text-green-500 active:scale-90"><svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
            <button onClick={handleCancelEdit} className="w-12 h-12 flex items-center justify-center text-red-500 active:scale-90"><svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
          </div>
        ) : (
          <div className="flex items-center">
            <button onClick={() => setIsEditing(true)} className="w-12 h-12 flex items-center justify-center text-slate-400 active:scale-90"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></button>
            <button 
              onClick={() => {
                if (confirm('¿Deseas eliminar este registro de forma permanente?')) {
                  onDelete(entry.id);
                  onBack();
                }
              }}
              className="w-12 h-12 flex items-center justify-center text-red-400 active:scale-90"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        )}
      </header>

      <div 
        id="detail-canvas"
        className="flex-1 p-10 overflow-y-auto no-scrollbar bg-slate-50/20"
      >
        {isEditing ? (
          <textarea
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            className="w-full h-full p-4 rounded-lg bg-white border-2 border-cyan-500 focus:outline-none resize-none font-mono"
            style={{ fontSize }}
          />
        ) : (
          <div className="text-slate-800 whitespace-pre-wrap leading-relaxed font-medium selection:bg-cyan-100 text-balanced" style={{ fontSize }}>
            {renderContent()}
          </div>
        )}
      </div>

      {!isEditing && (
        <footer className="px-8 pt-8 pb-10 bg-white border-t border-slate-50 shadow-[0_-10px_30px_rgba(0,0,0,0.02)] safe-area-bottom">
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={handleCopy}
              className={`h-24 rounded-[28px] flex flex-col items-center justify-center shadow-sm transition-all active:scale-95 border ${copied ? 'bg-cyan-600 border-cyan-600 text-white' : 'bg-slate-50 border-slate-100 text-slate-900'}`}
            >
              {copied ? (
                <>
                  <svg className="w-7 h-7 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span className="text-[9px] font-black uppercase tracking-widest">¡Copiado!</span>
                </>
              ) : (
                <>
                  <svg className="w-7 h-7 mb-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  <span className="text-[9px] font-black uppercase tracking-widest">Copiar Texto</span>
                </>
              )}
            </button>

            <button 
              onClick={() => shareToWhatsApp(entry)}
              className="h-24 bg-[#25D366] rounded-[28px] flex flex-col items-center justify-center shadow-lg active:scale-95 transition-all text-white border border-[#25D366]/20"
            >
              <svg className="w-7 h-7 mb-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12.012 2c-5.508 0-9.987 4.479-9.987 9.987 0 1.763.459 3.418 1.263 4.862l-1.343 4.909 5.035-1.321c1.404.767 3.012 1.204 4.717 1.204 5.508 0 9.988-4.479 9.988-9.987 0-5.508-4.479-9.987-9.987-9.987z"/></svg>
              <span className="text-[9px] font-black uppercase tracking-widest">WhatsApp</span>
            </button>

            <button 
              onClick={() => exportToPNG('detail-canvas')}
              className="h-24 bg-slate-900 rounded-[28px] flex flex-col items-center justify-center shadow-xl active:scale-95 transition-all text-white border border-slate-900"
            >
              <svg className="w-7 h-7 mb-2 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="text-[9px] font-black uppercase tracking-widest">Exportar PNG</span>
            </button>

            <button 
              onClick={() => exportToTXT(entry)}
              className="h-24 bg-white border-2 border-slate-100 rounded-[28px] flex flex-col items-center justify-center shadow-sm active:scale-95 transition-all text-slate-900"
            >
              <svg className="w-7 h-7 mb-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="text-[9px] font-black uppercase tracking-widest">Descargar TXT</span>
            </button>
          </div>
        </footer>
      )}
    </div>
  );
};

export default EntryDetail;