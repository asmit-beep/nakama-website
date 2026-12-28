/**
 * /industries/travel-hospitality · master copy SoT: final-copy-spec.md + sozo-creative.md cards.
 * Nakama Growth. US spelling. Zero em or en dashes. No qualifier labels.
 */
export const PREVIEW = true;

export const SLUG = '/industries/travel-hospitality';
export const TITLE = 'GEO & AEO Agency for Hotels & Travel Brands | Nakama Growth';
export const META = 'GEO and AEO for hotels, resorts, OTAs and travel brands in India and worldwide. Nakama Growth helps them get cited in ChatGPT, AI Overviews and Perplexity.';
export const SERVICE_NAME = 'Travel and Hospitality GEO and AEO';
export const SERVICE_TYPE = 'Generative engine optimization and answer engine optimization for travel and hospitality';
export const BREADCRUMB = 'Travel and hospitality';
export const AUDIENCE = 'Hotel chains and groups, independent and boutique hotels and resorts, online travel agencies, airlines, and tour and experience operators';
/** Ship time (ISO, +05:30). Set at merge/flip when PREVIEW becomes false. */
export const GO_LIVE_DATE = '';
export const MODIFIED_DATE = '';

export const CTA_PRIMARY = 'Book a call';
export const CTA_PRIMARY_HREF = '/pricing#quote';
export const CTA_SECONDARY = 'AI visibility audit';
export const CTA_SECONDARY_HREF = '/services/ai-visibility-audit';

export const EYEBROW = 'Travel and hospitality';
export const H1 = 'GEO & AEO Agency for Travel & Hospitality Brands';
export const SUBLINE = 'Get your hotel, resort or travel brand cited in ChatGPT, Google AI Overviews and Perplexity.';
export const LEAD = 'Nakama Growth is a GEO and AEO agency for travel and hospitality brands, including hotels, resorts, online travel agencies, airlines and tour operators in India and worldwide. Generative engine optimization for hospitality and answer engine optimization for travel make your property easy for AI answers to name, cite and describe accurately.';
export const FRESHNESS = 'Sources checked Dec 28, 2026.';

// Hero stacked AI-answer card (sozo-creative.md)
export const HERO_TAG = 'CHATGPT';
export const HERO_BACK_TAGS = ['PERPLEXITY', 'GOOGLE AI MODE'] as const;
export const HERO_PROMPT_LABEL = 'Prompt';
export const HERO_PROMPT = 'Best beachfront resorts in Goa for a family of four under $350 a night';
export const HERO_ANSWER_LABEL = 'Sources cited';
export const HERO_ROWS: readonly {name: string; state: string; mute?: boolean}[] = [
 {name: 'Booking sites (OTAs)', state: 'Cited first'},
 {name: 'Review platforms', state: 'Pulled for ratings and pros'},
 {name: 'Travel media', state: 'Quoted for location fit'},
 {name: 'Official hotel site', state: 'Missing from answer', mute: true},
];

// Proof (shared client logo strip)
import {PROOF_LABEL} from '../fintech/copy';
export const LOGOS_LABEL = PROOF_LABEL;
/** Same marks and treatment as the live industry pages, plus Cars24 and Monk CI from the homepage hero strip. Page-local so fintech and the other industry pages stay unchanged. */
export const LOGOS: readonly {name: string; src: string; w: number; h: number; word: boolean; lockup?: boolean}[] = [
 {name: 'Synup', src: '/clients/white/synup.svg', w: 557, h: 151, word: true},
 {name: 'Inventive AI', src: '/clients/white/inventive.png', w: 158, h: 157, word: false},
 {name: 'HubEngage', src: '/clients/white/hubengage.png', w: 160, h: 160, word: false},
 {name: 'StarAgile', src: '/clients/white/staragile.png', w: 250, h: 150, word: false},
 {name: 'BacklinkOS', src: '/clients/white/backlinkos.png', w: 84, h: 79, word: false},
 {name: 'Cars24', src: '/clients/white/cars24.svg', w: 332, h: 68, word: true, lockup: true},
 {name: 'Monk CI', src: '/geo/monkci.svg', w: 48, h: 48, word: false},
];

