import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '@/components/ui/Icon';
import { STORAGE_KEYS } from '@/constants/config';
import { getCategoryPath, getProductPath } from '@/constants/routes';
import { products } from '@/data/products';
import { useCart } from '@/hooks/useCart';
import { useUI } from '@/hooks/useUI';
import { cn } from '@/utils/cn';
import ChatInput from './ChatInput';
import ChatMessage from './ChatMessage';
import QuickReplyChips from './QuickReplyChips';

const ICON_BUTTON_CLASS =
  'flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg text-gray-600 transition-colors hover:bg-green-50 hover:text-green-900 focus-visible:ring-2 focus-visible:ring-green-700';

const createWelcomeMessage = (language) => ({
  id: `welcome-${Date.now()}`,
  role: 'assistant',
  time: Date.now(),
  text:
    language === 'English'
      ? "Hi! I'm Madino Assistant. I can help you find products, compare prices, track orders and answer questions."
      : 'Salaan! Waxaan ahay Madino Assistant. Waxaan kaa caawin karaa alaabta, qiimaha, dalabaadka iyo su’aalahaaga.',
});

export default function AIAssistantPanel() {
  const {
    assistantOpen: open,
    headerHeight: top,
    assistantPinned: pinned,
    setAssistantPinned: setPinned,
    closeAssistant: close,
    order,
  } = useUI();
  const { updateQuantity } = useCart();
  const navigate = useNavigate();

  const [messages, setMessages] = useState(() => [createWelcomeMessage('English')]);
  const [language, setLanguage] = useState('English');
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState('');
  const [offline, setOffline] = useState(!navigator.onLine);
  const [mounted, setMounted] = useState(open);
  const [leaving, setLeaving] = useState(false);
  const [lastQuery, setLastQuery] = useState('');

  const rootRef = useRef(null);
  const scrollRef = useRef(null);
  const timerRef = useRef(null);
  const latestCloseRef = useRef(close);
  latestCloseRef.current = close;

  useEffect(() => {
    const syncOnline = () => setOffline(!navigator.onLine);
    window.addEventListener('online', syncOnline);
    window.addEventListener('offline', syncOnline);
    return () => {
      window.removeEventListener('online', syncOnline);
      window.removeEventListener('offline', syncOnline);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setMounted(true);
      setLeaving(false);
      return undefined;
    }
    setLeaving(true);
    const id = setTimeout(() => setMounted(false), 250);
    return () => clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!open || !mounted) return undefined;
    const previous = document.activeElement;
    rootRef.current?.querySelector('button')?.focus();
    const isSmall = window.matchMedia('(max-width: 799px)').matches;
    const overflow = document.body.style.overflow;
    if (isSmall) document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') latestCloseRef.current();
      if (e.key !== 'Tab') return;
      const nodes = Array.from(
        rootRef.current?.querySelectorAll(
          'button:not([disabled]),input:not([disabled]),select',
        ) || [],
      ).filter((node) => node.getClientRects().length > 0);
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => {
      if (isSmall) document.body.style.overflow = overflow;
      document.removeEventListener('keydown', handleKey);
      previous?.focus?.();
    };
  }, [open, mounted]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  }, [messages, typing, open]);

  const reply = (text) => {
    setLastQuery(text);
    setError('');
    if (!navigator.onLine) {
      setOffline(true);
      return;
    }
    setTyping(true);
    timerRef.current = setTimeout(() => {
      setTyping(false);
      if (/simulate error|test error/i.test(text)) {
        setError('This demo response could not be generated. Please try again.');
        return;
      }

      const lower = text.toLowerCase();
      const result = {
        id: `reply-${Date.now()}`,
        role: 'assistant',
        text: '',
        time: Date.now(),
      };

      if (/order|track|dalab/.test(lower)) {
        let stored;
        try {
          stored =
            JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_ORDER) || 'null') ||
            undefined;
        } catch {
          stored = undefined;
        }
        result.text =
          stored || order
            ? 'Here’s your most recent local demo order. Real order tracking is not connected.'
            : 'No local demo orders yet. Complete a demo checkout and I can show its summary here. For a real order, please contact customer service.';
        if (stored) result.order = stored;
      } else if (/delivery|payment|gaarsiin|lacag/.test(lower)) {
        result.text =
          language === 'English'
            ? 'Delivery is $3, or FREE on orders of $30 or more. Choose a delivery slot at checkout. Payment choices include EVC Plus, Zaad, Sahal, card, and cash on delivery. This prototype does not collect payments or place real orders.'
            : 'Gaarsiintu waa $3, waana bilaash dalab $30 ama ka badan. Lacag bixinta: EVC Plus, Zaad, Sahal, kaar iyo lacag caddaan ah. Tani waa tijaabo; lacag lagama qaadayo.';
      } else if (/find a product|raadi alaab/.test(lower)) {
        result.text =
          language === 'English'
            ? 'What are you looking for? Try “shirts under $40”, “laptop”, “sofa”, or “fresh milk”. I can compare the current catalog prices for you.'
            : 'Maxaad raadineysaa? Isku day “laptop”, “sofa” ama “milk”. Waxaan kaa caawin karaa qiimaha alaabta.';
      } else {
        const budget = lower.match(/(?:under|below|less than|\$)\s*\$?(\d+)/);
        const stopWords = [
          'find',
          'show',
          'under',
          'below',
          'price',
          'compare',
          'please',
          'want',
          'need',
          'the',
          'for',
          'and',
          'with',
          'can',
          'you',
          'some',
          'ideas',
          'gift',
          'today',
          'deals',
        ];
        const words = lower
          .replace(/[^a-z ]/g, ' ')
          .split(' ')
          .filter((w) => w.length > 2 && !stopWords.includes(w));
        const deals = /deal|qiimo/.test(lower);
        const gift = /gift|hadiyad/.test(lower);

        let matches = products
          .filter(
            (p) =>
              (!budget || p.price <= Number(budget[1])) &&
              (deals
                ? p.tag === 'Great value'
                : gift
                  ? ['Headphones', 'Accessories', 'Decor'].includes(p.category)
                  : words.some((w) =>
                      `${p.name} ${p.category} ${p.department}`
                        .toLowerCase()
                        .includes(w.replace(/s$/, '')),
                    )),
          )
          .sort((a, b) => a.price - b.price);

        matches = matches.filter(
          (p, index, all) =>
            all.findIndex((q) => q.name.split(' — ')[0] === p.name.split(' — ')[0]) ===
            index,
        );
        result.products = matches.slice(0, 3);
        result.text = matches.length
          ? language === 'English'
            ? `Here are ${Math.min(matches.length, 3)} options from our catalog${budget ? ` under $${budget[1]}` : ''}, sorted by price. Add a favorite to your basket or view its details.`
            : 'Waa kuwan alaab aad ka heli karto Madino, laga bilaabo qiimaha ugu hooseeya.'
          : 'I couldn’t find an exact match. Try a product name, department, or budget. This prototype matches catalog keywords rather than using a live AI model.';
      }

      setMessages((m) => [...m, result]);
    }, 850);
  };

  const handleSend = (text) => {
    if (typing || offline) return;
    setMessages((m) => [
      ...m,
      { id: `user-${Date.now()}`, role: 'user', text, time: Date.now() },
    ]);
    reply(text);
  };

  const handleAttach = (file) => {
    if (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024) {
      setError('Please choose an image smaller than 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setMessages((m) => [
        ...m,
        {
          id: `photo-${Date.now()}`,
          role: 'user',
          text: `Product photo: ${file.name}`,
          image: String(reader.result),
          time: Date.now(),
        },
        {
          id: `photo-reply-${Date.now()}`,
          role: 'assistant',
          text: 'Thanks for the photo! Visual recognition is not connected in this prototype. Describe the item or choose a category below and I’ll search our catalog. Your image stays in this chat and is not uploaded.',
          time: Date.now(),
        },
      ]);
    };
    reader.onerror = () => setError('The image could not be read. Please choose another.');
    reader.readAsDataURL(file);
  };

  if (!mounted) return null;

  return (
    <div
      className={cn(
        'fixed inset-y-0 right-0 z-[60] transition-opacity duration-250',
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100',
      )}
      style={{ top }}
    >
      <div
        onClick={close}
        className="fixed inset-x-0 bottom-0 bg-black/20 md:hidden"
        style={{ top }}
        aria-hidden="true"
      />
      <aside
        id="madino-assistant"
        ref={rootRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="assistant-title"
        className={cn(
          'absolute inset-y-0 right-0 flex w-screen flex-col border-l border-gray-200 bg-white shadow-[-8px_0_30px_rgba(0,0,0,0.08)] transition-transform duration-250 md:w-[400px]',
          leaving ? 'translate-x-full' : 'animate-[assistant-enter_.25s_ease-out]',
        )}
      >
        <header className="shrink-0 border-b border-gray-200 bg-white px-4 py-4 text-gray-900">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-900 text-[#ddf3c4]">
              <Icon name="sparkles" className="h-6 w-6" />
            </span>
            <div className="min-w-0 flex-1">
              <h2
                id="assistant-title"
                className="font-heading text-lg font-bold text-green-950"
              >
                Madino Assistant
              </h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-green-800">
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    offline ? 'bg-gray-600' : 'bg-green-600',
                  )}
                />
                {offline ? 'Offline · reconnect to chat' : 'Online · Replies instantly'}
              </p>
            </div>
            <button
              type="button"
              className={ICON_BUTTON_CLASS}
              aria-label="Close assistant"
              onClick={close}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <label className="flex items-center gap-2 text-xs text-gray-600">
              <Icon name="globe" className="h-4 w-4" />
              <select
                aria-label="Assistant language"
                value={language}
                onChange={(e) => {
                  const value = e.target.value;
                  setLanguage(value);
                  setMessages((m) => [...m, createWelcomeMessage(value)]);
                }}
                className="min-h-11 rounded-lg border border-gray-200 bg-white px-2 text-sm text-gray-800"
              >
                <option>English</option>
                <option>Somali</option>
              </select>
            </label>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Start new chat"
                title="New chat"
                onClick={() => {
                  if (timerRef.current) clearTimeout(timerRef.current);
                  setTyping(false);
                  setError('');
                  setMessages([createWelcomeMessage(language)]);
                }}
                className={ICON_BUTTON_CLASS}
              >
                <Icon name="newchat" />
              </button>
              <button
                type="button"
                aria-label={pinned ? 'Unpin assistant' : 'Pin assistant beside content'}
                aria-pressed={pinned}
                title={pinned ? 'Unpin' : 'Pin panel'}
                onClick={() => setPinned(!pinned)}
                className={cn(
                  ICON_BUTTON_CLASS,
                  'hidden min-[1440px]:flex',
                  pinned && 'bg-green-100 text-green-900',
                )}
              >
                <Icon name="panelpin" />
              </button>
              <span className="rounded-full bg-[#f0f4ec] px-2 py-1 text-xs font-medium text-green-800">
                AI preview
              </span>
            </div>
          </div>
        </header>

        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-[#fcfdfb] p-4 [scrollbar-width:thin]"
        >
          <div
            role="log"
            aria-label="Assistant conversation"
            aria-live="polite"
            aria-relevant="additions"
            className="space-y-4"
          >
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
                onAdd={(id) => updateQuantity(id, 1)}
                onView={(product) => navigate(getProductPath(product.id))}
                onFeedback={(id, value) =>
                  setMessages((m) =>
                    m.map((item) => (item.id === id ? { ...item, feedback: value } : item)),
                  )
                }
              />
            ))}
          </div>

          {typing && (
            <div
              role="status"
              aria-label="Madino Assistant is typing"
              className="my-4 flex w-fit gap-1.5 rounded-2xl bg-gray-100 p-4"
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="h-2 w-2 animate-[typing_1s_ease-in-out_infinite] rounded-full bg-green-800"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
            >
              <p>{error}</p>
              <button
                type="button"
                className="mt-2 min-h-11 font-semibold underline"
                onClick={() =>
                  reply(
                    lastQuery === 'simulate error' || !lastQuery
                      ? 'Find a product'
                      : lastQuery.replace(/(?:simulate|test) error/gi, 'Find a product'),
                  )
                }
              >
                Try again
              </button>
            </div>
          )}

          {offline && (
            <div
              role="status"
              className="my-4 rounded-xl border border-gray-200 bg-white p-4 text-sm leading-6 text-gray-700"
            >
              You’re offline. Your conversation is still here. Reconnect to continue.
            </div>
          )}

          <div className="mt-5">
            <QuickReplyChips
              language={language}
              onSend={handleSend}
              disabled={typing || offline}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
            {['Groceries', 'Clothes', 'Electronics', 'Furniture'].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => navigate(getCategoryPath(category))}
                className="min-h-11 text-xs font-semibold text-green-800 underline underline-offset-4"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <ChatInput onSend={handleSend} onAttach={handleAttach} disabled={typing || offline} />
      </aside>
    </div>
  );
}
