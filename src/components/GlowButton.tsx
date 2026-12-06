import { useState, type MouseEvent, type ReactNode } from 'react';
import { Magnetic } from './Magnetic';
import { cn } from '../lib/utils';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  target?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function GlowButton({
  children,
  onClick,
  href,
  target,
  type = 'button',
  disabled = false,
  variant = 'primary',
  className,
}: GlowButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: MouseEvent<HTMLElement>) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((prev) => [
      ...prev,
      { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
    ]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);

    onClick?.();
  };

  const baseStyles = cn(
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 cursor-pointer disabled:opacity-60 disabled:pointer-events-none',
    variant === 'primary'
      ? 'bg-white text-zinc-950 shadow-[0_0_30px_rgba(139,92,246,0.28)] hover:bg-violet-50 hover:shadow-[0_0_42px_rgba(139,92,246,0.5)]'
      : 'glass gradient-border text-zinc-100 hover:bg-white/10',
    className
  );

  const content = (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{ left: r.x, top: r.y }}
          className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-violet-400/30"
        />
      ))}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </>
  );

  return (
    <Magnetic strength={0.22}>
      {href ? (
        <a
          href={href}
          target={target}
          rel={target === '_blank' ? 'noreferrer noopener' : undefined}
          onClick={handleClick}
          className={baseStyles}
        >
          {content}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={handleClick}
          className={baseStyles}
        >
          {content}
        </button>
      )}
    </Magnetic>
  );
}
