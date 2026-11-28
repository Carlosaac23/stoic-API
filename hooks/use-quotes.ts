import { useState, useEffect } from 'react';

import type { Quote } from '@/types';

type QuoteError = {
  message: string;
  retryAt?: number;
};

export function useQuotes() {
  const [quote, setQuote] = useState<Quote | QuoteError | null>(null);

  useEffect(() => {
    if (!quote || !('message' in quote) || quote.retryAt === undefined) {
      return;
    }

    const timeoudId = window.setTimeout(
      () => setQuote(current => (current === quote ? null : current)),
      Math.max(0, quote.retryAt - Date.now())
    );

    return () => window.clearTimeout(timeoudId);
  }, [quote]);

  const fetchQuote = async () => {
    const res = await fetch('/api/quotes?random');
    const data: Quote | QuoteError = await res.json();

    if (res.status === 429 && 'message' in data) {
      const retryAfter = res.headers.get('Retry-After');

      if (retryAfter !== null && /^\d+$/.test(retryAfter)) {
        const delay = Number(retryAfter) * 1000;

        if (delay <= 2_147_483_647) {
          setQuote({ ...data, retryAt: Date.now() + delay });
          return;
        }
      }
    }

    setQuote(data);
  };

  return { quote, fetchQuote };
}
