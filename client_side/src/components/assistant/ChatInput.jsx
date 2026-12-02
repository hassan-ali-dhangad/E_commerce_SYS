import { useRef, useState } from 'react';
import Icon from '@/components/ui/Icon';

const ICON_BUTTON_CLASS =
  'flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-green-50 hover:text-green-900 focus-visible:ring-2 focus-visible:ring-green-700';

export default function ChatInput({ onSend, onAttach, disabled }) {
  const [value, setValue] = useState('');
  const fileRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (value.trim() && !disabled) {
      onSend(value.trim());
      setValue('');
    }
  };

  return (
    <div className="shrink-0 border-t border-gray-200 bg-white px-4 pb-4 pt-3">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-1 rounded-xl border border-gray-300 bg-white p-1 focus-within:border-green-700 focus-within:ring-1 focus-within:ring-green-700"
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          aria-label="Attach a product photo"
          onChange={(e) => {
            const chosen = e.target.files?.[0];
            if (chosen) onAttach(chosen);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          aria-label="Attach product image for mock photo search"
          title="Search by photo (prototype)"
          className={ICON_BUTTON_CLASS}
          disabled={disabled}
          onClick={() => fileRef.current?.click()}
        >
          <Icon name="image" />
        </button>
        <input
          aria-label="Message Madino Assistant"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          placeholder="Ask anything about our products..."
          className="min-h-11 w-full min-w-0 bg-transparent px-1 font-body text-sm outline-none focus-visible:outline-none!"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!value.trim() || disabled}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-green-900 text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-600"
        >
          <Icon name="send" />
        </button>
      </form>
      <p className="mt-3 text-center font-body text-xs leading-5 text-gray-600">
        AI can make mistakes. Check important details.
        <br />
        <span className="font-medium">Prototype · scripted replies, not a live AI service.</span>
      </p>
    </div>
  );
}
