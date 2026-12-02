import { useEffect, useRef } from 'react';
import { cn } from '@/utils/cn';
import Icon from './Icon';

/**
 * Accessible slide-over dialog with focus trapping, Escape handling, and focus restoration.
 */
export default function Modal({
  title,
  onClose,
  children,
  titleId = 'modal-title',
  maxWidth = 'max-w-md',
  zIndex = 'z-50',
  backdropClass = 'bg-black/40',
  lockScroll = false,
  animated = false,
  headerClassName = 'mb-5 border-b border-gray-200 pb-4',
  titleClassName = 'font-heading text-xl font-semibold',
  closeButtonClassName = 'flex h-11 w-11 items-center justify-center',
}) {
  const ref = useRef(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    if (lockScroll) {
      document.body.style.overflow = 'hidden';
    }

    const node = ref.current;
    node?.querySelector('button,input,select')?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        closeRef.current();
      }
      if (e.key === 'Tab' && node) {
        const elements = node.querySelectorAll(
          'button:not([disabled]),input:not([disabled]),select:not([disabled]),a[href]',
        );
        if (!elements.length) return;
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      if (lockScroll) {
        document.body.style.overflow = overflow;
      }
      document.removeEventListener('keydown', handleKey);
      previous?.focus?.();
    };
  }, [lockScroll]);

  return (
    <div className={cn('fixed inset-0', zIndex, backdropClass)} onClick={onClose}>
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          'absolute inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-white p-6 shadow-2xl',
          maxWidth,
          animated && 'animate-[assistant-enter_.25s_ease-out]',
        )}
      >
        <div className={cn('flex items-center justify-between', headerClassName)}>
          <h2 id={titleId} className={titleClassName}>
            {title}
          </h2>
          <button
            type="button"
            aria-label={`Close ${title}`}
            onClick={onClose}
            className={closeButtonClassName}
          >
            <Icon name="close" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
