// Beach party listings. The data lives in lib/parties/data.ts and is checked by hand;
// every entry says when it was last confirmed and where the information came from.

export type AreaId = 'mirissa' | 'madiha' | 'weligama' | 'ahangama' | 'hikkaduwa' | 'unawatuna' | 'hiriketiya' | 'arugam';

export type Area = {
  id: AreaId;
  name: string;
  /** One or two sentences on the vibe, written for a visitor. */
  blurb: string;
  /** The night most people go out, if there is a clear one. */
  bigNight?: string;
  season: string;
  /** Rough drive time from Mirissa, for planning a night out. */
  fromMirissa?: string;
};

/** 0 = Sunday … 6 = Saturday, the same as Date.getDay(). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type Confidence = 'high' | 'medium' | 'low';

export type Link = { label: string; url: string };

export type WeeklyParty = {
  id: string;
  name: string;
  venue: string;
  area: AreaId;
  /** Where it is, in words a tuk-tuk driver understands. */
  location: string;
  days: Weekday[];
  /** 24-hour "HH:MM"; left out when no source gives a time. */
  start?: string;
  end?: string;
  kind: 'beach' | 'club' | 'bar' | 'hostel' | 'sunset' | 'pool' | 'live';
  music: string[];
  entry?: string;
  /** How to get in: walk in, list, table, ticket. */
  howToGetIn: string;
  links: Link[];
  confidence: Confidence;
  /** "YYYY-MM" of the newest evidence we found. */
  lastChecked: string;
  note?: string;
  sources: string[];
};

export type PartyEvent = {
  id: string;
  name: string;
  /** "YYYY-MM-DD"; absent when only the usual month is known. */
  start?: string;
  end?: string;
  /** Shown when there is no confirmed date, e.g. "Usually late January". */
  usually?: string;
  status: 'confirmed' | 'recurring';
  venue: string;
  place: string;
  area?: AreaId;
  lineup?: string;
  price?: string;
  links: Link[];
  note?: string;
  sources: string[];
};
