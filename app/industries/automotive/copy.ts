/**
 * /industries/automotive · copy SoT DRAFT-v8.md, ship block only, rendered verbatim.
 * Design: Sozo DIR v1.0, Gohan mocks, Kaimen UI spec. Handoff overrides win:
 * no card captions, live logo strip, v8 strings, no hero form, Map link to /pricing#quote.
 * Nakama Growth. No em or en dashes.
 *
 * Live. PREVIEW false: index, follow. In the sitemap, llms.txt, corePages, the header
 * Industries menu and the /industries hub. Footer unchanged (hub only).
 */
export const PREVIEW = false;

export const SLUG = '/industries/automotive';
export const TITLE = 'GEO Agency for Car Dealerships | Nakama Growth';
export const META = 'Nakama Growth is a GEO and AEO agency for car dealerships that gets dealers and dealer groups cited in ChatGPT, Google AI Overviews, AI Mode and Perplexity.';
export const SERVICE_NAME = 'Automotive GEO';
export const SERVICE_TYPE = 'GEO for car dealerships';
export const BREADCRUMB = 'Automotive';
export const AUDIENCE = 'Car dealer groups and single-rooftop car dealerships, including franchise and independent dealers';
/** Ship time (ISO, +05:30). Refresh this one constant to the real ship time before merge. */
export const GO_LIVE_DATE = '2026-11-30T18:14:00+05:30';
/** Bump on any later content edit so WebPage dateModified moves with the sitemap lastmod. */
export const MODIFIED_DATE = GO_LIVE_DATE;

export const CTA_PRIMARY = 'Book a call';
export const CTA_PRIMARY_HREF = '/pricing#quote';
export const CTA_SECONDARY = 'AI visibility audit';
export const CTA_SECONDARY_HREF = '/services/ai-visibility-audit';

/* Hero */
export const EYEBROW = 'Automotive';
export const H1 = 'GEO Agency for Car Dealerships';
export const SUBLINE = 'Get your dealership cited in ChatGPT, Google AI Overviews, AI Mode and Perplexity.';
export const LEAD = 'Nakama Growth is a GEO agency for car dealerships. We fix the listings, pages and sources AI answers read, so buyers who ask which dealer to visit get pointed to the right rooftop.';

export const HERO_PROMPT_LABEL = 'Prompt';
export const HERO_PROMPT = 'Best Honda dealer near Plano for a certified pre-owned CR-V';
export const HERO_ANSWER_LABEL = 'Answer';
export const HERO_ROWS = [
 {name: 'Your dealership', state: 'Named', mute: false},
 {name: 'Competing dealer', state: 'Named', mute: true},
] as const;
/** Decorative rooftop stack. CSS attr() only, never rendered as text. */
export const HERO_TAG = 'RT-01 · Plano';
export const HERO_BACK_TAGS = ['RT-02 · Frisco', 'RT-03 · Allen'] as const;

/* Logo strip. Same heading and logo set as the live industry pages. Not forked. */
export {PROOF_LABEL as LOGOS_LABEL, PROOF_LOGOS as LOGOS} from '../fintech/copy';

/* 03 Definition */
export const CHIP_DEF = '03 · Definition';
export const H2_DEF = 'What is GEO for car dealerships?';
export const DEF_P1 = 'Generative engine optimization for car dealers, or GEO, is the work of making a dealership, its rooftops and its departments easy for AI answer engines to name, cite and recommend on car-buying and service prompts. It covers listings, readable inventory facts, answer pages, third-party mentions and repeat prompt runs. It does not promise leads, units sold or a set answer position.';
export const DEF_P2 = 'An automotive GEO agency runs this as one program, whether you call it AEO for car dealerships, AI SEO for car dealerships or car dealership AI visibility.';
export const COVERS_H = 'Covers';
export const COVERS = [
 'Rooftop and department entities',
 'Business Profiles and ChatGPT business listings',
 'Inventory, price and hours facts in readable text',
 'Trade-in, financing, service and model answer pages',
 'Third-party mentions, such as local press',
 'Repeat prompt runs, by engine and by rooftop',
] as const;
export const DMS_NOTE = 'We never need DMS access, customer records or credit applications.';
export const H3_DIFF = 'How is GEO different from dealership SEO?';
export const DIFF_LEAD = 'Dealership SEO works on rankings and clicks in search results. GEO works on whether an AI answer names your store, sends the buyer to the right rooftop, and repeats your hours, brands and inventory the way your own pages state them. Rankings still matter.';
export const DIFF_HEADS = ['Area', 'Dealership SEO', 'GEO for car dealerships'] as const;
export const DIFF_ROWS: readonly (readonly [string, string, string])[] = [
 ['What it works on', 'Rankings and clicks in search results', 'Whether AI answers name your dealership and send buyers to the right rooftop'],
 ['Which facts it gets right', 'Pages in search results', 'Rooftop, department, brand, hours, inventory and review facts, as your pages and listings state them'],
 ['How it is measured', 'Rankings and clicks', 'Mentions, citations, recommendations and fact accuracy, by engine and rooftop'],
];

