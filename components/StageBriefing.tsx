import React from 'react';

interface Props {
  onComplete: () => void;
}

const StageBriefing: React.FC<Props> = ({ onComplete }) => {
  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden max-w-3xl mx-auto animate-[fadeIn_0.5s_ease-out]">
      <div className="bg-blue-800 text-white p-3 flex justify-between items-center">
        <span className="font-semibold">✉️ Outlook - Message Urgent</span>
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
      </div>
      
      <div className="p-8">
        <div className="border-b pb-4 mb-4">
          <div className="flex gap-4 mb-2">
            <span className="font-bold text-gray-500 w-20 text-right">De :</span>
            <span className="font-semibold">Alerte Système &lt;alerte@batiment-z.siemens.demo&gt;</span>
          </div>
          <div className="flex gap-4 mb-2">
            <span className="font-bold text-gray-500 w-20 text-right">À :</span>
            <span>Task Force Alpha</span>
          </div>
          <div className="flex gap-4">
            <span className="font-bold text-gray-500 w-20 text-right">Objet :</span>
            <span className="text-red-600 font-bold">ÉCHEC CRITIQUE : Bâtiment Z - Escalade Client</span>
          </div>
        </div>

        <div className="prose text-gray-700 leading-relaxed mb-8">
          <p>Équipe,</p>
          <p>Nous avons une situation majeure. Le site pilote "Bâtiment Z" est complètement hors service. Le CVC (HVAC) est à l'arrêt, le contrôle d'accès bugue, et le client (M. Dupont) est furieux. Il pense que notre système d'automatisation a échoué.</p>
          <p>Les diagnostics préliminaires suggèrent une <strong>cyber-intrusion</strong> qui a brouillé les contrôleurs logiques.</p>
          <p><strong>Votre Mission :</strong></p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Reconfigurez manuellement les contrôleurs <strong>Desigo PXC</strong> brouillés.</li>
            <li>Analysez les <strong>logs des capteurs</strong> pour trouver la source de l'intrusion.</li>
            <li><strong>Gérez le client</strong> avant qu'il ne résilie le contrat.</li>
            <li>Entrez les trois jetons de sécurité pour redémarrer le système.</li>
          </ol>
          <p>Vous avez 45 minutes avant que le bâtiment ne surchauffe et que les serveurs critiques ne fondent.</p>
          <p>Bonne chance.</p>
          <p className="mt-4 font-semibold text-siemens-stone">
            Directeur des Opérations,<br/>
            Siemens Smart Infrastructure
          </p>
        </div>

        <div className="flex justify-end">
          <button 
            onClick={onComplete}
            className="bg-siemens-teal hover:bg-teal-700 text-white font-bold py-3 px-8 rounded shadow-lg transition-transform transform hover:scale-105"
          >
            ACCEPTER LA MISSION
          </button>
        </div>
      </div>
    </div>
  );
};

export default StageBriefing;