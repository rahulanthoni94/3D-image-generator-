import React, { useEffect, useState } from 'react';
import { simulateProcessing, PROCESS_STAGES } from '../services/mockAiService';
import { ProcessingStage } from '../types';
import { CheckCircle2, Loader2, Box } from 'lucide-react';

interface ProcessingScreenProps {
  onComplete: () => void;
}

export const ProcessingScreen: React.FC<ProcessingScreenProps> = ({ onComplete }) => {
  const [stages, setStages] = useState<ProcessingStage[]>(PROCESS_STAGES);

  useEffect(() => {
    simulateProcessing(
      (activeStageId) => {
        setStages(prev => prev.map(stage => {
          if (stage.id === activeStageId) return { ...stage, status: 'processing' };
          // If we are moving to a new stage, the previous ones must be completed
          const activeIndex = prev.findIndex(p => p.id === activeStageId);
          const stageIndex = prev.findIndex(p => p.id === stage.id);
          if (stageIndex < activeIndex) return { ...stage, status: 'completed' };
          return stage;
        }));
      },
      () => {
        // Mark all as complete
        setStages(prev => prev.map(stage => ({ ...stage, status: 'completed' })));
        setTimeout(onComplete, 800); // Slight delay before switching view
      }
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="h-full flex flex-col p-6 bg-surface relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-500 animate-[shimmer_2s_infinite]" />

        <div className="flex-1 flex flex-col items-center justify-center">
            <div className="relative mb-8">
                <div className="w-32 h-32 rounded-full border-4 border-slate-700 flex items-center justify-center relative">
                    <Box size={48} className="text-indigo-400 animate-pulse" />
                    <div className="absolute inset-0 border-t-4 border-indigo-500 rounded-full animate-spin"></div>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">Generating 3D Model</h2>
            <p className="text-slate-400 text-center mb-8 max-w-xs">
                AI is analyzing your photos to construct geometry and textures.
            </p>

            <div className="w-full max-w-sm space-y-4">
                {stages.map((stage) => (
                    <div 
                        key={stage.id} 
                        className={`flex items-center p-3 rounded-xl border transition-all duration-300 ${
                            stage.status === 'processing' 
                                ? 'bg-indigo-500/10 border-indigo-500/50 scale-105' 
                                : stage.status === 'completed'
                                ? 'bg-slate-800/50 border-slate-700 opacity-60'
                                : 'bg-transparent border-transparent opacity-40'
                        }`}
                    >
                        <div className="mr-3">
                            {stage.status === 'completed' ? (
                                <CheckCircle2 size={20} className="text-green-400" />
                            ) : stage.status === 'processing' ? (
                                <Loader2 size={20} className="text-indigo-400 animate-spin" />
                            ) : (
                                <div className="w-5 h-5 rounded-full border-2 border-slate-600" />
                            )}
                        </div>
                        <span className={`text-sm font-medium ${
                            stage.status === 'processing' ? 'text-white' : 'text-slate-300'
                        }`}>
                            {stage.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    </div>
  );
};