/* 04 Listing rules. Anchor stays #listing-rules. */
export const CHIP_LISTINGS = '04 · Listing rules';
export const H2_LISTINGS = 'How do car dealerships show up in ChatGPT?';
export const LISTINGS_P1 = 'A car dealership shows up in ChatGPT when the sources it can read agree on the store\'s name, rooftops, departments, hours and inventory. In practice, ChatGPT for car dealerships comes down to readable facts on your own site, a claimed business listing where your rooftop is eligible, and the same facts on every listing that mentions you.';
export const LISTINGS_P2 = 'Two platform rule sets shape how each rooftop is listed. Google tells site owners to keep Business Profile information current for its AI features, and OpenAI says ChatGPT may use claimed listing details.';
export const LISTING_CARDS: readonly (readonly [string, string, string])[] = [
 ['1', 'Google Business Profiles, by rooftop and department', 'Google\'s auto dealer guide allows a store profile plus department profiles such as sales, service and parts. Only new-car dealers can add a profile per brand. Main hours are car sales hours.'],
 ['2', 'Businesses in ChatGPT', 'OpenAI launched Businesses in ChatGPT in beta on 10 November 2026. Local stores can currently claim only an existing US listing, and OpenAI says claiming does not change visibility or guarantee placement.'],
];

/* 05 Who */
export const CHIP_WHO = '05 · Who we work with';
export const H2_WHO = 'Who do we work with in automotive?';
export const WHO_LEAD = 'Nakama Growth works with car dealer groups and single-rooftop dealerships, both franchise new-car and independent used-car, whose buyers ask AI tools which dealer to visit, who has a model in stock and where to get a car serviced. We work with dealer principals, general managers and group marketing leads, with prompt sets built for each store\'s market.';
export const SEGMENTS: readonly (readonly [string, string, string])[] = [
 ['Multi-rooftop dealer groups', '"Which [brand] dealers are near [city]?"', 'Each rooftop ties to the right city, brands, departments and hours, reported by rooftop'],
 ['Single-rooftop dealers', '"Is [dealership] open on Sunday for service?"', 'Store, department and hours facts match on every listing'],
 ['Franchise new-car dealers', '"Who has the [model] in stock near [city]?"', 'Brand profiles, new inventory and model pages agree'],
 ['Independent used-car dealers', '"Best used car dealer in [city] with good reviews"', 'Inventory, pricing and review facts stay current'],
];

/* 06 Map */
export const CHIP_MAP = '06 · Framework';
export const H2_MAP = 'What is the Dealership AI Visibility Map?';
export const MAP_LEAD = 'The Dealership AI Visibility Map is the six-step framework Nakama Growth uses for dealership work. A cited page can still leave the recommendation to another dealer, so the Map counts citations and recommendations separately. It is our house label, not an industry score or ranking index.';
export const MAP_STEPS: readonly (readonly [string, string, string])[] = [
 ['01', 'Entity', 'Keep the dealership and group names consistent on your site, profiles and listings.'],
 ['02', 'Rooftops and departments', 'One correct profile per rooftop, department and eligible brand (new-car dealers only).'],
 ['03', 'Inventory and pricing', 'Show vehicles and prices as readable text in the page\'s HTML; a 2024 Vercel and MERJ study found OpenAI\'s and Perplexity\'s crawlers did not run JavaScript.'],
 ['04', 'Answer pages', 'Write trade-in, financing, service and model pages that open with a clear answer.'],
 ['05', 'Third-party mentions', 'Earn mentions in local press, Reddit and YouTube where relevant.'],
 ['06', 'Measure', 'Track mentions, citations, recommendations and fact accuracy (rooftop, hours, brands, inventory and price) as separate numbers, by rooftop and engine.'],
];
export const MAP_CHIPS = ['Mentions', 'Citations', 'Recommendations', 'Fact accuracy'] as const;
export const MAP_CTA = 'Book a call →';

