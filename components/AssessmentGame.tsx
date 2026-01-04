import React, { useState } from 'react';
import { ASSESSMENT_ITEMS, FUNCTIONS_DATA } from '../constants';
import { AssessmentItem, FunctionType } from '../types';
import { CheckCircle2, XCircle, RefreshCw } from 'lucide-react';

const AssessmentGame: React.FC = () => {
  const [items, setItems] = useState<AssessmentItem[]>(ASSESSMENT_ITEMS);
  const [completedItems, setCompletedItems] = useState<{ itemId: string, correct: boolean }[]>([]);
  const [draggedItem, setDraggedItem] = useState<AssessmentItem | null>(null);
  const [feedback, setFeedback] = useState<{ id: string, message: string, type: 'success' | 'error' } | null>(null);

  // Targets for the drop zones. We filter for the relevant ones based on items.
  const targets = Object.values(FUNCTIONS_DATA).filter(f => 
    [FunctionType.Connotativa, FunctionType.Referencial, FunctionType.Poetica, FunctionType.Emotiva, FunctionType.Metalinguistica].includes(f.id)
  );

  const handleDragStart = (e: React.DragEvent, item: AssessmentItem) => {
    setDraggedItem(item);
    e.dataTransfer.setData('text/plain', item.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetFn: FunctionType) => {
    e.preventDefault();
    if (!draggedItem) return;

    const isCorrect = draggedItem.correctFunction === targetFn;

    if (isCorrect) {
      setFeedback({ id: draggedItem.id, message: "Correcte!", type: 'success' });
      setCompletedItems(prev => [...prev, { itemId: draggedItem.id, correct: true }]);
      setItems(prev => prev.filter(i => i.id !== draggedItem.id));
    } else {
      setFeedback({ id: draggedItem.id, message: "Incorrecte. Torna-ho a provar.", type: 'error' });
      setTimeout(() => setFeedback(null), 2000);
    }
    setDraggedItem(null);
  };

  const handleReset = () => {
    setItems(ASSESSMENT_ITEMS);
    setCompletedItems([]);
    setFeedback(null);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            🧩 Activitat d'Autoavaluació
          </h2>
          <p className="text-slate-500 mt-1">Classifica les següents imatges segons la seva funció principal.</p>
        </div>
        <button 
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          title="Reiniciar activitat"
        >
          <RefreshCw size={16} /> Reiniciar
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Draggable Items Column */}
        <div className="flex-1 space-y-3">
          <h3 className="font-semibold text-slate-700 mb-4 bg-slate-100 p-2 rounded text-center">Imatges a Classificar</h3>
          <div className="min-h-[300px] p-4 bg-slate-50/50 rounded-xl border-2 border-dashed border-slate-200">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-green-600 space-y-3 py-10 animate-in fade-in zoom-in">
                <CheckCircle2 size={56} />
                <span className="font-bold text-xl">Molt bona feina!</span>
                <p className="text-slate-500">Has classificat totes les imatges.</p>
              </div>
            ) : (
              items.map(item => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item)}
                  className={`
                    bg-white p-4 rounded-xl shadow-sm border border-slate-200 cursor-grab active:cursor-grabbing 
                    hover:shadow-md transition-all hover:-translate-y-1 mb-3 group
                    ${feedback?.id === item.id && feedback.type === 'error' ? 'animate-shake border-red-300 bg-red-50' : ''}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">🖼️</span>
                      <span className="font-medium text-slate-700">{item.description}</span>
                    </div>
                    <span className="text-slate-300 group-hover:text-blue-400">⋮⋮</span>
                  </div>
                  {feedback?.id === item.id && feedback.type === 'error' && (
                    <div className="text-red-500 text-xs font-semibold mt-2 flex items-center gap-1 animate-pulse">
                      <XCircle size={12} /> {feedback.message}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Drop Targets Column */}
        <div className="flex-[2]">
           <h3 className="font-semibold text-slate-700 mb-4 bg-slate-100 p-2 rounded text-center">Funcions (Deixa anar aquí)</h3>
           <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
             {targets.map(fn => {
                const completedCount = completedItems.filter(c => 
                   ASSESSMENT_ITEMS.find(i => i.id === c.itemId)?.correctFunction === fn.id
                ).length;

                return (
                  <div
                    key={fn.id}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, fn.id)}
                    className={`
                      relative p-4 rounded-xl border-2 transition-all duration-200
                      flex flex-col items-center justify-center text-center gap-2 min-h-[140px]
                      ${fn.color} ${fn.borderColor} border-opacity-60 hover:border-opacity-100 hover:scale-[1.02]
                    `}
                  >
                    <span className="text-4xl filter drop-shadow-sm">{fn.iconChar}</span>
                    <span className={`font-bold text-sm ${fn.textColor}`}>{fn.title}</span>
                    
                    {/* Success Indicator Badge */}
                    {completedCount > 0 && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center shadow-md animate-in zoom-in">
                        {completedCount}
                      </div>
                    )}
                  </div>
                );
             })}
           </div>
        </div>

      </div>
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  );
};

export default AssessmentGame;