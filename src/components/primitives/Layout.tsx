import { ReactNode } from 'react';

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-container px-6 md:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  children,
  className = '',
  bordered = false,
  narrative = false,
}: {
  children: ReactNode;
  className?: string;
  bordered?: boolean;
  narrative?: boolean;
}) {
  // Narrative sections breathe more (Journal rhythm); chrome sections are tighter.
  const rhythm = narrative ? 'py-24 md:py-32' : 'py-16 md:py-24';
  const border = bordered ? 'border-t border-border' : '';
  return (
    <section className={`${rhythm} ${border} ${className}`}>{children}</section>
  );
}