// Section 03: Definition
export const CHIP_DEF = '03 · Definition';
export const H2_DEF = 'What is GEO and AEO for hotels and travel brands?';
export const DEF_P1 = 'GEO for hotels and travel brands gets a property, airline or tour operator named, cited and recommended when travelers ask AI engines where to stay. AEO for hotels shapes the direct answers engines quote. In [Milestone\'s November 2026 benchmark](https://www.milestoneinternet.com/ResourceFiles/paradot-assets/hospitality-ai-visibility-benchmark-2026-milestone.pdf) of 1,381,203 AI answers, a hotel\'s own site appeared in 45% of its answers but only 8% of cited sources.';
export const COVERS_H = 'Covers';
export const COVERS = [
 'Consistent property, brand and group names',
 'Room, amenity, policy and rate facts in plain HTML',
 'Google Business Profile, Hotel Center and OTA parity',
 'Answer-first stay, wedding, meeting and itinerary pages',
 'YouTube walkthroughs, travel press, community mentions',
] as const;

export const H3_DIFF = 'How is GEO different from hotel SEO?';
export const DIFF_LEAD = 'Hotel SEO works on rankings and clicks. GEO for hotels works on whether an AI answer names your property, describes it correctly and points travelers to where they can book. Google says AI Mode queries average three times a traditional search\'s length. Rankings still matter.';
export const DIFF_HEADS = ['Area', 'Hotel SEO', 'GEO and AEO for hotels'] as const;
export const DIFF_ROWS = [
 ['What it works on', 'Rankings and clicks in search results', 'Whether AI answers name your property and describe it accurately'],
 ['Which facts it gets right', 'Pages in search results', 'Room, amenity, policy, rate and location facts, checked as mentions, citations, recommendations and fact accuracy'],
] as const;

// Section 04: How AI search works for hotels (Table 1)
export const CHIP_AI = '04 · AI search';
export const H2_AI = 'How does hotel and travel search work in ChatGPT, Perplexity and Google AI Mode?';
export const AI_P1 = 'Hotel search in AI works by gathering sources, then writing a shortlist. In Milestone\'s Hospitality AI Visibility Benchmark 2026 (November 2026, 1,600 hospitality locations), booking sites were 21% of hotel citations across five engines, each leaning on a different source mix.';
export const AI_P2 = 'Travelers describe a trip: companions, room needs, food, cancellation terms. The engine draws on the hotel\'s site, booking sites such as Booking.com, Expedia, MakeMyTrip, Goibibo and Agoda, Tripadvisor, travel media and maps, then names properties.';
export const AI_P3 = '[Google said on 27 August 2026](https://blog.google/products-and-platforms/products/search/book-travel-ai-mode/) that hotel booking in AI Mode had started rolling out in the U.S. in English, with partners including Booking.com, Expedia and Marriott. Google has not announced it for India.';

export const T1_CAPTION = 'Engine-by-Engine Hospitality Citation Fingerprint. Milestone Inc., Hospitality AI Visibility Benchmark 2026 (November 2026; 1,381,203 AI answers, 1,600 locations, July to September 2026); Local Falcon, The Hotel AI Visibility Index (17 September 2026; 998 US hotels, 66,240 AI searches).';
export const T1_HEADS = ['AI engine', 'What it cites most for hotels', 'Other findings', 'What Nakama Growth works on'] as const;
export const T1_ROWS = [
 ['ChatGPT', 'Other businesses\' sites, 18%; hotel\'s own site, 11%; booking sites, 14% (Milestone)', 'Tripadvisor 27.1%, Booking.com 23.1% of ChatGPT citations ([Local Falcon](https://www.localfalcon.com/research/the-hotel-ai-visibility-index))', 'Plain-HTML facts, local mentions, accurate listings'],
 ['Perplexity', 'Booking sites, 21%; review sites, 16% (Milestone)', 'Hotel visibility rose from 65% to 70%, July to September 2026 (Milestone)', 'Listing parity, review responses'],
 ['Google AI Overviews', 'Hotel\'s own site, 15% (highest of any engine); booking sites, 7% (lowest) (Milestone)', 'Hotel visibility fell from 57% to 52%, July to September 2026 (Milestone)', 'Answer-first own pages, Business Profile accuracy'],
 ['Google AI Mode', '99.7% of citations to Google-owned pages (Local Falcon)', 'Hotel booking in AI Mode began rolling out in the U.S. in English, 27 August 2026 (Google)', 'Business Profile and Hotel Center accuracy'],
 ['Gemini', 'Booking sites, 24% (most booking-driven); travel media, 16% (Milestone)', 'Booking sites were 69.2% of Gemini citations (Local Falcon)', 'OTA accuracy, travel press'],
 ['Claude', 'Booking sites, 21%; travel media, 17%; review sites, 16% (Milestone)', 'Broadest mix of the five engines (Milestone)', 'Consistent facts, editorial coverage'],
] as const;
export const T1_NOTE = 'Milestone measured its own hospitality customers, 86% in the US. Local Falcon tested US "near me" searches only.';

