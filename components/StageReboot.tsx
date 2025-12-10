import React, { useState } from 'react';

interface Props {
  codesFound: {
    logic: string | null;
    data: string | null;
    sales: string | null;
  };
  onComplete: () => void;
}

const StageReboot: React.FC<Props> = ({ codesFound, onComplete }) => {
  const [inputCode, setInputCode] = useState('');
  const [error, setError] = useState(false);

  const correctCode = `${codesFound.logic}${codesFound.data}${codesFound.sales}`; // 421588

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode === correctCode) {
      onComplete();
    } else {
      setError(true);
      setInputCode('');
      setTimeout(() => setError(false), 1000);
    }
  };

  return (
    <div className="bg-gray-900 text-white rounded-lg shadow-2xl p-8 max-w-lg mx-auto border border-gray-700 relative overflow-hidden">
      {/* Scanline effect wrapper */}
      <div className="scanline pointer-events-none absolute inset-0 opacity-20"></div>

      <div className="relative z-10 text-center">
        <div className="mb-6 text-red-500 animate-pulse font-mono font-bold tracking-widest text-xl">
          VERROUILLAGE SYSTÈME ACTIF
        </div>
        
        <p className="mb-8 text-gray-400 font-mono text-sm">
          Entrez le jeton de sécurité combiné à 6 chiffres récupéré dans les sous-systèmes (Logique - Données - Confiance) pour lever le blocage.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
             <input
              type="text"
              maxLength={6}
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.replace(/\D/g,''))}
              className={`bg-black border-2 text-center text-4xl tracking-[1em] font-mono w-full py-4 rounded focus:outline-none focus:shadow-[0_0_15px_rgba(0,255,255,0.5)] transition-all ${error ? 'border-red-500 text-red-500' : 'border-siemens-teal text-siemens-teal'}`}
              placeholder="______"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-siemens-teal hover:bg-teal-600 text-white font-bold py-4 rounded shadow-[0_0_10px_rgba(0,153,153,0.5)] transition-all uppercase tracking-widest"
          >
            EXÉCUTER LE REDÉMARRAGE
          </button>
        </form>

        <div className="mt-8 grid grid-cols-3 gap-2 text-xs font-mono text-gray-500">
          <div className="border border-gray-700 p-2 rounded">
            LOGIQUE<br/>
            {codesFound.logic ? <span className="text-green-500">PRÊT</span> : <span className="text-red-500">HORS LIGNE</span>}
          </div>
          <div className="border border-gray-700 p-2 rounded">
            DONNÉES<br/>
            {codesFound.data ? <span className="text-green-500">PRÊT</span> : <span className="text-red-500">HORS LIGNE</span>}
          </div>
          <div className="border border-gray-700 p-2 rounded">
            CLIENT<br/>
            {codesFound.sales ? <span className="text-green-500">PRÊT</span> : <span className="text-red-500">HORS LIGNE</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StageReboot;