/* 07 Services */
export const CHIP_SVC = '07 · Services';
export const H2_SVC = 'How do GEO and AEO for car dealerships work together?';
export const SVC_LEAD = 'Answer engine optimization sits in the same program as GEO, not as a separate add-on. Nakama Growth runs GEO and AEO for car dealers so AI answers can name, cite and recommend the right rooftop. Method detail stays on the GEO, AEO and audit pages.';
export const SERVICES: readonly (readonly [string, string, string])[] = [
 ['GEO', '/services/geo', 'Get named in AI answers through the sources engines trust.'],
 ['AEO', '/services/aeo', 'Make your pages the clearest answer to real buyer and service questions.'],
 ['AI visibility audit', '/services/ai-visibility-audit', 'See how AI answers describe your dealership and each rooftop.'],
];

/* 08 Process */
export const CHIP_RULES = '08 · Process';
export const H2_RULES = 'How do we keep dealership listings accurate and reviews honest?';
export const RULES_LEAD = 'Nakama Growth treats listing accuracy and reviews as a process, not a badge. We do not certify your store or guarantee eligibility on any platform. Your team keeps final sign off.';
export const RULES: readonly (readonly [string, string, string])[] = [
 ['01', 'Listing match.', 'Store, department, brand, hours and phone facts should agree across your site and every listing.'],
 ['02', 'Real reviews.', 'We work with genuine reviews. We do not create fake, paid or gated reviews.'],
 ['03', 'Substantiated claims.', 'Price, incentive and award claims need a source you can stand behind before they go live.'],
 ['04', 'Your approval.', 'Your team approves listing, page and claim changes before they publish. We do not silently overwrite live pages.'],
];

/* 09 Prompts */
export const CHIP_PROMPTS = '09 · Prompts';
export const H2_PROMPTS = 'Which car dealership prompts do we track?';
export const PROMPTS_LEAD = 'We check car dealership AI visibility with the questions your buyers actually type into AI tools, run repeatedly across engines and logged with dates and locations.';
export const PROMPTS = [
 '"Best Honda dealer near Plano for a certified pre-owned CR-V"',
 '"Which Toyota dealers near Phoenix have a RAV4 Hybrid in stock?"',
 '"Where can I get an oil change on a Saturday near Naperville?"',
 '"Is [dealership] a good place to trade in my car?"',
] as const;
export const CARD_PROMPT_LABEL = 'Prompt';
export const CARD_PROMPT = 'Which Toyota dealers near Phoenix have a RAV4 Hybrid in stock?';
export const CARD_ROOF_LABEL = 'Rooftop';
export const CARD_ROOF = 'Your dealership';
export const CARD_ENG_H = ['Engine', 'State'] as const;
export const CARD_ENGINES: readonly (readonly [string, string])[] = [
 ['ChatGPT', 'Mentioned'],
 ['Perplexity', 'Cited'],
 ['Google AI Overviews', 'Recommended'],
];
export const CARD_TAG = 'RT-02 · Phoenix';

/* 10 First 90 days */
export const CHIP_90 = '10 · First 90 days';
export const H2_90 = 'What happens in your first 90 days with Nakama Growth?';
export const BIG_90 = '90 days';
export const PHASES: readonly (readonly [string, string, string])[] = [
 ['DAYS 1 TO 30', 'Audit', 'prompt set per rooftop and market, engine baseline, sampled answers, listing check, source map, prioritized gaps and roadmap'],
 ['DAYS 31 TO 60', 'Implement', 'listing and profile fixes, readable inventory, trade-in, finance and service answer pages, first third-party placements, your approval'],
 ['DAYS 61 TO 90', 'Measure', 'repeat runs; report mentions / citations / recommendations / fact accuracy separately'],
];

/* 11 Fit */
export const CHIP_FIT = '11 · Fit';
export const H2_FIT = 'Is Nakama Growth the right fit for your dealership?';
export const FIT_LEAD = 'Nakama Growth is the right fit when you want AI answers to name the right store, and your team can keep rooftop, department, hours and inventory facts accurate.';
export const FIT_YES_H = 'A good fit';
export const FIT_YES = [
 'Multi-store groups that want every rooftop named correctly in AI answers, reported by store',
 'Franchise and independent dealers whose buyers ask AI tools which dealer to visit',
 'Teams willing to keep hours, departments, inventory and prices accurate across the site and listings',
] as const;
export const FIT_NO_H = 'Not a fit';
export const FIT_NO = [
 'Buyers who want a guaranteed ChatGPT mention, a lead count or units sold from AI answers',
 'Anyone who wants reviews bought, written or gated',
 'Paid search, ads, website rebuilds or feed-only work with no AI answer layer',
] as const;

