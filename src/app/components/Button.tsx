import { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface ButtonProps extends Omit<HTMLMotionProps<"button">, 'children'> {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  href?: string;
}

export function Button({ children, variant = 'primary', onClick, href, className = '', ...props }: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg font-medium transition-colors duration-300 inline-flex items-center justify-center gap-2 relative overflow-hidden group';

  const variants = {
    primary: 'bg-gradient-to-r from-primary to-purple-600 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-primary/40',
    outline: 'border-2 border-primary text-primary hover:text-primary-foreground',
    ghost: 'text-muted-foreground hover:text-foreground hover:bg-secondary/50',
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {variant === 'outline' && (
        <motion.div
          className="absolute inset-0 bg-primary z-0"
          initial={{ x: '-100%' }}
          whileHover={{ x: 0 }}
          transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
        />
      )}
      {variant === 'primary' && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0" />
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClassName}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={combinedClassName}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {content}
    </motion.button>
  );
}