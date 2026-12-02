import { useState } from 'react';
import Icon from '@/components/ui/Icon';
import Image from '@/components/ui/Image';
import { cn } from '@/utils/cn';
import { money } from '@/utils/formatPrice';
import ProductMessageCard from './ProductMessageCard';

const ICON_BUTTON_CLASS =
  'flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-green-50 hover:text-green-900 focus-visible:ring-2 focus-visible:ring-green-700';

export default function ChatMessage({ message, onAdd, onView, onFeedback }) {
  const [copyStatus, setCopyStatus] = useState('');
  const isAssistant = message.role === 'assistant';
  const formattedTime = new Date(message.time).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.text);
      setCopyStatus('Copied');
    } catch {
      setCopyStatus('Copy unavailable');
    }
  };

  return (
    <div className={cn('flex', isAssistant ? 'justify-start' : 'justify-end')}>
      <div className={cn('max-w-[92%]', isAssistant ? 'mr-3' : 'ml-7')}>
        <div
          className={cn(
            'rounded-2xl p-4 text-sm leading-6',
            isAssistant
              ? 'rounded-tl-sm bg-[#f0f3ee] text-gray-800'
              : 'rounded-tr-sm bg-[#14532D] text-white',
          )}
        >
          {message.image && (
            <Image
              src={message.image}
              alt="Your attached product reference"
              className="mb-3 max-h-40 w-full rounded-lg object-contain"
            />
          )}
          <p className="whitespace-pre-wrap">{message.text}</p>
          {message.products?.map((product) => (
            <ProductMessageCard
              key={product.id}
              product={product}
              onAdd={() => onAdd(product.id)}
              onView={() => onView(product)}
            />
          ))}
          {message.order && (
            <div className="mt-3 rounded-xl border border-gray-200 bg-white p-4">
              <strong className="block text-sm">Demo order {message.order.number}</strong>
              <p className="mt-1 text-xs text-gray-600">
                Total: {money(message.order.total)} · Stored on this device
              </p>
              <ol className="mt-4 grid grid-cols-4 gap-1">
                {['Confirmed', 'Packed', 'On the way', 'Delivered'].map((label, i) => (
                  <li
                    key={label}
                    className={cn(
                      'border-t-2 pt-2 text-xs leading-4',
                      i === 0
                        ? 'border-green-700 font-semibold text-green-800'
                        : 'border-gray-200 text-gray-600',
                    )}
                  >
                    {label}
                  </li>
                ))}
              </ol>
              <p className="mt-3 text-xs text-gray-600">
                Preview status only — not live tracking.
              </p>
            </div>
          )}
        </div>

        <div className={cn('flex flex-wrap items-center gap-1', !isAssistant && 'justify-end')}>
          <time
            dateTime={new Date(message.time).toISOString()}
            className="mr-1 text-xs text-gray-600"
          >
            {formattedTime}
          </time>
          {isAssistant && (
            <>
              <button
                type="button"
                aria-label="Copy assistant message"
                title="Copy"
                className={ICON_BUTTON_CLASS}
                onClick={handleCopy}
              >
                <Icon name="copy" className="h-4 w-4" />
              </button>
              {['up', 'down'].map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-label={value === 'up' ? 'Helpful response' : 'Unhelpful response'}
                  aria-pressed={message.feedback === value}
                  onClick={() => onFeedback(message.id, value)}
                  className={cn(
                    ICON_BUTTON_CLASS,
                    message.feedback === value && 'bg-green-100 text-green-900',
                  )}
                >
                  <Icon
                    name="thumb"
                    className={cn('h-4 w-4', value === 'down' && 'rotate-180')}
                  />
                </button>
              ))}
              <span role="status" className="text-xs text-gray-600">
                {copyStatus}
              </span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