// Section 05: OTAs and direct bookings (Table 2)
export const CHIP_OTA = '05 · OTAs and direct';
export const H2_OTA = 'Do OTAs help or hurt a hotel\'s AI visibility and direct bookings?';
export const OTA_LEAD = 'OTAs such as MakeMyTrip, Goibibo, Booking.com, Expedia and Agoda both help and compete. For the median hotel, 49% of unbranded answers named or cited an OTA (Milestone, November 2026). Hotels were named or cited in 65% of answers citing a booking listing, against 56% without one, an association, not proof of cause.';
export const T2_CAPTION = 'OTA Dependency vs Direct-Booking AI Visibility Levers (MakeMyTrip, Goibibo, Booking.com, Expedia, Agoda, Tripadvisor).';
export const T2_HEADS = ['Area', 'Relying on OTA listings alone', 'Direct-booking AI visibility levers'] as const;
export const T2_ROWS = [
 ['First impression', 'An OTA listing on MakeMyTrip, Goibibo, Booking.com, Expedia or Agoda is quoted', 'Your pages are citable, and OTA listings repeat the same facts'],
 ['Room and policy facts', 'Room, meal plan and cancellation terms on the OTA page or in a booking widget', 'Room, amenity and cancellation tables in plain HTML'],
 ['Specific trip prompts', 'Generic star rating, price, location match', 'Pages for constraint prompts: weddings, wellness, family stays, meetings, pets'],
 ['Reviews and community', 'OTA review score only', 'Tripadvisor, Google reviews, YouTube, Reddit, Quora, and the niche travel communities AI engines cite'],
 ['Rates and direct perks', 'Rate differences across OTAs confuse answers', 'Direct-booking perks in HTML, Google Hotel Center rates matching your site'],
 ['Measurement', 'OTA bookings as one blended number', 'Mentions, citations, recommendations, fact accuracy by engine, plus GA4 AI referrals'],
] as const;
export const MID_CTA = 'Book a call →';

// Section 06: Who we work with (5-segment 6-col 2+3 grid + Table 3)
export const CHIP_WHO = '06 · Who we work with';
export const H2_WHO = 'Which travel and hospitality segments does Nakama Growth work with?';
export const WHO_LEAD = 'Nakama Growth works with five travel and hospitality segments: hotel chains and groups, independent and boutique resorts, Indian and global OTAs, airlines, and tour and experience operators. Size is not decisive: Milestone\'s November 2026 benchmark found independent hotels named or cited in a median 55% of unbranded answers, brand-affiliated hotels 47%, with overlapping ranges.';

export const SEGMENT_CARDS = [
 ['01 · Multi-property', 'Hotel chains and groups', 'National and international hotel portfolios keeping property entities and OTA profiles aligned across markets.'],
 ['02 · Single & boutique', 'Independent and boutique resorts', 'Heritage properties, wellness retreats and destination resorts competing directly with global chains.'],
 ['03 · Aggregators', 'Indian and global OTAs', 'Stay and travel marketplaces whose category pages and filters need clean server-side crawlability.'],
 ['04 · Aviation', 'Airlines and aviation', 'Carriers whose route, fare, baggage and schedule policies get quoted inside AI trip planners.'],
 ['05 · Experiences', 'Tour and experience operators', 'Multi-day tour companies, DMCs and activity brands winning itinerary and seasonal planning prompts.'],
] as const;

