import React from 'react';
import { ImageFunction } from '../types';
import { X } from 'lucide-react';

interface InfoModalProps {
  data: ImageFunction | null;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ data, onClose }) => {
  if (!data) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className={`relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border-t-8 ${data.borderColor} transform transition-all scale-100`}
        role="dialog"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        <div className={`flex items-center justify-between p-6 ${data.color}`}>
          <div className="flex items-center space-x-3">
            <span className="text-4xl" role="img" aria-label={data.title}>{data.iconChar}</span>
            <div>
              <h2 id="modal-title" className={`text-2xl font-bold ${data.textColor}`}>
                {data.title}
              </h2>
              {data.altTitle && (
                <p className={`text-sm font-medium opacity-80 ${data.textColor}`}>
                  ({data.altTitle})
                </p>
              )}
            </div>
          </div>
          <button 
            onClick={onClose}
            className={`p-2 rounded-full hover:bg-white/20 transition-colors ${data.textColor}`}
            aria-label="Tancar"
          >
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <p className="text-gray-700 leading-relaxed text-lg">
              {data.definition}
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <span className="font-bold text-gray-400 uppercase text-xs tracking-wider">Clau:</span>
            <span className={`font-serif italic text-xl ${data.textColor}`}>
              "{data.keyPhrase}"
            </span>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
              <span className="mr-2">👁️</span> Exemples Visuals
            </h3>
            <ul className="space-y-2">
              {data.examples.map((example, idx) => (
                <li key={idx} className="flex items-start text-gray-600">
                  <span className={`mr-2 mt-1.5 h-2 w-2 rounded-full shrink-0 bg-current ${data.textColor}`} />
                  <span>{example}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
          <button 
            onClick={onClose}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${data.color} ${data.textColor} hover:brightness-95`}
          >
            Entesos
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
