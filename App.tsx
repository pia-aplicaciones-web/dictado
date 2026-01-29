import React, { useState, useEffect } from 'react';
import { FontSize, DictationMode } from './types';
import DictationInterface from './components/DictationInterface';
import Menu from './components/Menu';
import SplashScreen from './components/SplashScreen';

const DEFAULT_ICON_URL = 'https://i.ibb.co/hL4B91g/dictapro-square-01-classic.png';

const App: React.FC = () => {
  const [fontSize, setFontSize] = useState<FontSize>('20px');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [installPromptEvent, setInstallPromptEvent] = useState<any>(null);
  const [showSplashScreen, setShowSplashScreen] = useState(false);
  const [selectedIconUrl, setSelectedIconUrl] = useState<string>(DEFAULT_ICON_URL);
  
  const [dictationMode, setDictationMode] = useState<number>(1);

  const DICTATION_MODES: DictationMode[] = [
    { id: 1, name: 'Dictar', description: 'Transcripción directa del texto.' },
  ];

  useEffect(() => {
    const savedIcon = localStorage.getItem('dictapro_selected_icon_v2');
    if (savedIcon) setSelectedIconUrl(savedIcon);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPromptEvent(e);
      const splashScreenShown = localStorage.getItem('dictapro_splash_shown_v1');
      if (!splashScreenShown) {
        setShowSplashScreen(true);
      }
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  useEffect(() => {
    const updateManifestIcon = async () => {
      try {
        const response = await fetch('/manifest.json');
        const manifestData = await response.json();
        manifestData.icons[0].src = selectedIconUrl;
        const manifestBlob = new Blob([JSON.stringify(manifestData)], { type: 'application/json' });
        const manifestUrl = URL.createObjectURL(manifestBlob);
        const link = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
        if (link) link.href = manifestUrl;
      } catch (error) {
        console.error("Error al actualizar el manifest:", error);
      }
    };
    updateManifestIcon();
    localStorage.setItem('dictapro_selected_icon_v2', selectedIconUrl);
  }, [selectedIconUrl]);

  const handleInstallClick = () => {
    if (installPromptEvent) {
      installPromptEvent.prompt();
      installPromptEvent.userChoice.then(() => {
        setInstallPromptEvent(null);
        setShowSplashScreen(false);
        localStorage.setItem('dictapro_splash_shown_v1', 'true');
      });
    }
  };
  
  const handleContinueToApp = () => {
    setShowSplashScreen(false);
    localStorage.setItem('dictapro_splash_shown_v1', 'true');
  };

  if (showSplashScreen && installPromptEvent) {
    return <SplashScreen onInstall={handleInstallClick} onContinue={handleContinueToApp} />;
  }

  return (
    <div className="flex flex-col h-full overflow-hidden safe-area-top bg-white">
      <header className="px-6 pt-8 pb-4 flex justify-between items-center z-40">
        <button 
          onClick={() => setIsMenuOpen(true)} 
          className="w-11 h-11 flex flex-col items-center justify-center bg-white rounded-xl border border-slate-100 shadow-sm active:scale-95 transition-transform"
        >
          <div className="w-5 h-[2px] bg-slate-900 mb-[4px] rounded-full"></div>
          <div className="w-5 h-[2px] bg-slate-900 rounded-full"></div>
        </button>
        
        {isListening ? (
          <div className="flex items-center gap-2.5 select-none bg-red-100 text-red-700 px-3 py-2 rounded-full">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></div>
            <span className="font-bold text-[11px] tracking-wider uppercase leading-none">ESCUCHANDO...</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="font-black text-slate-700 text-3xl tracking-tighter uppercase leading-none">DICTA</span>
            <div className="w-3 h-3 bg-[#06b6d4] rounded-full mt-1.5"></div>
            <div className="bg-slate-800 text-white px-3 py-1 rounded-full"><span className="text-[12px] font-bold">PRO</span></div>
          </div>
        )}

        <div className="w-10 h-10"></div> {/* Espaciador para mantener simetría */}
      </header>

      <main className="flex-1 overflow-hidden relative">
        <DictationInterface 
          fontSize={fontSize} 
          isListening={isListening}
          setIsListening={setIsListening}
          dictationMode={dictationMode}
          setDictationMode={setDictationMode}
          dictationModes={DICTATION_MODES}
        />
      </main>

      <Menu 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        fontSize={fontSize} 
        setFontSize={setFontSize} 
        installPromptEvent={installPromptEvent}
        onInstallClick={handleInstallClick}
        dictationMode={dictationMode}
        setDictationMode={setDictationMode}
        dictationModes={DICTATION_MODES}
      />
    </div>
  );
};

export default App;