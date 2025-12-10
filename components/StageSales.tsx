import React, { useState } from 'react';
import { evaluateSalesPitch } from '../services/geminiService';
import { SalesFeedback } from '../types';

interface Props {
  onSolve: (code: string) => void;
}

const StageSales: React.FC<Props> = ({ onSolve }) => {
  const [pitch, setPitch] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [result, setResult] = useState<SalesFeedback | null>(null);

  // Briques d'arguments pour faciliter la tâche
  const buildingBlocks = [
    { label: "🤝 Empathie", text: "Monsieur Dupont, je comprends totalement votre frustration et l'urgence de la situation." },
    { label: "🛡️ Sécurité", text: "Sachez que Desigo CC est conçu avec les plus hauts standards de cybersécurité pour isoler ce type d'incident." },
    { label: "🔧 Action Immédiate", text: "J'ai déjà mobilisé notre équipe d'experts 'Task Force' qui est en route pour le site." },
    { label: "🎁 Geste Commercial", text: "Pour restaurer votre confiance, nous vous offrons un audit complet de vulnérabilité gratuit." },
    { label: "📈 Fiabilité", text: "La solution Siemens garantit une continuité de service que nos concurrents ne peuvent égaler sur le long terme." }
  ];

  const addBlock = (text: string) => {
    setPitch(prev => {
      const separator = prev.length > 0 ? " " : "";
      return prev + separator + text;
    });
  };

  const handlePitch = async () => {
    if (pitch.length < 20) {
      alert("Votre argumentaire est trop court ! Utilisez les briques d'aide ci-dessous pour construire votre réponse.");
      return;
    }

    setIsEvaluating(true);
    const feedback = await evaluateSalesPitch(pitch);
    setResult(feedback);
    setIsEvaluating(false);

    if (feedback.success) {
      setTimeout(() => {
        onSolve('99');
      }, 3000);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-siemens-stone mb-4 flex items-center gap-2">
        <span className="text-3xl">🤝</span> Gestion de Crise Client
      </h2>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Client Persona */}
        <div className="md:w-1/3 flex flex-col">
           <div className="bg-gray-100 border border-gray-300 rounded-lg p-6 flex flex-col items-center text-center h-full shadow-sm">
             <div className="w-28 h-28 rounded-full bg-gray-300 mb-4 overflow-hidden border-4 border-white shadow-md relative">
               <img src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=300&q=80" alt="M. Dupont" className="w-full h-full object-cover" />
               <div className="absolute bottom-0 right-0 w-6 h-6 bg-red-500 border-2 border-white rounded-full"></div>
             </div>
             <h3 className="font-bold text-xl text-gray-800">M. Dupont</h3>
             <p className="text-sm text-red-600 font-bold mb-4 uppercase tracking-wider">Client Mécontent</p>
             <div className="bg-white p-4 rounded-xl text-left text-sm italic shadow-inner relative flex-grow text-gray-600 border border-gray-200">
                <span className="absolute -top-3 left-4 text-5xl text-gray-200 leading-none">“</span>
                <p className="relative z-10 pt-2">
                  C'est la panne de trop ! Mes locataires sont gelés. Honeywell me propose de tout remplacer pour moins cher. <br/><br/>
                  Donnez-moi <strong>UNE bonne raison</strong> de ne pas résilier votre contrat Siemens immédiatement !
                </p>
             </div>
           </div>
        </div>

        {/* Interaction Area */}
        <div className="md:w-2/3 flex flex-col">
          <div className="mb-4">
            <h3 className="font-bold text-siemens-teal mb-2 flex items-center gap-2">
              <span>🏗️</span> Construisez votre réponse :
            </h3>
            <p className="text-xs text-gray-500 mb-3">Cliquez sur les briques ci-dessous pour assembler l'argumentaire parfait.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
              {buildingBlocks.map((block, idx) => (
                <button
                  key={idx}
                  onClick={() => addBlock(block.text)}
                  disabled={isEvaluating || result?.success}
                  className="text-left text-xs bg-gray-50 hover:bg-teal-50 border border-gray-200 hover:border-siemens-teal p-2 rounded transition-all duration-200 flex flex-col group"
                >
                  <span className="font-bold text-gray-700 group-hover:text-siemens-teal mb-1">{block.label}</span>
                  <span className="text-gray-500 line-clamp-2">{block.text}</span>
                </button>
              ))}
            </div>
          </div>
          
          <textarea
            value={pitch}
            onChange={(e) => setPitch(e.target.value)}
            disabled={isEvaluating || result?.success}
            className="w-full h-32 p-4 border rounded-lg focus:ring-2 focus:ring-siemens-teal focus:outline-none mb-4 text-sm resize-none shadow-inner font-sans"
            placeholder="Votre réponse s'affichera ici..."
          />
          
          <button
            onClick={handlePitch}
            disabled={isEvaluating || result?.success}
            className={`w-full font-bold py-4 px-6 rounded shadow-md transition-all transform hover:-translate-y-1 ${
              result?.success 
                ? 'bg-green-600 text-white cursor-default hover:translate-y-0' 
                : 'bg-siemens-teal hover:bg-teal-700 text-white'
            }`}
          >
            {isEvaluating ? "Analyse IA en cours..." : result?.success ? "CLIENT CONVAINCU - SUCCÈS" : "ENVOYER L'ARGUMENTAIRE"}
          </button>

          {result && (
            <div className={`mt-6 p-4 rounded-lg border ${result.success ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'} animate-[fadeIn_0.5s_ease-out]`}>
              <div className="flex items-start gap-4">
                <div className={`text-3xl ${result.success ? 'text-green-500' : 'text-red-500'}`}>
                  {result.success ? '✓' : '✗'}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`font-bold uppercase text-xs tracking-wider ${result.success ? 'text-green-800' : 'text-red-800'}`}>
                      Réponse de M. Dupont
                    </span>
                    <span className="text-xs font-mono bg-white px-2 py-0.5 rounded border border-gray-200">Score: {result.score}/100</span>
                  </div>
                  <p className="font-medium text-gray-800 italic">"{result.feedback}"</p>
                  {result.success && <p className="mt-2 text-xs font-bold text-siemens-teal">Jeton de Sécurité '99' Transféré.</p>}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StageSales;