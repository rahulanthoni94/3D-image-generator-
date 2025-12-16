import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Float, MeshDistortMaterial } from '@react-three/drei';
import { Button } from '../components/ui/Button';
import { Download, Share2, Home, Box } from 'lucide-react';

// Placeholder geometry to represent the generated model
// In a real app, this would be a <Primitive object={gltf.scene} /> loaded from a URL
const GeneratedModel = () => {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh castShadow receiveShadow>
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <MeshDistortMaterial 
                color="#6366f1" 
                roughness={0.2} 
                metalness={0.1}
                distort={0.2} // Distort it slightly to look "organic/scanned"
                speed={2}
            />
        </mesh>
    </Float>
  );
};

interface ViewerScreenProps {
  onHome: () => void;
}

export const ViewerScreen: React.FC<ViewerScreenProps> = ({ onHome }) => {
  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-slate-900 to-black relative">
        <div className="absolute top-0 left-0 right-0 z-10 p-4 flex justify-between items-start pointer-events-none">
            <div>
                <h2 className="text-xl font-bold text-white drop-shadow-md">Scan Result</h2>
                <p className="text-slate-400 text-sm">Interactive 3D Preview</p>
            </div>
            <div className="bg-surface/80 backdrop-blur-md px-3 py-1 rounded-lg border border-slate-700">
                 <span className="text-xs font-mono text-indigo-400">76.2k Vertices</span>
            </div>
        </div>

        <div className="flex-1 cursor-grab active:cursor-grabbing">
            <Canvas shadows dpr={[1, 2]} camera={{ fov: 50 }}>
                <Suspense fallback={null}>
                    <Stage environment="city" intensity={0.5} contactShadow={{ opacity: 0.7, blur: 2 }}>
                        <GeneratedModel />
                    </Stage>
                </Suspense>
                <OrbitControls autoRotate autoRotateSpeed={0.5} makeDefault />
            </Canvas>
        </div>

        <div className="bg-surface p-6 rounded-t-3xl shadow-2xl border-t border-slate-700 z-20">
            <div className="grid grid-cols-2 gap-3 mb-4">
                <Button variant="outline" icon={<Download size={18} />}>
                    Export .GLB
                </Button>
                <Button variant="outline" icon={<Box size={18} />}>
                    Export .STL
                </Button>
            </div>
            <div className="flex gap-3">
                <Button onClick={onHome} variant="ghost" className="flex-1" icon={<Home size={18} />}>
                    Home
                </Button>
                <Button variant="primary" className="flex-[2]" icon={<Share2 size={18} />}>
                    Share Model
                </Button>
            </div>
        </div>
    </div>
  );
};