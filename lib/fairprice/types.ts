// Shapes match the Supabase tables in supabase/migrations (snake_case on purpose).

export type FareRule = {
  code: string;
  label: string;
  note: string | null;
  kind: 'street' | 'app';
  vehicle: 'tuk' | 'car';
  base: number;
  per_km: number;
  min_fare: number;
  low_factor: number;
  high_factor: number;
  high_min: number;
  night_multiplier: number;
  sort: number;
  verified_at: string | null;
};

export type FareRoute = {
  id: number;
  region: string;
  from_name: string;
  to_name: string;
  km: number;
};

export type PriceItem = {
  id: number;
  category: string;
  name: string;
  min_amount: number;
  max_amount: number;
  currency: 'LKR' | 'USD';
  note: string | null;
  verified_at: string | null;
};

export type Scam = {
  id: number;
  title: string;
  area: string;
  severity: 'high' | 'med' | 'low';
  body: string;
  how_to_avoid: string | null;
};

export type Phrase = {
  id: number;
  english: string;
  sinhala: string;
  sinhala_latin: string | null;
  tamil: string;
  tamil_latin: string | null;
};

export type FairPriceData = {
  usdLkrRate: number;
  fareRules: FareRule[];
  routes: FareRoute[];
  prices: PriceItem[];
  scams: Scam[];
  phrases: Phrase[];
  source: 'database' | 'sample';
};
