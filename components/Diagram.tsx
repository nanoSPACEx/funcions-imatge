import React from 'react';
import { FunctionType } from '../types';
import { FUNCTIONS_DATA } from '../constants';

interface DiagramProps {
  onSelect: (type: FunctionType) => void;
}

const Diagram: React.FC<DiagramProps> = ({ onSelect }) => {
  const getBtnStyles = (type: FunctionType) => {
    const data = FUNCTIONS_DATA[type];
    return `
      group relative flex flex-col items-center justify-center p-3 md:p-4 
      rounded-xl border-2 transition-all duration-300 transform hover:scale-105 hover:shadow-lg cursor-pointer
      bg-white ${data.borderColor} hover:bg-gray-50 z-20
    `;
  };

  const Label = ({ text, subtext, icon }: { text: string, subtext: string, icon: string }) => (
    <div className="text-center">
      <div className="text-2xl md:text-3xl mb-1">{icon}</div>
      <div className="font-bold text-gray-800 text-xs md:text-sm lg:text-base leading-tight">{text}</div>
      <div className="text-[10px] md:text-xs text-gray-500 font-medium uppercase tracking-wide mt-1">{subtext}</div>
    </div>
  );

  return (
    <div className="relative w-full max-w-5xl mx-auto py-12 px-4 select-none">
      
      {/* Context Wrapper (Dashed Box) */}
      <div className="absolute inset-0 md:inset-x-8 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200 -z-10"></div>
      
      {/* Context Label (Top Left inside box) */}
      <div className="absolute top-6 left-8 md:left-16 text-slate-300 font-bold text-4xl md:text-5xl opacity-30 pointer-events-none uppercase tracking-widest hidden sm:block">
        Context
      </div>

      <div className="flex flex-col gap-8 md:gap-12 relative z-10">
        
        {/* TOP: Context (Referencial) */}
        <div className="flex justify-center">
          <button 
            onClick={() => onSelect(FunctionType.Referencial)}
            className={`${getBtnStyles(FunctionType.Referencial)} w-48 shadow-sm`}
          >
             <Label 
               text="Funció Referencial" 
               subtext="Context" 
               icon={FUNCTIONS_DATA[FunctionType.Referencial].iconChar} 
             />
          </button>
        </div>

        {/* MIDDLE: Emissor -> Message -> Receptor */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 md:gap-4 px-2 md:px-8">
            
            {/* Emissor */}
            <div className="flex flex-col items-center">
               <button 
                onClick={() => onSelect(FunctionType.Emotiva)}
                className={`${getBtnStyles(FunctionType.Emotiva)} w-40 md:w-44 aspect-square rounded-full`}
              >
                 <Label 
                   text="Funció Emotiva" 
                   subtext="Emissor" 
                   icon={FUNCTIONS_DATA[FunctionType.Emotiva].iconChar} 
                 />
              </button>
            </div>

            {/* The Communication Channel Line & Message */}
            <div className="flex-1 flex flex-col items-center relative w-full md:w-auto">
                {/* Horizontal Line (Desktop) */}
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-300 -z-10 hidden md:block transform -translate-y-1/2"></div>
                {/* Vertical Line (Mobile) */}
                <div className="absolute top-[-2rem] bottom-[-2rem] left-1/2 w-1 bg-slate-300 -z-10 md:hidden transform -translate-x-1/2"></div>

                {/* Arrow heads Desktop */}
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-2 text-slate-300 hidden md:block">▶</div>

                <div className="flex flex-col gap-4 items-center my-4 md:my-0">
                    
                    {/* Message */}
                    <button 
                        onClick={() => onSelect(FunctionType.Poetica)}
                        className={`${getBtnStyles(FunctionType.Poetica)} w-48 shadow-md`}
                    >
                        <Label 
                        text="Funció Poètica" 
                        subtext="Missatge" 
                        icon={FUNCTIONS_DATA[FunctionType.Poetica].iconChar} 
                        />
                    </button>

                    {/* Channel (Fatica) */}
                    <div className="relative">
                        <div className="hidden md:block absolute -top-4 left-1/2 h-4 w-0.5 bg-yellow-300"></div>
                        <button 
                            onClick={() => onSelect(FunctionType.Fatica)}
                            className={`${getBtnStyles(FunctionType.Fatica)} w-40 py-2 border-yellow-300`}
                        >
                            <div className="flex items-center gap-2 justify-center">
                                <span className="text-xl">{FUNCTIONS_DATA[FunctionType.Fatica].iconChar}</span>
                                <div className="text-left">
                                    <div className="font-bold text-xs text-gray-800">F. Fàtica</div>
                                    <div className="text-[10px] text-gray-500 uppercase">Canal</div>
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {/* Receptor */}
            <div className="flex flex-col items-center">
               <button 
                onClick={() => onSelect(FunctionType.Connotativa)}
                className={`${getBtnStyles(FunctionType.Connotativa)} w-40 md:w-44 aspect-square rounded-full`}
              >
                 <Label 
                   text="F. Connotativa" 
                   subtext="Receptor" 
                   icon={FUNCTIONS_DATA[FunctionType.Connotativa].iconChar} 
                 />
              </button>
            </div>
        </div>

        {/* BOTTOM: Code (Metalinguistic) */}
        <div className="flex justify-center mt-2">
           <button 
              onClick={() => onSelect(FunctionType.Metalinguistica)}
              className={`${getBtnStyles(FunctionType.Metalinguistica)} w-48 shadow-sm`}
            >
              <Label 
                text="F. Metalingüística" 
                subtext="Codi" 
                icon={FUNCTIONS_DATA[FunctionType.Metalinguistica].iconChar} 
              />
            </button>
        </div>

      </div>
      
      <div className="text-center mt-12 text-sm text-gray-400 italic">
        Fes clic als elements per explorar la teoria
      </div>
    </div>
  );
};

export default Diagram;