export type Currency = 'LKR' | 'USD';

export type Money = {
  /** "LKR 1,250", "US$ 4.17" or "Free" */
  one: (lkr: number) => string;
  /** "LKR 1,100 – 1,400" or a single value when both ends match */
  range: (lowLkr: number, highLkr: number) => string;
};

/**
 * Formats prices in the visitor's language: `intl` is the number locale (useI18n().intl) and
 * `free` the translated word for a zero price.
 */
export function makeMoney(currency: Currency, usdLkrRate: number, intl: string, free: string): Money {
  const bare = (lkr: number) => {
    if (currency === 'LKR') return Math.round(lkr).toLocaleString(intl);
    const usd = lkr / usdLkrRate;
    return usd < 10
      ? usd.toLocaleString(intl, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : Math.round(usd).toLocaleString(intl);
  };
  const prefix = currency === 'LKR' ? 'LKR ' : 'US$ ';
  const one = (lkr: number) => (lkr === 0 ? free : prefix + bare(lkr));
  const range = (lo: number, hi: number) => (lo === hi ? one(lo) : `${prefix}${bare(lo)} – ${bare(hi)}`);
  return { one, range };
}