export const T3_CAPTION = '5-Segment Travel & Hospitality Sub-Vertical Priority Matrix.';
export const T3_HEADS = ['Segment', 'High-intent traveler prompts', 'Sources AI answers draw on', 'First priority'] as const;
export const T3_ROWS = [
 ['Hotel chains and groups', '"Business hotel near BKC Mumbai with a conference room"', 'Google Hotels, Booking.com, MakeMyTrip, brand pages', 'One entity and Hotel markup per property, consistent OTAs'],
 ['Independent and boutique resorts', '"Luxury wellness retreat in Kerala near Kochi airport"', 'Tripadvisor, Google reviews, travel media, YouTube', 'Plain-HTML room tables, reviews, YouTube, travel PR'],
 ['Indian and global OTAs', '"Pet-friendly homestays in Coorg with free cancellation"', 'Own category pages, reviews, community comparisons', 'Server-rendered category pages, crawler checks'],
 ['Airlines and aviation', '"Direct flights from Delhi to Tokyo and the baggage allowance"', 'Official policy pages, community threads, industry press', 'Readable policy and FAQ hubs, consistent baggage facts'],
 ['Tour and experience operators', '"Guided Ladakh motorcycle tour in September"', 'Tripadvisor, YouTube, Reddit, Quora, and the niche travel communities AI engines cite', 'Answer-first itinerary tables, clear cancellation terms'],
] as const;

// Section 07: Framework
export const CHIP_MAP = '07 · Framework';
export const H2_MAP = 'What is the Hospitality AI Visibility Map?';
export const MAP_LEAD = 'The Hospitality AI Visibility Map is the six-step framework Nakama Growth uses for travel and hospitality work. It counts citations and recommendations separately, because an engine can cite a Booking.com page about your hotel without recommending it. It is our house label, not an industry score.';
export const MAP_STEPS = [
 ['01', 'Entity', 'Keep property, brand and group names consistent across your site, Google Business Profile and every OTA.'],
 ['02', 'Crawler access', 'Keep room, rate and policy text out of booking-engine frames or scripts from SynXis, Staah, Simplotel or Cloudbeds, which AI crawlers can miss.'],
 ['03', 'Readable facts', 'Put room types, amenities, meal plans, cancellation terms and direct perks in plain HTML tables.'],
 ['04', 'Answer pages', 'Open stay, wedding, meeting, itinerary and policy pages with a direct answer.'],
 ['05', 'Third-party mentions', 'Earn accurate mentions on OTAs, Tripadvisor, travel press, YouTube, Reddit, Quora, and the niche travel communities AI engines cite, via our [YouTube](/services/youtube), [Reddit](/services/reddit) and [digital PR](/services/digital-pr) services.'],
 ['06', 'Measure', 'Track mentions, citations, recommendations and fact accuracy separately, by engine and property.'],
] as const;
export const MAP_CHIPS = ['Mentions', 'Citations', 'Recommendations', 'Fact accuracy'] as const;
export const MAP_CTA = 'Book a call →';

// Section 08: Services
export const CHIP_SVC = '08 · Services';
export const H2_SVC = 'How do GEO and AEO for travel and hospitality work together?';
export const SVC_LEAD = 'GEO for hospitality and AEO for hotels run as one program. GEO for travel websites works on whether AI answers name and recommend your property across the sources they read. AEO works on whether your pages give the clearest answer to a traveler\'s question. See the [GEO](/services/geo) and [AEO](/services/aeo) service pages.';
export const SERVICES = [
 ['GEO', '/services/geo', 'Get named in AI answers through sources engines trust.'],
 ['AEO', '/services/aeo', 'Make your pages the clearest answer to traveler questions.'],
 ['AI visibility audit', '/services/ai-visibility-audit', 'See how AI answers describe your hotel or travel brand.'],
] as const;

