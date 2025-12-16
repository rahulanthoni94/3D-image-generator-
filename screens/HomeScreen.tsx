import React from 'react';
import { Button } from '../components/ui/Button';
import { Camera, Box, Layers, ArrowRight } from 'lucide-react';

interface HomeScreenProps {
  onStart: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col h-full p-6 max-w-md mx-auto relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-20%] left-[-20%] w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[250px] h-[250px] bg-indigo-600/20 rounded-full blur-[80px]" />

      <div className="flex-1 flex flex-col justify-center items-center text-center z-10">
        <div className="mb-8 relative">
          <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-500/40 rotate-3">
            <Box size={48} className="text-white" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-surface border border-slate-700 rounded-xl flex items-center justify-center shadow-lg -rotate-6">
            <Camera size={20} className="text-indigo-400" />
          </div>
        </div>

        <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-4">
          3D GenAI Scanner
        </h1>
        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
          Turn physical objects into realistic 3D models using just your smartphone camera and AI.
        </p>

        <div className="grid grid-cols-1 gap-4 w-full mb-8">
          <div className="flex items-center p-4 bg-surface/50 border border-slate-700/50 rounded-2xl backdrop-blur-sm">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center mr-4 text-indigo-400">
              <Camera size={20} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-white">Capture</h3>
              <p className="text-sm text-slate-400">Take 6 photos from guided angles</p>
            </div>
          </div>
          <div className="flex items-center p-4 bg-surface/50 border border-slate-700/50 rounded-2xl backdrop-blur-sm">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mr-4 text-purple-400">
              <Layers size={20} />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-white">Process</h3>
              <p className="text-sm text-slate-400">AI reconstructs geometry & texture</p>
            </div>
          </div>
        </div>
      </div>

      <div className="z-10 mt-auto">
        <Button onClick={onStart} fullWidth size="lg" icon={<ArrowRight size={20} />}>
          Start New Scan
        </Button>
        <p className="text-center text-xs text-slate-500 mt-4">
          Optimized for GLB, OBJ, STL export
        </p>
      </div>
    </div>
  );
};