/* 12 FAQ. Cost open by default. Visible text and FAQPage JSON-LD both read from this array. */
export const CHIP_FAQ = '12 · FAQ';
export const H2_FAQ = 'FAQ about hiring a GEO agency for car dealerships';
export type Faq = {id: string; q: string; a: string; href?: string; linkLabel?: string};
export const FAQ: readonly Faq[] = [
 {id: 'faq-cost', q: 'How much does a GEO agency for car dealerships cost?', a: 'One plan, everything included, no tiers or add-ons. After a 15-minute pricing call, we send a written proposal within two business days, and the minimum commitment is three months. See pricing.', href: '/pricing', linkLabel: 'pricing'},
 {id: 'faq-guarantee', q: 'Can you guarantee ChatGPT will recommend our dealership?', a: 'No. No agency can guarantee that ChatGPT or any other AI answer will name or recommend a dealership, and OpenAI says claiming a business listing does not guarantee placement either.'},
 {id: 'faq-timeline', q: 'How long before we see movement in AI answers?', a: 'The first measured read comes at the day 61 to 90 rerun, compared with the day 1 to 30 baseline. Movement can follow once listing fixes are live. We do not promise a date.'},
 {id: 'faq-wrong-hours', q: 'Why does an AI answer show the wrong hours or rooftop for our dealership?', a: 'Usually because your listings disagree, for example a duplicate profile or department hours on the main profile. See the Google Business Profile rules above. We then fix or flag each mismatch.', href: '#listing-rules', linkLabel: 'See the Google Business Profile rules above.'},
 {id: 'faq-claim-chatgpt', q: 'Should we claim our dealership in ChatGPT?', a: 'If your rooftop is an eligible US listing, yes. OpenAI says claiming does not change visibility and ChatGPT can still use other sources. Our ChatGPT Business Hub guide covers the steps.', href: '/journal/chatgpt-business-hub', linkLabel: 'ChatGPT Business Hub guide'},
 {id: 'faq-provider-oem', q: 'Can you work with our website provider and manufacturer program?', a: 'Yes. If your site is run by a platform provider or follows manufacturer program rules, we work within those rules and send a fix list for the parts your provider controls.'},
 {id: 'faq-engines', q: 'Which AI engines do you cover?', a: 'Typical coverage includes ChatGPT, Perplexity, Gemini, Google AI Overviews and Google AI Mode. Every report names the engines and dates checked.'},
 {id: 'faq-markets', q: 'Which markets do you work in?', a: 'Nakama Growth can work with car dealerships that publish for buyers in the US, UK and EU, the Middle East, APAC, and India. We match listing and disclosure rules to each market.'},
];

/* 13 Next step */
export const CHIP_NEXT = '13 · Next step';
export const H2_NEXT = 'How can you see what AI answers say about your dealership?';
export const NEXT_LEAD = 'Book a call and we will walk through your buyer prompts, engines and rooftops.';
export const RELATED_LABEL = 'Related';
export const RELATED = [
 {label: 'GEO services', href: '/services/geo'},
 {label: 'AEO services', href: '/services/aeo'},
 {label: 'AI visibility audit', href: '/services/ai-visibility-audit'},
 {label: 'Pricing', href: '/pricing'},
 {label: 'GEO and AEO pricing guide', href: '/journal/geo-aeo-pricing'},
 {label: 'GEO for law firms', href: '/industries/law-firms'},
 {label: 'AEO for real estate brokerages', href: '/industries/real-estate'},
 {label: 'GEO for ecommerce brands', href: '/industries/ecommerce'},
 {label: 'GEO for healthcare brands', href: '/industries/healthcare'},
 {label: 'GEO for fintech brands', href: '/industries/fintech'},
 {label: 'GEO and AEO for manufacturing', href: '/industries/manufacturing'},
 {label: 'See all industries', href: '/industries'},
] as const;

/** Chapter rail. Hidden at 1100 and below. Ids match the sections. */
export const RAIL = [
 ['au-top', 'Top'],
 ['proof', 'Proof'],
 ['what-it-is', 'What it is'],
 ['listing-rules', 'Listings'],
 ['who', 'Who'],
 ['map', 'The Map'],
 ['services', 'Services'],
 ['rules', 'Our rules'],
 ['prompts', 'Prompts'],
 ['first-90-days', '90 days'],
 ['fit', 'Fit'],
 ['faq', 'FAQ'],
 ['book', 'Book a call'],
] as const;
