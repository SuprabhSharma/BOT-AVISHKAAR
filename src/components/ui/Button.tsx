import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost';
  onClick?: () => void;
  className?: string;
}

const VARIANTS: Record<string, string> = {
  primary: 'bg-circuit text-white hover:bg-circuit-light',
  secondary: 'bg-neural text-ink hover:bg-neural-light',
  ghost: 'border border-white/30 text-white hover:bg-white/10',
};

export default function Button({ children, href, variant = 'primary', onClick, className = '' }: ButtonProps) {
  const base = `inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold transition-colors duration-150 ${VARIANTS[variant]} ${className}`;

  if (href) {
    const isExternal = href.startsWith('http');
    if (isExternal) {
      return (
        <a href={href} className={base} target="_blank" rel="noreferrer" onClick={onClick}>
          {children}
        </a>
      );
    }
    return (
      <Link to={href} className={base} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={base}>
      {children}
    </button>
  );
}
