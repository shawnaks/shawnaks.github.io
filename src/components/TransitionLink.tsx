import type { MouseEvent, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { isPlainClick } from '../lib/sections';

type TransitionLinkProps = {
  to: string;
  children?: ReactNode;
  className?: string;
  /** Page-transition hook. Without it this behaves exactly like `<Link>`. */
  onNavigate?: (e: MouseEvent, to: string) => void;
  'aria-hidden'?: 'true' | 'false' | boolean;
  tabIndex?: number;
};

/**
 * `Link` with the same interception contract as NavTile/Cta — used by the
 * inline pill links so they get the outgoing animation too (no clone; they
 * are not tiles, matching the vanilla behaviour).
 */
export function TransitionLink({ to, children, className, onNavigate, 'aria-hidden': ariaHidden, tabIndex }: TransitionLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate || !isPlainClick(e)) return;
    e.preventDefault();
    onNavigate(e, to);
  };

  return (
    <Link to={to} className={className} onClick={handleClick} aria-hidden={ariaHidden} tabIndex={tabIndex}>
      {children}
    </Link>
  );
}
