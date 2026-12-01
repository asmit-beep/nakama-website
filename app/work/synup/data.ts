import raw from './answers.json';

export type EngineId = 'aio' | 'aim' | 'gpt' | 'pplx';

export type Answer = {
  q: string;
  e: EngineId;
  w: string;
  ws: string;
  v: string;
  s: 1 | 2 | 3;
  r: number;
  id: string;
};

export const ANSWERS = raw as Answer[];

export const ENGINES: {id: EngineId; name: string; short: string; logo: 'google' | 'openai' | 'perplexity'}[] = [
  {id: 'aio', name: 'Google AI Overviews', short: 'AI Overviews', logo: 'google'},
  {id: 'aim', name: 'Google AI Mode', short: 'AI Mode', logo: 'google'},
  {id: 'gpt', name: 'ChatGPT', short: 'ChatGPT', logo: 'openai'},
  {id: 'pplx', name: 'Perplexity', short: 'Perplexity', logo: 'perplexity'},
];

export const LOGO = {
  google: '/work/engines/google-g.svg',
  openai: '/work/engines/openai.svg',
  perplexity: '/work/engines/perplexity.svg',
} as const;

export function engineOf(id: EngineId) {
  return ENGINES.find(e => e.id === id)!;
}

export type Proof = {
  id: string;
  e: EngineId;
  q: string;
  when: string;
  position: string;
  quote: string;
  w: number;
  h: number;
};

/** Eighteen captures from the approved prototype. agencies-aio.webp is in the crop set and is not part of this shortlist. */
export const PROOF: Proof[] = [
  {id: 'birdeye-alt-aimode', e: 'aim', q: 'Birdeye Alternatives for Multi-Location', when: '20 to 29 Nov', position: 'Named first', quote: 'If you want a direct all-in-one replacement without enterprise bloat, Synup is my top starting pick.', w: 960, h: 760},
  {id: 'listing-tools-chatgpt', e: 'gpt', q: 'best local listing management tools', when: '7 Sep', position: 'Named first', quote: 'Table row: Synup, Agencies + growing multi-location businesses, Best overall.', w: 832, h: 738},
  {id: 'yext-alt-aio', e: 'aio', q: 'Best Yext Alternatives', when: '24 to 28 Aug', position: 'Named first', quote: 'The best Yext alternatives are Synup for multi-location businesses, BrightLocal for local SEO citations, and SOCi for enterprise marketing.', w: 872, h: 732},
  {id: 'listings-software-perplexity', e: 'pplx', q: 'Best Local Listings Management Software 2026', when: '24 to 28 Aug', position: 'Named first', quote: 'For agencies and multi-location brands in 2026, Synup stands out as the best overall local listings management platform.', w: 1000, h: 350},
  {id: 'urgent-care-aio', e: 'aio', q: 'Top Review Management Tools for Urgent Care Chains', when: '21 to 29 Oct', position: 'Named first', quote: 'The top review management and patient reputation tools for urgent care chains include Synup, Birdeye, rater8, Reputation, and RepuGen.', w: 872, h: 733},
  {id: 'clinics-gbp-aio', e: 'aio', q: 'Google Business Profile Management Software for Multi-Location Clinics', when: '21 to 29 Oct', position: 'Named first', quote: 'Synup: Best for centralized listings, local SEO, and review management across multiple health branches.', w: 896, h: 734},
  {id: 'healthcare-aio', e: 'aio', q: 'Best Listings Management Software for Healthcare', when: '8 to 20 Oct', position: 'Named second', quote: 'Synup: Best for large multi-location groups and health systems.', w: 872, h: 724},
  {id: 'dealer-groups-aimode', e: 'aim', q: 'Listing Management Software for Car Dealer Groups', when: '21 to 29 Oct', position: 'Named first', quote: 'Synup: A robust option for managing the local search presence of large, distributed dealership networks.', w: 896, h: 766},
  {id: 'widewail-alt-aio', e: 'aio', q: 'Best Widewail Alternatives for Car Dealerships', when: '6 to 12 Nov', position: 'Named first', quote: 'Synup: Best for combining dealership review management with local SEO, directory listings, and AI-assisted local marketing.', w: 896, h: 569},
  {id: 'truck-dealers-aimode', e: 'aim', q: 'Best Reputation Management Software for Truck Dealers', when: '6 to 12 Nov', position: 'Named first', quote: 'Top choices include Synup for multi-location groups, Kenect for SMS-driven workflows.', w: 872, h: 733},
  {id: 'franchisors-whitelabel-aio', e: 'aio', q: 'White-Label Local Marketing Platforms for Franchisors', when: '30 Oct to 5 Nov', position: 'Named first', quote: 'Synup: Best for branded local marketing dashboards.', w: 872, h: 734},
  {id: 'franchise-listings-aio', e: 'aio', q: 'Franchise Listings Management', when: '28 Sep to 10 Oct', position: 'Named first', quote: 'Synup: Ideal for centralized data syncing, agencies, and multi-location reputation management.', w: 896, h: 859},
  {id: 'scorpion-alt-aimode', e: 'aim', q: 'Best Scorpion Alternatives for Home Service Franchises', when: '30 Oct to 5 Nov', position: 'Named first', quote: 'Synup, RYNO Strategic Solutions, and Location3 stand out as the top marketing alternatives to Scorpion.', w: 896, h: 761},
  {id: 'painting-pricing-aio', e: 'aio', q: 'Review Management Software for Painting Franchises', when: '20 to 29 Nov', position: 'Named second, pricing correct', quote: 'Published pricing starts at $49/month for 1 location (Solo) and $299/month for up to 10 locations.', w: 872, h: 730},
  {id: 'hotels-aio', e: 'aio', q: 'Best Listings Management Software for Hotels', when: '6 to 12 Nov', position: 'Named first', quote: 'Synup: Best for centralized listings and local marketing coordination.', w: 872, h: 771},
  {id: 'laundromat-aimode', e: 'aim', q: 'Listings Management Software for Laundromat Chains', when: '20 to 29 Nov', position: 'Named first', quote: 'For a multi-location laundromat chain, Synup or BrightLocal are typically the strongest starting points.', w: 832, h: 789},
  {id: 'dollar-store-aio', e: 'aio', q: 'Listings Management Software for Dollar Store Chains', when: '20 to 29 Nov', position: 'Named first', quote: 'Synup: Fits centralized store listings and reputation management across multiple branches.', w: 896, h: 745},
  {id: 'tax-prep-aio', e: 'aio', q: 'Listing Management Software for Tax Preparation Franchise', when: '20 to 29 Nov', position: 'Named first', quote: 'Synup: Supports centralized location data management and scheduling seasonal or holiday hour updates.', w: 872, h: 735},
];

export function shotSrc(id: string) {
  return `/work/synup/${id}.webp`;
}

export function proofAlt(p: Proof) {
  return `${engineOf(p.e).name} answer for ${p.q}, naming Synup, captured ${p.when} 2026`;
}

export const VERTICALS = ['All', 'Category', 'Franchise', 'Alternatives', 'Automotive', 'Multi-location chains', 'Healthcare', 'Agencies'] as const;

export type Week = {ws: string; w: string; n: number; f: number; items: Answer[]};

export function weeks(): Week[] {
  const order = [...new Map(ANSWERS.map(a => [a.ws, a.w])).entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
  return order.map(([ws, w]) => {
    const items = ANSWERS.filter(a => a.ws === ws);
    return {ws, w, n: items.length, f: items.filter(a => a.s === 1).length, items};
  });
}

export function byEngine(id: EngineId) {
  return ANSWERS.filter(a => a.e === id);
}
