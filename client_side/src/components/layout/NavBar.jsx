import { useEffect, useRef } from 'react';
import MegaMenu from '@/components/layout/MegaMenu';
import Icon from '@/components/ui/Icon';
import { departments, shortDepartmentNames } from '@/data/categories';

/**
 * Department navigation bar with hover/click/keyboard MegaMenu support.
 * @param {{
 *   active?: string,
 *   opened: string,
 *   onOpen: (name: string) => void,
 *   onBrowse: (name: string) => void,
 *   onAll: () => void
 * }} props
 */
export default function NavBar({
  active,
  opened,
  onOpen,
  onBrowse,
  onAll,
}) {
  const closeTimerRef = useRef(null);

  const cancelClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
  };

  useEffect(() => () => cancelClose(), []);

  const currentDepartment = departments.find((d) => d.name === opened);

  return (
    <nav
      aria-label="Shop departments"
      className="relative border-y border-white/10 bg-[#194f32]"
      onMouseEnter={cancelClose}
      onMouseLeave={() => {
        closeTimerRef.current = setTimeout(() => onOpen(''), 180);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          onOpen('');
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          onOpen('');
          e.currentTarget
            .querySelector('button[aria-expanded="true"]')
            ?.focus();
        }
      }}
    >
      <div className="mx-auto flex max-w-[1536px] items-center px-3 lg:px-6">
        <button
          type="button"
          onClick={onAll}
          onMouseEnter={() => onOpen('')}
          className="my-2 mr-3 flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg border border-white/20 bg-white/10 px-3 text-sm font-semibold text-white hover:bg-white/15 focus-visible:outline-yellow-300! lg:px-4"
        >
          <Icon name="menu" className="h-[18px] w-[18px]" />
          <span className="hidden xl:inline">All departments</span>
          <span className="xl:hidden">All</span>
        </button>

        <span className="mr-2 h-6 w-px shrink-0 bg-white/20" aria-hidden="true" />

        <div className="flex min-w-0 flex-1 items-stretch gap-0.5 overflow-x-auto">
          {departments.map((d) => {
            const isOpen = opened === d.name;
            const isActive = active === d.name;
            return (
              <button
                key={d.name}
                type="button"
                id={`department-${d.name.replace(/[^a-z]/gi, '')}`}
                aria-label={`Browse ${d.name}`}
                aria-expanded={isOpen}
                aria-controls="department-panel"
                onMouseEnter={() => {
                  cancelClose();
                  onOpen(d.name);
                }}
                onClick={() => onOpen(isOpen ? '' : d.name)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    onOpen(d.name);
                    requestAnimationFrame(() =>
                      document
                        .getElementById('department-panel')
                        ?.querySelector('button')
                        ?.focus(),
                    );
                  }
                }}
                className={`relative flex min-h-[60px] shrink-0 items-center justify-center gap-2 whitespace-nowrap px-2.5 text-sm font-medium transition-colors focus-visible:outline-yellow-300! xl:flex-1 ${
                  isOpen
                    ? 'bg-white/10 text-white'
                    : 'text-green-50 hover:bg-white/5'
                } ${d.name === 'Deals' ? 'text-[#ffe487]!' : ''}`}
              >
                {shortDepartmentNames[d.name] || d.name}
                <Icon name="chevron-sm" className={isOpen ? 'rotate-180' : ''} />
                {(isOpen || isActive) && (
                  <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-t bg-[#FFD814]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <MegaMenu
        department={currentDepartment}
        onClose={() => onOpen('')}
        onBrowse={onBrowse}
      />
    </nav>
  );
}
