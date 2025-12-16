import React, { useState } from 'react';
import { AppStep, CaptureSession, ANGLE_ORDER, PhotoAngle } from './types';
import { HomeScreen } from './screens/HomeScreen';
import { CaptureScreen } from './screens/CaptureScreen';
import { ProcessingScreen } from './screens/ProcessingScreen';
import { ViewerScreen } from './screens/ViewerScreen';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.HOME);
  
  // Session State
  const [session, setSession] = useState<CaptureSession>({
    id: '',
    photos: {
      [PhotoAngle.FRONT]: null,
      [PhotoAngle.BACK]: null,
      [PhotoAngle.LEFT]: null,
      [PhotoAngle.RIGHT]: null,
      [PhotoAngle.TOP]: null,
      [PhotoAngle.BOTTOM]: null,
    },
    currentAngleIndex: 0,
  });

  const startSession = () => {
    setSession({
      id: Date.now().toString(),
      photos: {
        [PhotoAngle.FRONT]: null,
        [PhotoAngle.BACK]: null,
        [PhotoAngle.LEFT]: null,
        [PhotoAngle.RIGHT]: null,
        [PhotoAngle.TOP]: null,
        [PhotoAngle.BOTTOM]: null,
      },
      currentAngleIndex: 0,
    });
    setStep(AppStep.CAPTURE);
  };

  const handlePhotoTaken = (angle: PhotoAngle, photoData: string) => {
    // Save photo
    const newPhotos = { ...session.photos, [angle]: photoData };
    
    // Determine if we move to next index (if this was the current one)
    let nextIndex = session.currentAngleIndex;
    if (angle === ANGLE_ORDER[session.currentAngleIndex] && photoData) {
       // Only auto-advance if not the last one
       if (nextIndex < ANGLE_ORDER.length - 1) {
           nextIndex++;
       }
    }

    setSession(prev => ({
      ...prev,
      photos: newPhotos,
      currentAngleIndex: nextIndex
    }));
  };

  const handleBack = () => {
    if (step === AppStep.CAPTURE) {
      if (session.currentAngleIndex > 0) {
        // Go back to previous angle
        setSession(prev => ({
          ...prev,
          currentAngleIndex: prev.currentAngleIndex - 1
        }));
      } else {
        // If at first angle, go back home
        setStep(AppStep.HOME);
      }
    }
  };

  const handleCaptureComplete = () => {
    setStep(AppStep.PROCESSING);
  };

  const handleProcessingComplete = () => {
    setStep(AppStep.VIEWER);
  };

  const handleReset = () => {
    setStep(AppStep.HOME);
  };

  return (
    <div className="w-full h-screen bg-dark text-white overflow-hidden font-sans">
      <div className="w-full h-full max-w-lg mx-auto bg-dark shadow-2xl relative">
        {step === AppStep.HOME && (
          <HomeScreen onStart={startSession} />
        )}
        
        {step === AppStep.CAPTURE && (
          <CaptureScreen 
            session={session} 
            onPhotoTaken={handlePhotoTaken} 
            onComplete={handleCaptureComplete}
            onBack={handleBack}
          />
        )}

        {step === AppStep.PROCESSING && (
          <ProcessingScreen onComplete={handleProcessingComplete} />
        )}

        {step === AppStep.VIEWER && (
          <ViewerScreen onHome={handleReset} />
        )}
      </div>
    </div>
  );
};

export default App;