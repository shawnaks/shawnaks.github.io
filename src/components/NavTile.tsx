import type { MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { IconName } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { isCaseStudyPath, isMainPath, isPlainClick, sectionIdFromPath } from '../lib/sections';
import { Icon } from './Icon';

type NavTileProps = {
  to: string;
  abbr: string;
  full: string;
  icon: IconName;
  /** `sm` is the compact header variant. */
  size?: 'sm';
  /**
   * Section control: plain left-clicks are intercepted and handed to the
   * shared scroll handler. Modifier / non-primary clicks keep the browser's
   * normal link behaviour.
   */
  onNavigate?: (e: MouseEvent, to: string) => void;
};

/**
 * An `element-box` nav tile. Active state comes from the shared scroll-spy
 * store (passive scrolling updates it without touching the router), not from
 * the router location. Case studies still light the projects tile.
 */
export function NavTile({ to, abbr, full, icon, size, onNavigate }: NavTileProps) {
  const { pathname } = useLocation();
  const activeSection = useActiveSection();
  const section = sectionIdFromPath(to);

  const inCaseStudy = section === 'projects' && isCaseStudyPath(pathname);
  const isActive = inCaseStudy || (isMainPath(pathname) && activeSection === section);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate || !isPlainClick(e)) return;
    e.preventDefault();
    onNavigate(e, to);
  };

  return (
    <Link
      to={to}
      data-section={section ?? undefined}
      aria-current={isActive && size === 'sm' ? 'location' : undefined}
      aria-label={full}
      className={['element-box', size === 'sm' ? 'element-box--sm' : '', isActive ? 'is-active' : '']
        .filter(Boolean)
        .join(' ')}
      onClick={handleClick}
    >
      <span className="box-text">
        <span className="abbr">{abbr}</span>
        <span className="full">{full}</span>
        {/* Decorative RGB-split copies. Hidden from the AX tree so the link
            still exposes a single label. */}
        <span className="tile-glitch" aria-hidden="true">
          <span className="tile-glitch-copy">
            <span className="abbr">{abbr}</span>
            <span className="full">{full}</span>
          </span>
          <span className="tile-glitch-copy">
            <span className="abbr">{abbr}</span>
            <span className="full">{full}</span>
          </span>
        </span>
      </span>
      <span className="box-icon">
        <Icon name={icon} />
      </span>
    </Link>
  );
}
