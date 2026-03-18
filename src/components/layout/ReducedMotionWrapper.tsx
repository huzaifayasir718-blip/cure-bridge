import React from 'react';
import { useReducedMotion } from 'framer-motion';

interface ReducedMotionWrapperProps {
  children: React.ReactNode;
}

const ReducedMotionWrapper: React.FC<ReducedMotionWrapperProps> = ({ children }) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className="no-animations">{children}</div>;
  }

  return <>{children}</>;
};

export default ReducedMotionWrapper;
