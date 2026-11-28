'use client';

import { useState, useEffect } from 'react';
import { Eye, Layers, Smartphone, Maximize2, Minimize2, Flower2 } from 'lucide-react';
import EyeTrackingLab from './EyeTrackingLab';
import AnatomyTab from './AnatomyTab';
import LiveGuideTab from './LiveGuideTab';
import FlowerLandingTab from './FlowerLandingTab';

const TABS = [
  {
    id: 'lab',
    label: '1. Laboratorio Eye-Tracking',
    shortLabel: 'Eye-Tracking',
    icon: Eye,
  },
  {
    id: 'anatomy',
    label: '2. Anatomía (5 Bloques)',
    shortLabel: '5 Bloques',
    icon: Layers,
  },
  {
    id: 'guide',
    label: '3. Guía en Vivo + Prompts',
    shortLabel: 'Guía + Prompts',
    icon: Smartphone,
  },
  {
    id: 'flower',
    label: '4. Caso Florería (Huancayo)',
    shortLabel: 'Florería',
    icon: Flower2,
  },
];

export default function WorkshopApp() {
  const [activeTab, setActiveTab] = useState('lab');
  const [stageMode, setStageMode] = useState(false);

  useEffect(() => {
    const onFullscreenChange = () => {
      setStageMode(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const toggleStageMode = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setStageMode(true);
      } else {
        await document.exitFullscreen();
        setStageMode(false);
      }
    } catch {
      setStageMode((prev) => !prev);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Fixed Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          {/* Top Row: Event Info + Stage Mode Button */}
          <div className="flex items-center justify-between gap-3 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4F46E5] text-xs font-extrabold tracking-tight text-white shadow-sm">
                IA
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-xs font-extrabold tracking-tight text-slate-900 sm:text-sm">
                  ¿No vendes por internet? Crea tu página de ventas con IA
                </h1>
                <p className="truncate text-[11px] font-medium text-slate-500">
                  Alesander Ordoñez Diego · La Base Cowork &amp; Impulso Cero - Huancayo
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleStageMode}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-all ${
                stageMode
                  ? 'border-indigo-600 bg-[#4F46E5] text-white shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-[#4F46E5]'
              }`}
              title="Modo Escenario (Pantalla Completa)"
            >
              {stageMode ? (
                <>
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Salir de Escenario</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Modo Escenario (Pantalla Completa)</span>
                  <span className="sm:hidden">Escenario</span>
                </>
              )}
            </button>
          </div>

          {/* 3 Main Tabs Navigation */}
          <nav
            aria-label="Navegación principal"
            className="-mb-px flex gap-1 overflow-x-auto pb-0 sm:gap-2"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex shrink-0 items-center gap-1.5 border-b-2 px-3 py-2.5 text-xs font-bold transition-colors sm:px-4 sm:text-sm ${
                    isActive
                      ? 'border-[#4F46E5] text-[#4F46E5]'
                      : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-800'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  <span className="sm:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`mx-auto px-3 py-5 sm:px-6 sm:py-8 ${
          activeTab === 'lab' || activeTab === 'flower' || stageMode ? 'max-w-[1440px]' : 'max-w-7xl'
        }`}
      >
        {activeTab === 'lab' && <EyeTrackingLab stageMode={stageMode} />}
        {activeTab === 'anatomy' && <AnatomyTab stageMode={stageMode} />}
        {activeTab === 'guide' && <LiveGuideTab stageMode={stageMode} />}
        {activeTab === 'flower' && <FlowerLandingTab stageMode={stageMode} />}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-5 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-7xl px-4">
          Ponencia en vivo: <strong className="text-slate-700">Alesander Ordoñez Diego</strong> · La Base Cowork &amp; Impulso Cero · Huancayo
        </div>
      </footer>
    </div>
  );
}
