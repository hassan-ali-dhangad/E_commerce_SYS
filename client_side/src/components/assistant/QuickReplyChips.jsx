const QUICK_REPLIES = {
  English: [
    'Find a product',
    "Today's deals",
    'Track my order',
    'Delivery & payment help',
    'Gift ideas',
  ],
  Somali: [
    'Raadi alaab',
    'Qiimo dhimis',
    'Dalabkayga',
    'Gaarsiin & lacag bixin',
    'Hadiyado',
  ],
};

export default function QuickReplyChips({ onSend, language, disabled }) {
  const chips = QUICK_REPLIES[language] || QUICK_REPLIES.English;

  return (
    <div className="flex flex-wrap gap-2">
      {chips.map((text) => (
        <button
          key={text}
          type="button"
          disabled={disabled}
          onClick={() => onSend(text)}
          className="min-h-11 rounded-full border border-green-200 bg-white px-3 text-left text-xs font-semibold text-green-900 transition-colors hover:bg-green-50 disabled:cursor-not-allowed"
        >
          {text}
        </button>
      ))}
    </div>
  );
}
