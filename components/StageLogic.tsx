import React, { useState } from 'react';

interface Props {
  onSolve: (code: string) => void;
}

const StageLogic: React.FC<Props> = ({ onSolve }) => {
  const [layer1, setLayer1] = useState(0);
  const [layer2, setLayer2] = useState(0);
  const [layer3, setLayer3] = useState(0);
  const [message, setMessage] = useState('');

  // Options plus techniques et proches pour complexifier le choix
  // Les codes sont des nombres ici pour permettre une addition (Somme = Code à 2 chiffres)
  const options1 = [
    { label: 'Desigo Optic (PME)', valid: false, value: 4 },
    { label: 'Desigo CC (Campus)', valid: true, value: 7 }, // Correct
    { label: 'Desigo Control Point', valid: false, value: 2 }
  ];

  const options2 = [
    { label: 'BACnet MS/TP (Série)', valid: false, value: 1 },
    { label: 'BACnet/IP (Ethernet)', valid: true, value: 5 }, // Correct
    { label: 'Modbus RTU', valid: false, value: 9 }
  ];

  const options3 = [
    { label: 'DXR2.E18 (Room)', valid: false, value: 3 },
    { label: 'PXC4.E16 (Plant)', valid: true, value: 8 }, // Correct
    { label: 'Acvatix Intelligent Valve', valid: false, value: 6 }
  ];

  const cycleOption = (setter: React.Dispatch<React.SetStateAction<number>>, current: number, length: number) => {
    setter((current + 1) % length);
    setMessage('');
  };

  const handleCheck = () => {
    // La solution dépend de la lecture des logs : Supervision Campus -> Backbone IP -> Contrôleur Chaufferie
    if (options1[layer1].valid && options2[layer2].valid && options3[layer3].valid) {
      // Génération du code : Somme des valeurs pour obtenir 2 chiffres (7 + 5 + 8 = 20)
      const val1 = options1[layer1].value;
      const val2 = options2[layer2].value;
      const val3 = options3[layer3].value;
      const codeSum = val1 + val2 + val3; 
      const codeString = codeSum.toString().padStart(2, '0'); // Force 2 digits
      
      onSolve(codeString);
    } else {
      setMessage('ERREUR : Inadéquation entre la topologie sélectionnée et les logs d\'erreur système.');
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-siemens-stone mb-4 flex items-center gap-2">
        <span className="text-3xl">🌐</span> Reconstruction Topologie Réseau
      </h2>
      
      <div className="flex flex-col md:flex-row gap-6">
        
        {/* Colonne Indices / Logs */}
        <div className="md:w-1/3 bg-gray-900 text-green-400 p-4 rounded font-mono text-xs overflow-y-auto h-96 shadow-inner border border-gray-700">
          <div className="border-b border-gray-700 pb-2 mb-2 font-bold text-white">
            > SYSLOG_DUMP_V2.4.log
          </div>
          <p className="mb-2"><span className="text-gray-500">10:41:02</span> [CRITICAL] Perte heartbeat sur noeud racine "SUPERVISION_CAMPUS". Service web inactif.</p>
          <p className="mb-2"><span className="text-gray-500">10:41:05</span> [ERROR] Timeout sur Backbone Haute Vitesse. Paquets UDP port 47808 perdus. <span className="text-yellow-500">>> Indice : Infrastructure IP requise.</span></p>
          <p className="mb-2"><span className="text-gray-500">10:41:08</span> [WARNING] Cible "MAIN_PLANT_HVAC" (Chaufferie Principale) injoignable.</p>
          <p className="mb-2"><span className="text-gray-500">10:41:09</span> [INFO] Tentative de connexion au contrôleur d'ambiance DXR... <span className="text-red-500">ÉCHEC (Mauvaise Cible)</span>.</p>
          <p className="mb-2"><span className="text-gray-500">10:41:12</span> [SYSTEM] Requis : Rétablir chaîne de commande pour <span className="text-white font-bold">Gestion Technique Centralisée</span> vers <span className="text-white font-bold">Production Primaire</span>.</p>
          <div className="mt-4 animate-pulse">_</div>
        </div>

        {/* Colonne Configuration */}
        <div className="md:w-2/3 flex flex-col items-center justify-center gap-6 p-6 bg-gray-5 rounded-xl border border-gray-200">
          
          <p className="text-sm text-gray-600 text-center italic mb-4">
            Analysez les logs pour sélectionner les composants Siemens adéquats à chaque niveau.
          </p>

          {/* Layer 1: Management */}
          <div 
            onClick={() => cycleOption(setLayer1, layer1, options1.length)}
            className="w-full max-w-md p-4 bg-white border-2 border-siemens-stone rounded-lg cursor-pointer hover:shadow-lg transition-all text-center group relative"
          >
            <div className="absolute top-2 left-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider">Niveau 1 : Gestion</div>
            <div className="mt-2 text-xl font-bold text-siemens-teal group-hover:scale-105 transition-transform">
              {options1[layer1].label}
            </div>
            <div className="text-xs text-gray-400 mt-1">▼ Cliquer pour changer</div>
          </div>

          {/* Link */}
          <div className="h-6 w-1 bg-gray-300"></div>

          {/* Layer 2: Network */}
          <div 
            onClick={() => cycleOption(setLayer2, layer2, options2.length)}
            className="w-full max-w-md p-4 bg-white border-2 border-blue-300 rounded-lg cursor-pointer hover:shadow-lg transition-all text-center group relative"
          >
            <div className="absolute top-2 left-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider">Niveau 2 : Transport</div>
            <div className="mt-2 text-xl font-bold text-blue-600 group-hover:scale-105 transition-transform">
              {options2[layer2].label}
            </div>
            <div className="text-xs text-gray-400 mt-1">▼ Cliquer pour changer</div>
          </div>

          {/* Link */}
          <div className="h-6 w-1 bg-gray-300"></div>

          {/* Layer 3: Automation */}
          <div 
            onClick={() => cycleOption(setLayer3, layer3, options3.length)}
            className="w-full max-w-md p-4 bg-white border-2 border-green-300 rounded-lg cursor-pointer hover:shadow-lg transition-all text-center group relative"
          >
            <div className="absolute top-2 left-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider">Niveau 3 : Automation</div>
            <div className="mt-2 text-xl font-bold text-green-600 group-hover:scale-105 transition-transform">
              {options3[layer3].label}
            </div>
            <div className="text-xs text-gray-400 mt-1">▼ Cliquer pour changer</div>
          </div>

          <div className="w-full mt-4">
             {message && (
              <div className="mb-4 p-3 bg-red-100 text-red-700 text-sm rounded border border-red-300 text-center font-bold">
                {message}
              </div>
            )}
            <button
              onClick={handleCheck}
              className="w-full bg-siemens-stone hover:bg-gray-700 text-white font-bold py-3 px-10 rounded shadow transition"
            >
              INITIALISER LA LIAISON
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StageLogic;