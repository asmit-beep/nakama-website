/**
 * Synup case study, preview only.
 * PREVIEW true: robots noindex,nofollow. The URL stays off the sitemap, llms files and RSS.
 */
export const PREVIEW = true;

/** Preview timestamp, 1 Dec 2026, IST. Capture dates in the study are measurement dates, not this date. */
export const PUBLISHED_AT = '2026-12-01T09:00:00+05:30';
export const MODIFIED_AT = '2026-12-01T09:00:00+05:30';

export const SLUG = '/work/synup';

/** Absolute title. The root template must not append a second brand suffix. */
export const TITLE = 'How Synup Got Named in 95 AI Search Answers | Nakama Growth';

export const META =
  'Nakama Growth got Synup named in 95 AI answers, 38 of them first, across Google AI Overviews, AI Mode, ChatGPT and Perplexity for listings and review searches.';

export const H1 = 'How Synup Became the Name AI Search Gives Multi-Location Brands';

/** Lines still marked [CONFIRM] in the source copy. Wording stays exact. The badge renders only while PREVIEW is true. */
export const CONFIRM_COMPANY =
  'Company facts are from synup.com/about-us (fetched 1 Dec 2026). Ask Synup to approve the section and the logo.';
export const CONFIRM_OFFSITE = 'Off-site only';
export const CONFIRM_PRICING =
  'Pricing matches synup.com ($49 Solo, $299 Premium, $499 and $899 tiers).';
export const CONFIRM_PRICING_NOTE = 'tier names before listing all four';
export const CONFIRM_TIMING = 'How long did it take to see results?';

export const FAQ: {q: string; a: string; confirm?: boolean}[] = [
  {
    q: 'What did Nakama Growth do for Synup?',
    a: 'Nakama Growth ran generative engine optimization for Synup. The team mapped buyer questions, published answer-first comparison content where AI engines look, kept Synup\'s facts consistent, and tracked Google AI Overviews, AI Mode, ChatGPT and Perplexity weekly. Between 24 August and 29 November 2026, Synup was named in 95 AI answers.',
  },
  {
    q: 'Which AI engines named Synup?',
    a: 'Four: Google AI Overviews (50 answers), Google AI Mode (21), ChatGPT (17) and Perplexity (7). Synup was named first in 38 of those 95 answers.',
  },
  {
    q: 'How often was Synup named first?',
    a: 'In 38 of the 95 answers that named it: 17 on AI Overviews, 10 on AI Mode, 7 on ChatGPT and 4 on Perplexity. Synup was in the top three in 66.',
  },
  {
    q: 'Which searches did the work cover?',
    a: '62 distinct buyer searches: category searches like "local listings management", competitor alternatives such as Yext, Birdeye and Widewail, and industry searches for healthcare, automotive, franchises, hotels and retail chains.',
  },
  {
    q: 'How did Nakama Growth count the results?',
    a: 'From dated screenshots captured weekly between 24 August and 29 November 2026. Each answer counts once, however many screenshots it took. Searches that contain "Synup" and plain blue links are not counted.',
  },
  {
    q: CONFIRM_TIMING,
    a: 'Synup partnered with Nakama Growth in August 2026. The first weekly report, for 24 to 28 August, already showed Synup named in 21 AI answers.',
    confirm: true,
  },
];
