import { useEffect, useRef } from 'react';
import Icon from '@/components/ui/Icon';
import { cn } from '@/utils/cn';

/**
 * Accessible focus-trapped slide-over drawer modal.
 * @param {{
 *   open: boolean,
 *   title: string,
 *   side?: 'left'|'right',
 *   onClose: () => void,
 *   children: import('react').ReactNode
 * }} props
 */
export default function Modal({
  open,
  title,
  side = 'right',
  onClose,
  children,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement;
    const node = dialogRef.current;
    node?.querySelector('button,input,select')?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
      if (e.key === 'Tab' && node) {
        const focusable = node.querySelectorAll(
          'button,input,select,a[href]',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40" onClick={onClose}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'absolute bottom-0 top-0 flex w-full max-w-md flex-col overflow-y-auto bg-white p-6 shadow-2xl',
          side === 'left' ? 'left-0' : 'right-0',
        )}
      >
        <div className="mb-5 flex items-center justify-between border-b border-gray-200 pb-4">
          <h2 id="drawer-title" className="font-heading text-xl font-semibold">
            {title}
          </h2>
          <button
            type="button"
            aria-label="Close dialog"
            className="flex h-11 w-11 items-center justify-center"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
