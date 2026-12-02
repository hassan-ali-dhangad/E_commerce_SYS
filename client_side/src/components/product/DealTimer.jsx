import { Fragment, useEffect, useState } from 'react';

export default function DealTimer() {
  const [seconds, setSeconds] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const parts = [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];

  return (
    <div className="flex items-center gap-2 font-body text-xs text-gray-600">
      Ends in{' '}
      {parts.map((n, i) => (
        <Fragment key={i}>
          <span className="rounded bg-[#173e2d] px-2 py-1.5 font-body text-sm font-semibold text-white">
            {String(n).padStart(2, '0')}
          </span>
          {i < 2 && ':'}
        </Fragment>
      ))}
    </div>
  );
}