// Section 09: Rules
export const CHIP_RULES = '09 · Our rules';
export const H2_RULES = 'How do we keep hotel facts accurate and reviews honest?';
export const RULES_LEAD = 'Nakama Growth treats listing accuracy and reviews as a process, not a badge. We match property facts across your site, Google and every OTA, work only with genuine guest reviews, and ask for a source behind every rating claim. We do not guarantee AI answer placement, and your team approves every change.';
export const RULES = [
 ['01', 'Listing match', 'Name, address, rooms, amenities and policies agree across your site, Google Business Profile, Hotel Center and every OTA.'],
 ['02', 'Real reviews', 'We work with genuine guest reviews, never fake, paid or gated ones.'],
 ['03', 'Substantiated claims', 'Star ratings, awards and price claims need a source you can stand behind.'],
] as const;

// Section 10: Prompts (second answer card: Udaipur per sozo-creative.md)
export const CHIP_PROMPTS = '10 · Prompts';
export const H2_PROMPTS = 'Which traveler prompts do we track for hotels and travel brands?';
export const PROMPTS_LEAD = 'We track the questions travelers actually ask AI engines, grouped by intent: discovery, comparison, specific needs, policies and branded checks. Each prompt runs repeatedly across ChatGPT, Perplexity, Gemini, Google AI Overviews and AI Mode, logged by engine, date and location.';
export const PROMPTS = [
 '"Heritage resort in Udaipur with connecting rooms, a pool and vegetarian dining"',
 '"Which hotels in Goa are good for a destination wedding of 150 guests?"',
 '"Is it cheaper to book [hotel] directly or on MakeMyTrip?"',
 '"What is the cancellation policy at [resort], and is breakfast included?"',
] as const;

export const CARD_TAG = 'PER-ENGINE CHECK';
export const CARD_PROMPT_LABEL = 'Prompt';
export const CARD_PROMPT = 'Quiet boutique hotel near Udaipur Lake Pichola with lake-view suites';
export const CARD_ENG_H = ['Engine', 'Sources'] as const;
export const CARD_ENGINES = [
 ['Google AI Overviews', 'Official site cited'],
 ['ChatGPT', 'OTA and review sites only'],
 ['Perplexity', 'Editorial roundup + OTA'],
 ['Gemini', 'Booking listing cited'],
] as const;

// Section 11: First 90 days (Table 4)
export const CHIP_90 = '11 · First 90 days';
export const H2_90 = 'What happens in the first 90 days of a hospitality GEO engagement?';
export const D90_LEAD = 'In the first 90 days, Nakama Growth baselines your traveler prompts, fixes crawler access and listing mismatches, publishes readable property facts and builds third-party mentions. The first measured read is the day 61 to 90 rerun against the day 1 to 30 baseline. We do not promise a date.';
export const BIG_90 = '90 days';
export const T4_CAPTION = '30/60/90-Day Hospitality GEO Execution Roadmap.';
export const T4_HEADS = ['Phase', 'Core deliverables', 'Engines and surfaces', 'What we measure'] as const;
export const T4_ROWS = [
 ['Days 1 to 30: Audit and baseline', 'Prompt set run repeatedly per engine; AI crawler check, including booking-engine JavaScript and iframe content from SynXis, Staah, Simplotel and Cloudbeds; fact parity across your site, Google Business Profile, Google Hotel Center, Tripadvisor, MakeMyTrip, Goibibo, Booking.com, Expedia and Agoda', 'ChatGPT, Perplexity, Google AI Overviews, Google AI Mode, Gemini, Claude', 'Baseline mentions, citations, recommendations, fact accuracy'],
 ['Days 31 to 60: Owned pages and facts', 'Plain-HTML room, amenity, dining, wedding and policy tables; answer-first property and itinerary pages; Hotel or LodgingBusiness, Offer, FAQPage and BreadcrumbList markup matching visible text; Business Profile, Hotel Center and OTA fixes', 'Website, Business Profile, Google Hotels, OTAs', 'Fact accuracy across listings'],
 ['Days 61 to 90: Corroboration, measurement', 'Travel digital PR, local venue mentions, YouTube walkthroughs, participation in Reddit, Quora, and the niche travel communities AI engines cite; prompt rerun per engine', 'Travel press, YouTube, communities, reviews', 'Change against baseline by engine, source mix, GA4 AI referrals'],
] as const;

