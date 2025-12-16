import { ProcessingStage } from '../types';

export const PROCESS_STAGES: ProcessingStage[] = [
  { id: 'upload', label: 'Uploading High-Res Images', status: 'pending' },
  { id: 'segment', label: 'Background Removal (AI)', status: 'pending' },
  { id: 'features', label: 'Feature Extraction & Matching', status: 'pending' },
  { id: 'depth', label: 'Multi-View Depth Estimation', status: 'pending' },
  { id: 'mesh', label: 'Neural Mesh Reconstruction', status: 'pending' },
  { id: 'texture', label: 'Texture Projection & Baking', status: 'pending' },
];

export const simulateProcessing = (
  onProgress: (stageId: string) => void,
  onComplete: () => void
) => {
  let currentStageIndex = 0;

  const processNext = () => {
    if (currentStageIndex >= PROCESS_STAGES.length) {
      onComplete();
      return;
    }

    const stage = PROCESS_STAGES[currentStageIndex];
    onProgress(stage.id);

    // Randomize duration to make it feel "real"
    // Upload is fast, Depth/Mesh is slow
    let duration = 800;
    if (stage.id === 'depth' || stage.id === 'mesh') duration = 2500;
    if (stage.id === 'texture') duration = 1500;

    setTimeout(() => {
      currentStageIndex++;
      processNext();
    }, duration);
  };

  processNext();
};