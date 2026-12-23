import { useRef } from 'react';
import { useInView } from 'motion/react';

interface UseIntersectionObserverOptions {
  once?: boolean;
  amount?: number;
}

export function useIntersectionObserver(options: UseIntersectionObserverOptions = {}) {
  const ref = useRef(null);
  const { once = true, amount = 0.3 } = options;
  // Se dispara un poco antes de que la sección entre en pantalla: con scroll rápido
  // (o al grabar) no quedan bandas vacías esperando la animación de entrada.
  const isInView = useInView(ref, { once, amount: Math.min(amount, 0.1), margin: '0px 0px 25% 0px' });

  return { ref, isInView };
}

