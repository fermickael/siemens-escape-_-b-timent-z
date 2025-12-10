import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

interface Props {
  onSolve: (code: string) => void;
}

// Scénario : Mode Nuit (Réduit) actif de 18:00 à 06:00. Consigne passe de 21°C à 16°C.
// Zone A & D : Suivent la consigne (OK).
// Zone B : Reste chaude la nuit (Vanne bloquée ouverte ou dérogation forcée) -> ANOMALIE.
// Zone C : Suit la consigne avec un léger délai (OK).

const data = [
  { time: '12:00', Setpoint: 21, ZoneA: 21.2, ZoneB: 21.5, ZoneC: 21.0, ZoneD: 21.1 },
  { time: '14:00', Setpoint: 21, ZoneA: 21.5, ZoneB: 21.8, ZoneC: 21.3, ZoneD: 21.4 },
  { time: '16:00', Setpoint: 21, ZoneA: 21.3, ZoneB: 22.0, ZoneC: 21.2, ZoneD: 21.2 },
  { time: '18:00', Setpoint: 16, ZoneA: 20.0, ZoneB: 21.8, ZoneC: 19.5, ZoneD: 19.8 }, // Début mode nuit
  { time: '20:00', Setpoint: 16, ZoneA: 18.5, ZoneB: 21.6, ZoneC: 18.0, ZoneD: 18.2 },
  { time: '22:00', Setpoint: 16, ZoneA: 17.0, ZoneB: 21.5, ZoneC: 17.2, ZoneD: 17.0 },
  { time: '00:00', Setpoint: 16, ZoneA: 16.5, ZoneB: 21.4, ZoneC: 16.8, ZoneD: 16.5 }, // Pleine nuit
  { time: '02:00', Setpoint: 16, ZoneA: 16.2, ZoneB: 21.3, ZoneC: 16.5, ZoneD: 16.3 },
  { time: '04:00', Setpoint: 16, ZoneA: 16.0, ZoneB: 21.2, ZoneC: 16.4, ZoneD: 16.2 },
  { time: '06:00', Setpoint: 21, ZoneA: 17.5, ZoneB: 21.5, ZoneC: 17.8, ZoneD: 17.6 }, // Reprise confort
  { time: '08:00', Setpoint: 21, ZoneA: 20.5, ZoneB: 22.0, ZoneC: 20.0, ZoneD: 20.2 },
  { time: '10:00', Setpoint: 21, ZoneA: 21.0, ZoneB: 22.2, ZoneC: 21.0, ZoneD: 21.0 },
];

const StageData: React.FC<Props> = ({ onSolve }) => {
  const [selectedZone, setSelectedZone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = selectedZone.trim().toUpperCase();
    
    // La Zone B est la coupable
    if (normalized === 'ZONE B' || normalized === 'B') {
      onSolve('42'); // Code à 2 chiffres pour cette étape
    } else {
      setError("Analyse incorrecte. Comparez attentivement la courbe de mesure (couleur) avec la courbe de consigne (pointillés gris). Cherchez l'écart nocturne.");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-siemens-stone mb-4 flex items-center gap-2">
        <span className="text-3xl">📈</span> Audit de Performance Énergétique
      </h2>
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 text-sm text-blue-900">
        <p className="font-bold mb-1">Mission :</p>
        <p>Le bâtiment doit passer en <strong>Mode ÉCO (16°C)</strong> entre 18h00 et 06h00.</p>
        <p>Une zone ne respecte pas cette consigne et gaspille de l'énergie (vanne bloquée ou forçage manuel).</p>
        <p>Identifiez la zone qui refuse de refroidir la nuit.</p>
      </div>

      <div className="h-96 w-full mb-6 border rounded p-2 bg-white shadow-inner">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.5} />
            <XAxis dataKey="time" />
            <YAxis label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft' }} domain={[15, 25]} />
            <Tooltip contentStyle={{ backgroundColor: '#f3f5f6', borderColor: '#ccc' }} />
            <Legend verticalAlign="top" height={36}/>
            
            {/* Setpoint Reference */}
            <Line name="Consigne (Setpoint)" type="stepAfter" dataKey="Setpoint" stroke="#9ca3af" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            
            {/* Zones */}
            <Line name="Zone A (Nord)" type="monotone" dataKey="ZoneA" stroke="#3b82f6" strokeWidth={2} dot={false} />
            <Line name="Zone B (Est)" type="monotone" dataKey="ZoneB" stroke="#ef4444" strokeWidth={3} dot={false} />
            <Line name="Zone C (Sud)" type="monotone" dataKey="ZoneC" stroke="#10b981" strokeWidth={2} dot={false} />
            <Line name="Zone D (Ouest)" type="monotone" dataKey="ZoneD" stroke="#f59e0b" strokeWidth={2} dot={false} />
            
            <ReferenceLine x="18:00" stroke="gray" label="Mode Nuit" />
            <ReferenceLine x="06:00" stroke="gray" label="Mode Jour" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col md:flex-row items-center justify-center gap-6 bg-gray-100 p-6 rounded-lg border border-gray-200">
        <div className="flex flex-col w-full md:w-1/3">
          <label className="block text-sm font-bold text-gray-700 mb-2">Sélectionner la Zone en Défaut :</label>
          <select 
            value={selectedZone}
            onChange={(e) => {
              setSelectedZone(e.target.value);
              setError('');
            }}
            className="shadow border border-gray-300 rounded py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-siemens-teal bg-white"
          >
            <option value="">-- Choisir une zone --</option>
            <option value="Zone A">Zone A (Nord)</option>
            <option value="Zone B">Zone B (Est)</option>
            <option value="Zone C">Zone C (Sud)</option>
            <option value="Zone D">Zone D (Ouest)</option>
          </select>
        </div>
        
        <button
          type="submit"
          className="bg-siemens-stone hover:bg-gray-800 text-white font-bold py-3 px-8 rounded shadow transition mt-2 md:mt-6 w-full md:w-auto"
        >
          ISOLER LA ZONE
        </button>
      </form>
      
      {error && (
        <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-center animate-pulse">
          ⚠️ {error}
        </div>
      )}
    </div>
  );
};

export default StageData;