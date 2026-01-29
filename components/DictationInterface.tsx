import React, { useRef, useEffect, useCallback, useState } from 'react';
import { FontSize, DictationMode } from '../types';

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onstart: () => void;
  onresult: (event: any) => void;
  onerror: (event: any) => void;
  onend: () => void;
}
declare var SpeechRecognition: { new(): SpeechRecognition; };
declare var webkitSpeechRecognition: { new(): SpeechRecognition; };

interface Props {
  fontSize: FontSize;
  isListening: boolean;
  setIsListening: (isListening: boolean) => void;
  dictationMode: number;
  setDictationMode: (mode: number) => void;
  dictationModes: DictationMode[];
}

const DictationInterface: React.FC<Props> = ({ fontSize, isListening, setIsListening, dictationMode, setDictationMode, dictationModes }) => {
  const textContainerRef = useRef<HTMLDivElement>(null);
  const [isEditorEmpty, setIsEditorEmpty] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const speechRangeRef = useRef<Range | null>(null);
  const interimNodeRef = useRef<Node | null>(null);
  const dictationCommandsRef = useRef<{ [key: string]: () => void }>();
  const userStoppedRef = useRef(false);

  const getFormattedContent = useCallback(() => {
    const rawText = textContainerRef.current?.innerText || '';
    if (!rawText.trim()) return '';
    
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    
    const dateLabel = `${day}/${month}`;
    const timeLabel = `${hours}:${minutes}`;
    
    return `[${dateLabel} - ${timeLabel}]\n${rawText.trim()}`;
  }, []);

  const handleSpeechResult = useCallback((final: string, interim: string) => {
    const selection = window.getSelection();
    if (!selection) return;

    if (speechRangeRef.current) {
      selection.removeAllRanges();
      selection.addRange(speechRangeRef.current);
    }
    
    if (interimNodeRef.current && interimNodeRef.current.parentNode) {
      interimNodeRef.current.parentNode.removeChild(interimNodeRef.current);
      interimNodeRef.current = null;
    }
    
    const command = dictationCommandsRef.current?.[final.toLowerCase().replace(/\.$/, '')];
    if (command) {
      command();
    } else if (final) {
      document.execCommand('insertText', false, final + ' ');
    }
    
    if (interim) {
        const span = document.createElement('span');
        span.style.color = '#a0aec0';
        span.textContent = interim;
        interimNodeRef.current = span;
        const range = selection.getRangeAt(0);
        range.insertNode(span);
        range.setStartAfter(span);
        range.setEndAfter(span);
        selection.removeAllRanges();
        selection.addRange(range);
    }
    
    if (selection.rangeCount > 0) {
        speechRangeRef.current = selection.getRangeAt(0).cloneRange();
    }
    setIsEditorEmpty(textContainerRef.current?.innerText.trim() === '');
  }, []);
  
  useEffect(() => {
    const insertPunctuation = (punc: string) => {
      document.execCommand('insertText', false, punc + ' ');
    };

    const insertDateTime = () => {
        const now = new Date();
        const formattedDateTime = now.toLocaleString('es-CL', {
            year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
        });
        document.execCommand('insertText', false, formattedDateTime + ' ');
    };

    dictationCommandsRef.current = {
      'coma': () => insertPunctuation(','),
      'punto': () => insertPunctuation('.'),
      'insertar fecha': insertDateTime,
      'nueva linea': () => document.execCommand('insertHTML', false, '<br>'),
      'nuevo párrafo': () => document.execCommand('insertHTML', false, '<br><br>'),
    };
    
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognitionClass) return;

    const recognition = new SpeechRecognitionClass();
    recognitionRef.current = recognition;
    recognition.continuous = true;
    recognition.lang = 'es-CL';
    recognition.interimResults = true;

    recognition.onstart = () => {
      setIsListening(true);
      userStoppedRef.current = false;
    };

    recognition.onresult = (event: any) => {
      let final_transcript = '';
      let interim_transcript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) final_transcript += event.results[i][0].transcript;
        else interim_transcript += event.results[i][0].transcript;
      }
      handleSpeechResult(final_transcript.trim(), interim_transcript.trim());
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech' || event.error === 'aborted') return;
      console.error(`Error en SpeechRecognition: ${event.error}`);
    };
    
    recognition.onend = () => {
      if (userStoppedRef.current) {
        setIsListening(false);
      } else if (recognitionRef.current) {
        try { recognitionRef.current.start(); } catch (e) { setIsListening(false); }
      }
    };

    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [handleSpeechResult, setIsListening]);

  const toggleListening = async (event: React.MouseEvent) => {
    event.preventDefault();
    if (!recognitionRef.current) return;
    
    if (isListening) {
      userStoppedRef.current = true;
      recognitionRef.current.stop();
      return;
    }

    try {
      const permission = await navigator.permissions.query({ name: 'microphone' as PermissionName });
      if (permission.state === 'denied') {
        alert('Permiso de micrófono denegado.');
        return;
      }
      
      const selection = window.getSelection();
      if (textContainerRef.current && selection) {
        textContainerRef.current.focus();
        const range = document.createRange();
        range.selectNodeContents(textContainerRef.current!);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
        
        speechRangeRef.current = selection.getRangeAt(0).cloneRange();
        userStoppedRef.current = false;
        recognitionRef.current.start();
      }
    } catch (error) {
        console.error("Error al solicitar permiso de micrófono:", error);
    }
  };

  const handleCopy = () => {
    const formattedText = getFormattedContent();
    if (!formattedText) return;
    
    navigator.clipboard.writeText(formattedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const formattedText = getFormattedContent();
    if (!formattedText) return;

    if (navigator.share) {
      try {
        await navigator.share({
          text: formattedText,
          title: 'Dictado' // Título genérico para evitar duplicar la fecha que ya está en el texto
        });
      } catch (err) {
        console.error('Error al compartir:', err);
      }
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(formattedText)}`, '_blank');
    }
  };

  const handleInput = (e: React.FormEvent<HTMLDivElement>) => {
    setIsEditorEmpty(e.currentTarget.innerText.trim() === '');
  };

  return (
    <div className="flex flex-col h-full bg-white relative">
      <div className="shrink-0 animate-fadeIn">
        <div className="w-full bg-slate-50 border-y border-slate-200 py-3">
            <div className="px-6">
                <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-2 text-center">MODO DE DICTADO</p>
                <div className="bg-white p-1 rounded-full flex gap-1 border border-slate-200 shadow-inner shadow-slate-100">
                    {dictationModes.map(mode => (
                        <button
                            key={mode.id}
                            onClick={() => setDictationMode(mode.id)}
                            className={`py-2.5 px-4 rounded-full text-xs font-black tracking-wider transition-all flex-auto ${
                                dictationMode === mode.id ? 'bg-slate-800 text-white shadow' : 'text-slate-500 hover:bg-slate-100'
                            }`}
                        >
                            {mode.name}
                        </button>
                    ))}
                </div>
            </div>
        </div>
      </div>

      <div 
        ref={textContainerRef}
        contentEditable={!isProcessing}
        className="flex-1 px-8 py-6 text-slate-800 leading-relaxed overflow-y-auto no-scrollbar focus:outline-none whitespace-pre-wrap"
        style={{ fontSize }}
        onInput={handleInput}
      >
        {isEditorEmpty && <div className="text-slate-400 pointer-events-none select-none">Toca el micrófono para empezar a dictar...</div>}
      </div>

      <div className="flex items-center justify-between px-6 pt-3 pb-[100px] safe-area-bottom bg-white z-10 border-t border-slate-50">
        <button 
            onClick={() => {
                if (textContainerRef.current) {
                    textContainerRef.current.innerHTML = '';
                    setIsEditorEmpty(true);
                }
            }}
            className="w-14 h-14 rounded-full flex items-center justify-center bg-white border border-slate-200 text-slate-400 active:bg-slate-50 transition-colors disabled:opacity-30"
            disabled={isEditorEmpty || isProcessing || isListening}
            title="Limpiar"
        >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
        
        <div className="flex items-center gap-4">
            <button 
                onClick={handleShare}
                className="w-14 h-14 rounded-full flex items-center justify-center bg-slate-900 text-white shadow-lg active:scale-95 transition-transform disabled:opacity-30"
                disabled={isEditorEmpty || isProcessing || isListening}
                title="Compartir"
            >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
            </button>

            <button
                onClick={toggleListening}
                className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 text-white shadow-xl
                ${isListening ? 'bg-red-500' : 'bg-cyan-500 hover:bg-cyan-600'}`}
                title={isListening ? "Detener" : "Dictar"}
            >
                {isListening && <div className="mic-active-ring"></div>}
                <svg className="w-9 h-9" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.49 6-3.31 6-6.72h-1.7z" />
                </svg>
            </button>

            <button 
                onClick={handleCopy}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all disabled:opacity-30 ${copied ? 'bg-cyan-600 text-white' : 'bg-[#bef264] text-slate-900 active:bg-lime-400'}`}
                disabled={isEditorEmpty || isProcessing || isListening}
                title="Copiar Texto"
            >
              {copied ? (
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
              )}
            </button>
        </div>
      </div>
    </div>
  );
};

export default DictationInterface;