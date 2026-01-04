import React, { useState } from 'react';
import Diagram from './components/Diagram';
import InfoModal from './components/InfoModal';
import AssessmentGame from './components/AssessmentGame';
import { FUNCTIONS_DATA } from './constants';
import { FunctionType } from './types';
import { BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [selectedFunction, setSelectedFunction] = useState<FunctionType | null>(null);

  const handleSelect = (type: FunctionType) => {
    setSelectedFunction(type);
  };

  const handleCloseModal = () => {
    setSelectedFunction(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900 pb-20">
      
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <BookOpen size={24} />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-900">Les 6 Funcions de la Imatge</h1>
            <p className="text-xs md:text-sm text-slate-500 hidden sm:block">Basat en la teoria de la comunicació de Roman Jakobson</p>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-12">
        
        {/* Intro Mobile */}
        <div className="sm:hidden text-center mb-4">
          <p className="text-sm text-slate-500">Basat en la teoria de la comunicació de Roman Jakobson</p>
        </div>

        {/* Section 1: Diagram */}
        <section aria-label="Diagrama Interactiu">
          <div className="mb-6 text-center">
            <h2 className="text-xl font-semibold text-slate-800">Esquema Interactiu</h2>
            <p className="text-slate-600 max-w-2xl mx-auto mt-2">
              Explora com funcionen les imatges. Fes clic a cada element del procés comunicatiu per entendre la seva funció.
            </p>
          </div>
          
          <Diagram onSelect={handleSelect} />
        </section>

        {/* Section 2: Assessment */}
        <section aria-label="Activitat d'Autoavaluació">
          <AssessmentGame />
        </section>

      </main>

      <footer className="text-center py-8 text-slate-400 text-sm">
        <p>© Recurs Educatiu Interactiu - Comunicació Visual</p>
      </footer>

      {/* Modal Overlay */}
      <InfoModal 
        data={selectedFunction ? FUNCTIONS_DATA[selectedFunction] : null} 
        onClose={handleCloseModal} 
      />
      
    </div>
  );
};

export default App;