// Section 12: Fit
export const CHIP_FIT = '12 · Fit';
export const H2_FIT = 'Is Nakama Growth the right GEO and AEO agency for your travel brand?';
export const FIT_LEAD = 'Nakama Growth is the right fit when you want AI search optimization for hotels that gets your property named and described accurately, and your team can keep room, policy, rate and listing facts current. We work alongside your booking engine and website provider.';
export const FIT_YES_H = 'A good fit';
export const FIT_YES = [
 'Hotel chains, groups and independent resorts whose guests ask AI where to stay',
 'OTAs, airlines and tour operators wanting pages and policies quoted accurately',
 'Teams keeping listings, rates and policies accurate across their site, Google and OTAs',
] as const;
export const FIT_NO_H = 'Not a fit';
export const FIT_NO = [
 'Buyers wanting a guaranteed ChatGPT mention or set AI answer position',
 'Anyone wanting reviews bought, written or gated',
 'Booking engine or website rebuilds with no AI answer layer',
] as const;

// Section 13: FAQ (single source of truth for visible <details> AND FAQPage JSON-LD)
export const CHIP_FAQ = '13 · FAQ';
export const H2_FAQ = 'FAQ about hiring a GEO and AEO agency for hotels and travel brands';
export const FAQ_LEAD = 'Hotel owners, resort marketers and travel brands ask these questions before hiring a GEO and AEO agency: what hospitality GEO and AEO mean, why OTAs such as MakeMyTrip and Booking.com get cited, which websites ChatGPT cites for hotel recommendations, and how Nakama Growth measures results.';
export const FAQ: readonly {id: string; q: string; a: string}[] = [
 {
  id: 'faq-what-is-hospitality-geo',
  q: 'What is GEO and AEO for hotels and travel brands?',
  a: 'GEO for hospitality and travel websites gets a property named, cited and recommended in AI answers from ChatGPT, Google AI Overviews, AI Mode, Perplexity and Gemini. AEO for hotels structures direct answers, such as room, policy and amenity facts, so engines quote them accurately. Nakama Growth runs both together.',
 },
 {
  id: 'faq-why-otas-cited',
  q: 'Why do AI engines cite OTAs instead of my hotel website?',
  a: 'AI engines cite OTAs because booking sites gather room details, policies and reviews in one consistent format. In Milestone\'s November 2026 benchmark, booking sites were 21% of hotel citations and hotel websites 8%. Separately, for the median hotel, 49% of unbranded answers named or cited an OTA. Facts inside booking widgets are harder for crawlers to read.',
 },
 {
  id: 'faq-chatgpt-hotel-sources',
  q: 'Which websites does ChatGPT cite most for hotel recommendations?',
  a: 'It depends on the study and prompts. In Local Falcon\'s September 2026 US study of "best hotel near me" searches, Tripadvisor was 27.1% of ChatGPT citations, Booking.com 23.1%, HotelGuides.com 10.3% and Expedia 5.7%. In Milestone\'s November 2026 benchmark, ChatGPT leaned most on other businesses\' websites, at 18% of hotel citations.',
 },
 {
  id: 'faq-independent-vs-chains',
  q: 'Can independent resorts compete with global hotel chains in AI answers?',
  a: 'Yes. In Milestone\'s November 2026 benchmark, independent hotels were named or cited in a median 55% of unbranded answers, against 47% for brand-affiliated hotels, although ranges overlapped. Clear room facts, strong Tripadvisor and Google reviews, and travel press mentions help independents compete.',
 },
 {
  id: 'faq-india-travelers-ai',
  q: 'How do Indian travelers use AI to plan holidays in 2026?',
  a: 'A [Google-commissioned study by Kantar and That Fig Tree](https://www.business-standard.com/industry/news/ai-reshapes-holiday-planning-as-69-of-travellers-use-it-for-trip-research-126120401428_1.html), reported in December 2026, found 69% of Indian travelers used generative AI during holiday research. Among Google Search users, 67% used AI Overviews and AI Mode. Kantar surveyed 1,764 leisure travelers in eight Indian cities.',
 },
 {
  id: 'faq-agency-vs-software',
  q: 'Does Nakama Growth replace our hotel booking engine or PMS?',
  a: 'No. Nakama Growth is a GEO and AEO agency, not a booking engine, property management system or channel manager. We work alongside your booking engine, website provider and Google Hotel Center setup, checking what AI crawlers read, fixing property facts and listings, and building mentions on YouTube, in travel press and communities.',
 },
 {
  id: 'faq-youtube-reddit-travel',
  q: 'How do YouTube and Reddit affect hotel and travel recommendations in AI answers?',
  a: 'YouTube and communities add third-party descriptions of a property that AI engines can draw on. The December 2026 Google-commissioned India study named Google Search and YouTube as key touchpoints for the 86% of offline bookers using digital platforms while planning. Nakama Growth works on YouTube walkthroughs and Reddit, Quora, and the niche travel communities AI engines cite.',
 },
 {
  id: 'faq-timeline-roi',
  q: 'How long does hospitality GEO take, and how do you measure results?',
  a: 'The first measured read comes at the day 61 to 90 rerun, against the day 1 to 30 baseline, and we do not promise a date or placement. We report mentions, citations, recommendations and fact accuracy separately by engine, with Search Console data, GA4 AI referrals and direct inquiries. See [pricing](/pricing) and our [GEO and AEO pricing guide](/journal/geo-aeo-pricing).',
 },
];

