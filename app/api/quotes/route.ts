import { NextResponse } from 'next/server';
import { RateLimiterRes } from 'rate-limiter-flexible';

import type { Quote } from '@/types';

import { getUserIP } from '@/lib/get-user-ip';
import { prisma } from '@/lib/prisma';
import { consumeRateLimiter } from '@/lib/rate-limiter';

const epictetusQuotes: Quote[] = await prisma.quote.findMany({
  where: { author: { equals: 'epictetus', mode: 'insensitive' } },
});
const marcusQuotes: Quote[] = await prisma.quote.findMany({
  where: { author: { equals: 'marcus aurelius', mode: 'insensitive' } },
});
const senecaQuotes: Quote[] = await prisma.quote.findMany({
  where: { author: { contains: 'seneca', mode: 'insensitive' } },
});
const zenoQuotes: Quote[] = await prisma.quote.findMany({
  where: { author: { contains: 'zeno', mode: 'insensitive' } },
});

export async function GET(request: Request) {
  try {
    const userIP = await getUserIP();
    await consumeRateLimiter(userIP, 1);

    const { searchParams } = new URL(request.url);
    const randomParam = searchParams.get('random');
    const limitParam = searchParams.get('max');
    let limit = 10; // Default limit

    const quotes = [
      ...marcusQuotes,
      ...epictetusQuotes,
      ...senecaQuotes,
      ...zenoQuotes,
    ];

    if (limitParam) {
      const parsed = parseInt(limitParam, 10);
      if (!Number.isNaN(parsed)) {
        limit = Math.min(parsed, 100);
      }
    }

    if (randomParam !== null) {
      const randomQuote = Math.floor(Math.random() * quotes.length);
      return NextResponse.json(quotes[randomQuote]);
    }

    const shuffled = [...quotes].sort(() => Math.random() - 0.5);
    const limitedQuotes = shuffled.slice(0, limit);
    return NextResponse.json(limitedQuotes);
  } catch (error) {
    if (error instanceof RateLimiterRes) {
      const retryAfter = Math.ceil(error.msBeforeNext / 1000);

      return NextResponse.json(
        { message: 'Too many requests.' },
        { status: 429, headers: { 'Retry-After': String(retryAfter) } }
      );
    }
    return NextResponse.json({ message: 'Server error' }, { status: 500 });
  }
}
