import React, { ElementType, HTMLAttributes } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface FadeInProps extends Omit<HTMLMotionProps<any>, 'className' | 'style'> {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
  as?: ElementType;
}

export const FadeIn: React.FC<FadeInProps> = ({ 
  children, 
  delay = 0, 
  className = '',
  direction = 'up',
  duration = 600,
  as: Component = 'div',
  ...rest
}) => {
  const getHiddenTransform = () => {
    switch (direction) {
      case 'up': return { y: 20, x: 0 };
      case 'down': return { y: -40, x: 0 };
      case 'left': return { x: 40, y: 0 };
      case 'right': return { x: -40, y: 0 };
      case 'none': return { x: 0, y: 0 };
    }
  };

  const hiddenState = {
    opacity: 0,
    ...getHiddenTransform()
  };

  const visibleState = {
    opacity: 1,
    y: 0,
    x: 0,
    transition: {
      duration: duration / 1000,
      delay: delay / 1000,
      ease: [0.21, 0.47, 0.32, 0.98] // custom ease-out
    }
  };

  // Convert 'as' prop to motion component
  // Using motion.div as a fallback/default
  const MotionComponent = (motion as any)[Component as string] || motion.div;

  return (
    <MotionComponent
      initial={hiddenState}
      whileInView={visibleState}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      className={className}
      {...rest}
    >
      {children}
    </MotionComponent>
  );
};
