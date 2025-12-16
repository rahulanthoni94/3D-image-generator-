export enum AppStep {
  HOME = 'HOME',
  CAPTURE = 'CAPTURE',
  PROCESSING = 'PROCESSING',
  VIEWER = 'VIEWER',
}

export enum PhotoAngle {
  FRONT = 'Front',
  BACK = 'Back',
  LEFT = 'Left',
  RIGHT = 'Right',
  TOP = 'Top',
  BOTTOM = 'Bottom',
}

export const ANGLE_ORDER = [
  PhotoAngle.FRONT,
  PhotoAngle.BACK,
  PhotoAngle.LEFT,
  PhotoAngle.RIGHT,
  PhotoAngle.TOP,
  PhotoAngle.BOTTOM,
];

export interface CaptureSession {
  id: string;
  photos: Record<PhotoAngle, string | null>;
  currentAngleIndex: number;
}

export type ProcessingStage = {
  id: string;
  label: string;
  status: 'pending' | 'processing' | 'completed';
};