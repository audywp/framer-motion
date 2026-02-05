import { Variants } from 'motion';

export const animateVariant: Variants = {
  defaultAnimation: { scale: 0, opacity: 0 },
  main: { scale: 1.5, opacity: 1 },
  secondary: { x: 200, y: 40, opacity: 1, scale: 1 },
};
