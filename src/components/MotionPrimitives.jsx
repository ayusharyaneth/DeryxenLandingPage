import { motion, useReducedMotion } from 'motion/react';

export const AUTH_EASE = [0.22, 1, 0.36, 1];

export function SectionReveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  ...rest
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.48, ease: AUTH_EASE, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function MaskedLine({ children, className = '', delay = 0 }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span className="masked-line-wrap">
      <motion.span
        className={`masked-line-inner ${className}`.trim()}
        initial={{ y: '105%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{ duration: 0.56, ease: AUTH_EASE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}