// Section 14: Next step
export const CHIP_NEXT = '14 · Next step';
export const H2_NEXT = 'How can you see what AI answers say about your hotel or travel brand?';
export const NEXT_LEAD = 'Book a call to see what AI answers say about your hotel or travel brand. Nakama Growth walks through your traveler prompts, properties and OTA listings, showing which engines name you, which cite Booking.com, MakeMyTrip or Tripadvisor instead, and which facts are wrong.';

// Related nav & Chapter rail
export const RELATED_LABEL = 'Related';
export const RELATED = [
 {label: 'GEO services', href: '/services/geo'},
 {label: 'AEO services', href: '/services/aeo'},
 {label: 'AI visibility audit', href: '/services/ai-visibility-audit'},
 {label: 'YouTube marketing', href: '/services/youtube'},
 {label: 'Reddit marketing', href: '/services/reddit'},
 {label: 'Digital PR services', href: '/services/digital-pr'},
 {label: 'Pricing', href: '/pricing'},
 {label: 'GEO and AEO pricing guide', href: '/journal/geo-aeo-pricing'},
 {label: 'GEO for EdTech brands', href: '/industries/edtech'},
 {label: 'GEO for ecommerce brands', href: '/industries/ecommerce'},
 {label: 'AEO for real estate brokerages', href: '/industries/real-estate'},
 {label: 'GEO for healthcare brands', href: '/industries/healthcare'},
 {label: 'See all industries', href: '/industries'},
] as const;

export const RAIL = [
 {id: 'th-top', label: 'Top'},
 {id: 'proof', label: 'Proof'},
 {id: 'what-it-is', label: 'What it is'},
 {id: 'how-ai-search-works', label: 'AI search'},
 {id: 'otas-direct', label: 'OTAs'},
 {id: 'who', label: 'Who'},
 {id: 'framework', label: 'The Map'},
 {id: 'services', label: 'Services'},
 {id: 'rules', label: 'Our rules'},
 {id: 'prompts', label: 'Prompts'},
 {id: 'first-90-days', label: '90 days'},
 {id: 'fit', label: 'Fit'},
 {id: 'faq', label: 'FAQ'},
 {id: 'book', label: 'Book a call'},
] as const;
