import { useContext } from 'react';
import { MotionContext } from '../context/motionStore';

export const useMotion = () => {
  const ctx = useContext(MotionContext);
  if (!ctx) {
    throw new Error('useMotion must be used within a MotionProvider');
  }
  return ctx;
};
