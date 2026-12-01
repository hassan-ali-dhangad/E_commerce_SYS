import React, { useEffect, useState } from 'react';

/**
 * Live countdown timer displayed next to the Today's Deals carousel heading.
 */
export default function DealTimer() {
  const [seconds, setSeconds] = useState(5 * 3600 + 42 * 60 + 18);

  useEffect(() => {
    const timer = setInterval(
      () => setSeconds((prev) => Math.max(0, prev - 1)),
      1000,
    );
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
      {parts.map((value, index) => (
        <React.Fragment key={index}>
          <span className="rounded bg-[#173e2d] px-2 py-1.5 font-body text-sm font-semibold text-white">
            {String(value).padStart(2, '0')}
          </span>
          {index < 2 && ':'}
        </React.Fragment>
      ))}
    </div>
  );
}
