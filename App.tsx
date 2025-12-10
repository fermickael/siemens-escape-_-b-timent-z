import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import StageBriefing from './components/StageBriefing';
import StageLogic from './components/StageLogic';
import StageData from './components/StageData';
import StageSales from './components/StageSales';
import StageReboot from './components/StageReboot';
import { GameStage, GameState } from './types';

const GAME_DURATION_SECONDS = 45 * 60; // 45 minutes

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    stage: GameStage.INTRO,
    timeLeft: GAME_DURATION_SECONDS,
    codesFound: {
      logic: null,
      data: null,
      sales: null
    },
    hintsUsed: 0
  });

  // Timer Logic
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (gameState.stage !== GameStage.INTRO && gameState.stage !== GameStage.VICTORY && gameState.stage !== GameStage.GAME_OVER) {
      timer = setInterval(() => {
        setGameState(prev => {
          if (prev.timeLeft <= 0) {
            return { ...prev, stage: GameStage.GAME_OVER };
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [gameState.stage]);

  const startGame = () => {
    setGameState(prev => ({ ...prev, stage: GameStage.BRIEFING }));
  };

  const completeBriefing = () => {
    setGameState(prev => ({ ...prev, stage: GameStage.PUZZLE_LOGIC }));
  };

  const completeLogic = (code: string) => {
    setGameState(prev => ({
      ...prev,
      codesFound: { ...prev.codesFound, logic: code },
      stage: GameStage.PUZZLE_DATA
    }));
  };

  const completeData = (code: string) => {
    setGameState(prev => ({
      ...prev,
      codesFound: { ...prev.codesFound, data: code },
      stage: GameStage.PUZZLE_SALES
    }));
  };

  const completeSales = (code: string) => {
    setGameState(prev => ({
      ...prev,
      codesFound: { ...prev.codesFound, sales: code },
      stage: GameStage.REBOOT
    }));
  };

  const completeReboot = () => {
    setGameState(prev => ({ ...prev, stage: GameStage.VICTORY }));
  };

  // Intro Screen
  if (gameState.stage === GameStage.INTRO) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 text-center max-w-2xl">
          <h1 className="text-6xl font-bold text-siemens-teal mb-4 tracking-tighter">BÂTIMENT Z</h1>
          <p className="text-xl text-gray-300 mb-8 font-light">Défaillance Critique du Système Détectée. Intervention Immédiate Requise.</p>
          <div className="bg-black/50 p-6 rounded-lg backdrop-blur-sm border border-gray-700 mb-8">
            <h3 className="text-white font-bold mb-2">BRIEFING D'ÉQUIPE</h3>
            <ul className="text-left text-gray-300 space-y-2 text-sm">
              <li>⏱️ Durée : 45 Minutes</li>
              <li>👥 Équipe : 4-6 Agents</li>
              <li>🎯 Objectif : Restaurer Desigo CC & Sauver le Compte Client</li>
            </ul>
          </div>
          <button 
            onClick={startGame}
            className="bg-siemens-teal hover:bg-teal-600 text-white text-xl font-bold py-4 px-12 rounded-full shadow-[0_0_20px_rgba(0,153,153,0.6)] transition-transform hover:scale-105"
          >
            ENTRER DANS LE SYSTÈME
          </button>
        </div>
      </div>
    );
  }

  // Victory Screen
  if (gameState.stage === GameStage.VICTORY) {
    return (
      <div className="min-h-screen bg-green-900 flex flex-col items-center justify-center p-4 text-white">
        <div className="text-center animate-[bounce_1s_infinite]">
          <span className="text-6xl">🏆</span>
        </div>
        <h1 className="text-5xl font-bold mb-4">SYSTÈME EN LIGNE</h1>
        <p className="text-xl mb-8">Bâtiment Z stabilisé. Compte client sécurisé.</p>
        <div className="bg-white/10 p-8 rounded-lg text-center backdrop-blur">
          <p className="text-sm uppercase tracking-widest text-green-300">Temps Restant</p>
          <p className="text-4xl font-mono font-bold">{Math.floor(gameState.timeLeft / 60)}:{(gameState.timeLeft % 60).toString().padStart(2, '0')}</p>
        </div>
        <button onClick={() => window.location.reload()} className="mt-8 text-green-300 hover:text-white underline">
          Rejouer
        </button>
      </div>
    );
  }

   // Game Over Screen
   if (gameState.stage === GameStage.GAME_OVER) {
    return (
      <div className="min-h-screen bg-red-900 flex flex-col items-center justify-center p-4 text-white">
        <h1 className="text-5xl font-bold mb-4">FUSION CRITIQUE</h1>
        <p className="text-xl mb-8">Le bâtiment a surchauffé. Le client est passé chez Honeywell.</p>
        <button onClick={() => window.location.reload()} className="mt-8 bg-white text-red-900 px-6 py-2 rounded font-bold">
          Réessayer
        </button>
      </div>
    );
  }

  return (
    <Layout stage={gameState.stage} timeLeft={gameState.timeLeft} codesFound={gameState.codesFound}>
      {gameState.stage === GameStage.BRIEFING && <StageBriefing onComplete={completeBriefing} />}
      {gameState.stage === GameStage.PUZZLE_LOGIC && <StageLogic onSolve={completeLogic} />}
      {gameState.stage === GameStage.PUZZLE_DATA && <StageData onSolve={completeData} />}
      {gameState.stage === GameStage.PUZZLE_SALES && <StageSales onSolve={completeSales} />}
      {gameState.stage === GameStage.REBOOT && <StageReboot codesFound={gameState.codesFound} onComplete={completeReboot} />}
    </Layout>
  );
};

export default App;