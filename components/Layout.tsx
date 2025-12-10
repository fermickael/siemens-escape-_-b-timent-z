import React, { useEffect } from 'react';
import { GameStage } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  stage: GameStage;
  timeLeft: number;
  codesFound: {
    logic: string | null;
    data: string | null;
    sales: string | null;
  };
}

const Layout: React.FC<LayoutProps> = ({ children, stage, timeLeft, codesFound }) => {
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isCritical = timeLeft < 300; // Last 5 mins

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-100 text-gray-800">
      {/* Header */}
      <header className="bg-siemens-stone text-white p-4 shadow-md flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-siemens-teal rounded flex items-center justify-center font-bold text-lg">S</div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">SIEMENS <span className="font-light text-gray-300">Desigo CC Access</span></h1>
            <p className="text-xs text-gray-400">Terminal Sécurisé // Mission : Bâtiment Z</p>
          </div>
        </div>
        
        {stage !== GameStage.INTRO && stage !== GameStage.VICTORY && stage !== GameStage.GAME_OVER && (
          <div className={`text-2xl font-mono font-bold px-4 py-1 rounded border-2 ${isCritical ? 'text-red-500 border-red-500 animate-pulse bg-red-950/20' : 'text-siemens-teal border-siemens-teal'}`}>
            {formatTime(timeLeft)}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-8 max-w-5xl mx-auto w-full">
        {children}
      </main>

      {/* Inventory / Footer */}
      {(stage !== GameStage.INTRO && stage !== GameStage.VICTORY) && (
        <footer className="bg-white border-t p-4 pb-8 sticky bottom-0 z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)]">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Jetons de Sécurité Acquis :</div>
            <div className="flex gap-4">
              <CodeBadge label="Unité Logique" code={codesFound.logic} icon="🛠️" />
              <CodeBadge label="Données Capteurs" code={codesFound.data} icon="📊" />
              <CodeBadge label="Confiance Client" code={codesFound.sales} icon="🤝" />
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

const CodeBadge = ({ label, code, icon }: { label: string, code: string | null, icon: string }) => (
  <div className={`flex items-center gap-2 px-3 py-2 rounded border ${code ? 'bg-green-50 border-green-300 text-green-700' : 'bg-gray-100 border-gray-200 text-gray-400'}`}>
    <span className="text-xl">{icon}</span>
    <div className="flex flex-col leading-none">
      <span className="text-[10px] uppercase font-bold">{label}</span>
      <span className="font-mono text-lg font-bold">{code || "----"}</span>
    </div>
  </div>
);

export default Layout;