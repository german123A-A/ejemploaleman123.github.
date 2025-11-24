import React, { useState, useEffect } from 'react';
import PasswordLock from './components/PasswordLock';
import BackgroundEffects from './components/BackgroundEffects';
import OrbitalMenu from './components/OrbitalMenu';
import SidePanel from './components/SidePanel';
import PromptModal from './components/PromptModal';
import { FormData } from './types';
import { SECTIONS } from './constants';

const App: React.FC = () => {
  const [isLocked, setIsLocked] = useState(true);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [currentSection, setCurrentSection] = useState<number | null>(null);
  const [completedSections, setCompletedSections] = useState<Set<number>>(new Set());
  const [formData, setFormData] = useState<FormData>({});
  const [excludedFields, setExcludedFields] = useState<Set<string>>(new Set());
  const [panelMode, setPanelMode] = useState<'edit' | 'exclude'>('edit');
  
  const [showPromptModal, setShowPromptModal] = useState(false);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem('orbitalFormData');
    const savedCompleted = localStorage.getItem('orbitalCompleted');
    const savedExcluded = localStorage.getItem('orbitalExcluded');
    
    if (savedData) setFormData(JSON.parse(savedData));
    if (savedCompleted) setCompletedSections(new Set(JSON.parse(savedCompleted)));
    if (savedExcluded) setExcludedFields(new Set(JSON.parse(savedExcluded)));
  }, []);

  useEffect(() => {
    if (!isLocked) {
      localStorage.setItem('orbitalFormData', JSON.stringify(formData));
      localStorage.setItem('orbitalCompleted', JSON.stringify(Array.from(completedSections)));
      localStorage.setItem('orbitalExcluded', JSON.stringify(Array.from(excludedFields)));
    }
  }, [formData, completedSections, excludedFields, isLocked]);

  const handleUnlock = () => {
    setIsUnlocking(true);
    setTimeout(() => {
      setIsLocked(false);
      setIsUnlocking(false);
    }, 1000);
  };

  const handleSectionClick = (id: number, mode: 'edit' | 'exclude' = 'edit') => {
    setPanelMode(mode);
    setCurrentSection(id);
  };

  const handleSaveSection = (id: number, data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
    setCompletedSections(prev => new Set(prev).add(id));
    setCurrentSection(null);
    showNotification(`Sección ${SECTIONS[id].title} guardada correctamente`, 'success');
  };

  const handleToggleExclusion = (fieldKey: string) => {
    setExcludedFields(prev => {
      const next = new Set(prev);
      if (next.has(fieldKey)) {
        next.delete(fieldKey);
      } else {
        next.add(fieldKey);
      }
      return next;
    });
  };

  const handleGeneratePrompt = () => {
    if (completedSections.size < 7) {
      showNotification('Debes completar las 7 secciones para generar', 'error');
    } else {
      setShowPromptModal(true);
    }
  };

  const loadDemoData = () => {
    setFormData({
      institucion: 'I.E. 10234 "Los Innovadores"', ugel: '03', docente: 'Juan Pérez', grado: '4°', seccion: 'B', duracion: '90 min [2h]',
      titulo: 'Leemos un texto sobre la contaminación', area: 'Comunicación', competencia: 'Lee diversos tipos de textos escritos en lengua materna',
      queAprenderan: 'Hoy identificaremos las causas de la contaminación.', evidencia: 'Organizador visual.',
      iaObjetivo: 'claude'
    });
    setCompletedSections(new Set([1,2,3,4,5,6,7]));
    showNotification('Datos de demostración cargados', 'success');
  };

  const resetAll = () => {
    if(confirm('¿Estás seguro de borrar todo?')) {
      setFormData({});
      setCompletedSections(new Set());
      setExcludedFields(new Set());
      showNotification('Sistema reiniciado', 'success');
    }
  };

  const showNotification = (msg: string, type: 'success' | 'error') => {
    setNotification({ message: msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  if (isLocked) {
    return <PasswordLock onUnlock={handleUnlock} />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden font-sans text-slate-200 selection:bg-cyan-500 selection:text-white">
      <BackgroundEffects />
      
      {/* Header */}
      <header className="relative z-10 text-center pt-8 pb-2 px-4 animate-float">
        <h1 className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-white to-emerald-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)] mb-2">
          ORBITAL PRO
        </h1>
        <p className="text-slate-400 text-sm md:text-base font-medium tracking-[0.3em] uppercase opacity-80">
          Sistema Generativo de Sesiones EBR
        </p>
      </header>

      {/* Main Interface */}
      <main className="relative z-10 container mx-auto px-4 flex flex-col items-center justify-center min-h-[600px]">
        <OrbitalMenu 
          completedSections={completedSections}
          onSectionClick={handleSectionClick}
          onCenterClick={handleGeneratePrompt}
          currentActive={currentSection}
          isVisible={!isUnlocking}
        />
      </main>

      {/* Global Toolbar */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-2 p-2 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-slate-700 shadow-2xl">
        <button onClick={loadDemoData} className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-colors flex flex-col items-center gap-1">
          <span>⚡</span> DEMO
        </button>
        <div className="w-px h-8 bg-slate-700"></div>
        <button onClick={resetAll} className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors flex flex-col items-center gap-1">
          <span>🗑️</span> RESET
        </button>
        <div className="w-px h-8 bg-slate-700"></div>
        <button onClick={() => window.print()} className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors flex flex-col items-center gap-1">
          <span>🖨️</span> PDF
        </button>
      </div>

      <SidePanel 
        isOpen={currentSection !== null}
        sectionId={currentSection}
        formData={formData}
        excludedFields={excludedFields}
        initialMode={panelMode}
        onClose={() => setCurrentSection(null)}
        onSave={handleSaveSection}
        onToggleExclusion={handleToggleExclusion}
      />

      {showPromptModal && (
        <PromptModal 
          formData={formData}
          excludedFields={excludedFields}
          onClose={() => setShowPromptModal(false)} 
        />
      )}

      {notification && (
        <div className={`fixed top-8 right-8 px-6 py-4 rounded-xl shadow-2xl border border-white/10 backdrop-blur-md z-50 transform transition-all duration-500 ease-out animate-bounce
          ${notification.type === 'success' 
            ? 'bg-emerald-500/20 text-emerald-200 shadow-emerald-500/20' 
            : 'bg-red-500/20 text-red-200 shadow-red-500/20'
          }
        `}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{notification.type === 'success' ? '🚀' : '⚠️'}</span>
            <span className="font-bold tracking-wide">{notification.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;