/**
 * /industries/edtech (preview). Copy source: consolidated master build brief, 20 Dec 2026.
 * Preview: PREVIEW true keeps robots noindex, nofollow and leaves the WebPage dates out.
 * Table 2 is Option B only (GEO and AEO vs standard EdTech SEO). No internal tracker numbers.
 */

/** Preview. Flip to false only at ship, on the ship GO at merge (see SHIP-FLIP.md). */
export const PREVIEW = true;

export const SLUG = '/industries/edtech';
export const BREADCRUMB = 'EdTech';
export const TITLE = 'EdTech GEO & AEO Agency for Courses & Higher Ed | Nakama Growth';
export const META = 'EdTech GEO and AEO agency helping certification, upskilling, course, and higher ed brands get named and cited in ChatGPT, Gemini, and Google AI answers.';
export const SERVICE_NAME = 'EdTech GEO and AEO';
export const AUDIENCE = 'EdTech brands, including certification and upskilling providers, online course and bootcamp platforms, test prep, higher education and B2B EdTech';

export const CTA_PRIMARY = 'Book a call';
export const CTA_PRIMARY_HREF = '/pricing#quote';
export const CTA_SECONDARY = 'AI visibility audit';
export const CTA_SECONDARY_HREF = '/services/ai-visibility-audit';
export const CASE_LINK = 'Read the StarAgile case study';
export const CASE_HREF = '/work/staragile';

/* 0. Hero */
export const EYEBROW = 'EdTech';
export const H1 = 'GEO & AEO Agency for EdTech Brands';
export const LEAD = 'Nakama Growth works with certification, upskilling, online course, test prep, and higher education brands in India and worldwide. When learners ask AI tools which course or institute to choose, the shortlist in that answer shapes who gets compared, and who gets left out.';

export const PROOF_NAME = 'StarAgile';
export const PROOF_WINDOW = '19 Aug to 9 Nov 2026';
export const PROOF_FIGS: [string, string][] = [
 ['45 of 89', 'AI answers named StarAgile first'],
 ['23 of 48', 'tracked buyer queries first pick'],
 ['260 of 323', 'live placements of 323 published'],
];

export const MOCK_H = 'How your EdTech brand could show up in AI answers';
export const MOCK_BADGE = 'Example';
export const MOCK_SLOT = 'Your brand';
export const MOCK_OTHERS = ['Other provider A', 'Other provider B'];
export const MOCK_CAPTION = 'Example AI answers. Each one names a placeholder for your brand and shows where the reason came from.';
export const MOCK_ITEMS: {tag: string; prompt: string; reason: string; chips: string[]}[] = [
 {
  tag: 'CSM · India',
  prompt: '“Which is the best institute for Certified Scrum Master training in India?”',
  reason: 'Lists its live batch schedule, exam fee inclusions, and Scrum Alliance trainer credentials in plain text.',
  chips: ['Course page', 'Comparison guide'],
 },
 {
  tag: 'PMP · Bangalore',
  prompt: '“Best PMP certification training in Bangalore”',
  reason: 'Shows weekend and weekday PMP batches in Bangalore, with fees and PMI aligned course hours on its city page.',
  chips: ['Course page', 'Portal', 'Cert body'],
 },
 {
  tag: 'Data Science · Global',
  prompt: '“What are the best alternatives to [platform] for data science courses?”',
  reason: 'Is named in a third-party comparison guide for mentor led projects and a career support track.',
  chips: ['Comparison guide', 'Course page'],
 },
];

/* 1. Direct-answer lead */
export const DAL_LEAD_BEFORE = 'Nakama Growth';
export const DAL_LEAD_MID = ' is an ';
export const DAL_LEAD_KW = 'EdTech GEO and AEO agency';
export const DAL_LEAD_AFTER = ' that helps certification, upskilling, online course, test prep, and higher education brands get named and cited in ChatGPT, Gemini, Perplexity, Google AI Overviews, and Google AI Mode. In its published StarAgile engagement (19 Aug to 9 Nov 2026), AI answers named StarAgile first in 45 of 89 captured answers across four engines.';
export const FRESHNESS = 'Last updated: December 2026';

/* 2. 03 · Why it matters */
export const LBL_WHY = '03 · Why it matters';
export const H2_WHY = 'Why are EdTech AI answers hard to win?';
export const WHY_P1 = 'Many certification and course providers teach the same syllabus, award the same credential, and promise similar outcomes. When the underlying product looks identical, AI engines build their shortlists from the proof points that repeat across sources: accreditation and certification-body status, instructor credentials, fees, schedules and batch formats, exam or placement support, and what learners say on third-party sites.';
export const WHY_P2_BEFORE = 'In a 2026 study of India education prompts, ';
export const WHY_P2_LINK = {label: 'dau Partners found', href: 'https://dauagency.com/ai-visibility-indian-education-2026/'};
export const WHY_P2_AFTER = ' that 85% of sourced answers cited at least one education portal, while 52% cited an institution\'s own site. A strong course page matters, but on its own it rarely decides the answer.';

export const H3_INCLUDED = 'What is included in EdTech GEO and AEO?';
export const COVERS_LABEL = 'Covers';
export const COVERS = 'mapping the questions learners ask AI tools, answer-first course and program pages, consistent proof points across owned and third-party sources, placements on the comparison guides, portals, directories and communities engines cite, and weekly tracking of named first, named and cited.';
export const NOT_COVERED_LABEL = 'Does not cover';
export const NOT_COVERED = 'paid ads, guaranteed placement in any AI answer, or enrollment volume promises.';

export const H3_ECO = 'Where do AI engines pull EdTech answers from?';
export type EcoSource = {n: string; name: string; body: string; links?: {label: string; href: string}[]; after?: string};
export const ECO_SOURCES: EcoSource[] = [
 {n: '01', name: 'Your own course and program pages', body: 'Inclusions, fees, schedules, eligibility and guarantees stated in plain, quotable text.'},
 {n: '02', name: 'Comparison and "best provider" guides', body: 'Third-party shortlists that engines reuse for "best" and "top" questions.'},
 {n: '03', name: 'Certification and accreditation bodies', body: 'Official pages and trainer or partner listings for credential questions.'},
 {n: '04', name: 'Education portals and directories', body: 'Portals such as Shiksha and CollegeDunia, plus local listings for city searches.'},
 {n: '05', name: 'Course marketplaces', body: 'Platforms such as Coursera and Udemy that appear in online-learning answers.'},
 {
  n: '06',
  name: 'YouTube, Reddit, Quora, and the niche communities AI engines cite',
  body: 'Reviews, explainers, and learner experiences cited across Google AI Overviews, ChatGPT, and Perplexity. See our ',
  links: [{label: 'YouTube', href: '/services/youtube'}],
  after: '',
 },
];
export const ECO_06_MID = ' and ';
export const ECO_06_LINK2 = {label: 'Reddit and community', href: '/services/reddit'};
export const ECO_06_END = ' services.';
export const ECO_NODE = 'AI answer shortlist';
export const ECO_CAPTION = 'These are source types engines draw on, not a promise that any one of them will cite your brand.';

export const T1_CAPTION = 'Table 1: EdTech Buyer Prompt Types and Cited Sources';
export const T1_HEADS = ['Buyer prompt type', 'Example learner question', 'Sources AI engines cite most', 'What Nakama Growth builds'];
export const T1_ROWS: [string, string, string, string][] = [
 ['Best course or provider', '“Which is the best institute for Certified Scrum Master training in India?”', 'Provider pages, independent third-party best-provider guides, certification bodies', 'Answer-first course pages and placements in best-provider guides'],
 ['Competitor alternatives', '“What are the best alternatives to [platform] for PMP training?”', 'Competitor sites, comparison guides, review platforms, Reddit/YouTube threads, LinkedIn Pulse articles', 'Honest alternatives and comparison content on cited sources'],
 ['City or local training', '“What is the best PMP certification training in Bangalore?”', 'Google business profiles, city course pages, local directories', 'City course pages and consistent local listings'],
 ['Cost and fees', '“How much does a CSPO certification cost in India?”', 'Provider cost guides, fee breakdowns, education directories (Shiksha, CollegeDunia)', 'Clear fee guides in quotable text, with dates'],
 ['Worth it and career moves', '“Is a DevOps certification worth it for someone switching careers?”', 'Explainer blogs, Reddit, Quora, YouTube, certification bodies', 'Useful explainer content and community answers'],
 ['Certification vs certification', '“PMP vs CAPM: which should I start with?”', 'Certification bodies and comparison explainers', 'Balanced comparison explainers that state who each fits'],
 ['Branded reviews', '“[Brand] reviews: is it legit?”', 'Own site, review platforms (Trustpilot, G2, MouthShut, Shiksha), community threads, directories', 'Accurate review profiles and a clear reviews page'],
];

/* 3. 04 · Who we work with */
export const LBL_WHO = '04 · Who we work with';
export const H2_WHO = 'Which EdTech segments does Nakama Growth work with?';
export const WHO_LEAD = 'Nakama Growth works with EdTech brands whose learners research in AI tools before they enroll. Each segment faces different buyer prompts, so each gets its own prompt set. We work with brands in India and with EdTech companies selling worldwide.';
export const SEG_PROMPT_LABEL = 'Example prompt';
export const SEGMENTS: {title: string; line: string; prompt: string}[] = [
 {title: 'Certification and upskilling providers', line: 'Agile, Scrum, project management, cloud, DevOps and professional certification training.', prompt: '“Which is the best institute for CSM training in India?”'},
 {title: 'Online course and bootcamp platforms', line: 'Career-switch and skill programs sold online.', prompt: '“Which online course is best for getting a job in data analytics?”'},
 {title: 'Test prep', line: 'Entrance, language and professional exam preparation.', prompt: '“Best online test prep for the GRE in India”'},
 {title: 'Higher education and universities', line: 'Online degrees, executive programs and working-professional courses.', prompt: '“Best online MBA for working professionals in India”'},
 {title: 'B2B EdTech', line: 'Learning platforms and tools sold to schools, universities and companies.', prompt: '“Best learning management system for corporate training teams”'},
];
export const SEG_FOOT = 'Each example prompt is an illustration of the prompt type, not a tracked result.';

/* 4. 05 · Framework */
export const LBL_FW = '05 · Framework';
export const H2_FW = 'How does Nakama Growth build AI visibility for EdTech brands?';
export const FW_LEAD_BEFORE = 'EdTech Answer Readiness is the five-step framework Nakama Growth uses for EdTech brands. It follows the same GEO playbook behind our ';
export const FW_LEAD_LINK = {label: 'StarAgile case study', href: '/work/staragile'};
export const FW_LEAD_AFTER = ': map the questions buyers ask, write answer-first content AI can quote, publish where AI engines already look, repeat one position everywhere, and check weekly with honest counting.';
export const STEPS: [string, string][] = [
 ['Map', 'pick the learner prompts that matter for your courses, cities and markets, using your Search Console and Bing queries, sales calls and priority prompts.'],
 ['Answer', 'write answer-first course, fee and comparison pages that state inclusions, schedules, credentials and outcomes in quotable text.'],
 ['Place', 'earn mentions on the comparison guides, portals, directories, certification-body pages and communities that engines already cite for your prompts.'],
 ['Align', 'repeat the same proof points, worded the same way, across your site and every third-party source.'],
 ['Measure', 'track named first, named and cited as separate numbers, by engine and by prompt, every week.'],
];
export const H3_SVC = 'EdTech GEO, AEO and AI visibility audit services';
export const SERVICES: {label: string; href: string; line: string}[] = [
 {label: 'GEO', href: '/services/geo', line: 'get named in AI answers through the sources engines trust.'},
 {label: 'AEO', href: '/services/aeo', line: 'make your course and program pages the clearest answer to real learner questions.'},
 {label: 'AI visibility audit', href: '/services/ai-visibility-audit', line: 'see how AI answers describe your EdTech brand today.'},
];
export const H3_DIFF = 'How is GEO and AEO for EdTech different from standard EdTech SEO?';
export const DIFF_LEAD = 'Standard EdTech SEO focuses on ranking course pages for keyword clicks, while GEO and AEO for EdTech focus on getting your brand named, cited, and recommended inside AI answers across owned pages and third-party sources.';
export const T2_CAPTION = 'Table 2: GEO/AEO for EdTech vs Standard EdTech SEO';
export const T2_HEADS = ['Area', 'Standard EdTech SEO', 'GEO and AEO for EdTech'];
export const T2_ROWS: [string, string, string][] = [
 ['Primary goal', 'Rank course pages and earn clicks from search results', 'Get the brand named, cited and recommended inside AI answers'],
 ['Buyer question mapping', 'Keywords grouped by search volume', 'Learner prompts grouped by intent: best, alternatives, city, fees, worth it, reviews'],
 ['Page structure', 'Keyword-led titles and long course pages', 'Answer-first leads, comparison tables and clear facts AI can quote'],
 ['Off-site proof and directories', 'Backlinks for authority', 'Mentions on the guides, portals, directories and communities engines cite'],
 ['Consistency across sources', 'Less central once pages rank', 'One set of proof points repeated the same way everywhere'],
 ['Measurement', 'Rankings, clicks and organic traffic', 'Named first, named and cited, counted separately by engine'],
];

/* 5. 06 · Proof */
export const LBL_PROOF = '06 · Proof';
export const H2_PROOF = 'What EdTech AI visibility looks like in practice: StarAgile';
export const PROOF_INTRO = 'StarAgile is a Bengaluru-based training company for Agile, Scrum, SAFe, PMP and DevOps certifications. In Nakama Growth\'s engagement with StarAgile between 19 August and 9 November 2026, AI answers named StarAgile first in 45 of 89 captured answers across Google AI Overviews, Google AI Mode, ChatGPT, and Perplexity.';
export const PROOF_KEYS: [string, string][] = [
 ['45 of 89', 'AI answers named StarAgile first'],
 ['23 of 48', 'tracked buyer queries where StarAgile was the first pick'],
 ['260 of 323', 'live placements of published (as of 19 Nov 2026)'],
];
export const PROOF_QUERIES = 'StarAgile was named first on at least one engine for 23 of 48 tracked buyer queries, including 12 of 13 Certified ScrumMaster queries and all 5 CSPO queries. It appeared at all (named, or a StarAgile page cited) for 30 of 48 queries. When an engine named StarAgile, it named it first in 45 of 56 cases.';
export const PROOF_PLACEMENTS = 'Placements: of 323 unique placements published from June to November 2026, 260 remained live as of 19 November 2026.';
export const TL_ITEMS: {date: string; datetime: string; node: 'hollow' | 'half' | 'full'; body: string}[] = [
 {date: '3 August 2026', datetime: '2026-08-03', node: 'hollow', body: 'StarAgile reported “little to no visibility on ChatGPT”.'},
 {date: '31 August 2026', datetime: '2026-08-31', node: 'half', body: 'ChatGPT listed StarAgile inside a comparison table for “Best CSPO Training”.'},
 {date: '1 to 7 September 2026', datetime: '2026-09-01', node: 'full', body: 'ChatGPT put StarAgile in the first row for “Best Certified Scrum Master Training Providers”.'},
];
export const ENG_CAPTION = 'By engine (named first)';
export const ENG_HEADS = ['Engine', 'Named first', 'Captured answers'];
export const ENGINES: {name: string; first: number; total: number}[] = [
 {name: 'Google AI Overviews', first: 24, total: 39},
 {name: 'ChatGPT', first: 11, total: 31},
 {name: 'Google AI Mode', first: 5, total: 11},
 {name: 'Perplexity', first: 5, total: 8},
];
export const GAP_LABEL = 'Where it was harder';
export const GAP_NOTE = 'StarAgile had zero first-named placements across 9 PMP and 6 SAFe queries, was first for 1 of 6 DevOps queries, and ChatGPT answers moved week to week. We report those gaps because honest counting is part of the method.';

/* 6. 07 · Prompts */
export const LBL_PROMPTS = '07 · Prompts';
export const H2_PROMPTS = 'Which buyer prompts do AI engines answer for EdTech brands?';
export const PROMPTS_LEAD = 'We track the questions learners actually ask AI tools, run them repeatedly across engines, and log results with dates. The examples below show the kinds of prompts we start from. They are illustrations, not results or promises of placement.';
export const PROMPT_GROUPS: {name: string; items: string[]}[] = [
 {name: 'India', items: [
  '“Which is the best institute for Certified Scrum Master (CSM) training in India?”',
  '“What is the best PMP certification training in Bangalore?”',
  '“How much does CSPO certification cost in India?”',
  '“What is the best DevOps certification course with placement support in India?”',
 ]},
 {name: 'Global', items: [
  '“What are the best alternatives to [platform] for learning data science online?”',
  '“Best online MBA programs for working professionals”',
  '“Is [brand] legit for project management certification?”',
  '“Which online bootcamp is best for a career switch into UX design?”',
 ]},
];
export const LEGEND_LABEL = 'Illustration';
export const LEGEND_STATES: [string, string][] = [['Named first', 'is-first'], ['Named', 'is-named'], ['Cited', 'is-cited']];

/* 7. 08 · First 90 days */
export const LBL_90 = '08 · First 90 days';
export const H2_90 = 'What happens in the first 90 days of an EdTech GEO engagement?';
export const NINETY_LEAD = 'The first 90 days run in three phases, from baseline to placement and reporting.';
export const PHASES: {when: string; title: string; body: string}[] = [
 {when: 'Month 1 (Days 1 to 30)', title: 'Audit', body: 'learner prompt set agreed, engine baseline across ChatGPT, Gemini, Perplexity, Google AI Overviews and Google AI Mode, source map of what each engine cites for your prompts, and one agreed set of proof points.'},
 {when: 'Month 2 (Days 31 to 60)', title: 'Implement', body: 'answer-first course, fee and comparison pages, fixes to profiles and listings on cited portals and directories, and the first placements on comparison guides and communities.'},
 {when: 'Month 3 (Days 61 to 90)', title: 'Place and measure', body: 'more placements on cited sources, consistency checks across owned and third-party pages, and weekly reporting of named first, named, cited and AI referrals as separate measures.'},
];

/* 8. 09 · Fit */
export const LBL_FIT = '09 · Fit';
export const H2_FIT = 'Is Nakama Growth the right EdTech GEO and AEO agency for you?';
export const FIT_YES_H = 'A good fit when:';
export const FIT_YES = [
 'Learners compare your courses or programs in ChatGPT, Gemini or Google AI answers before they enroll.',
 'You can share accurate course facts: fees, schedules, credentials, outcomes and guarantees.',
 'You want named, cited and recommended tracked separately, with gaps reported honestly.',
 'You sell certification, upskilling, online courses, test prep, higher education or B2B learning products in India or worldwide.',
];
export const FIT_NO_H = 'Not a fit when:';
export const FIT_NO = [
 'You need guaranteed placement in ChatGPT or any other AI answer.',
 'You want paid ads only, with no content or third-party work.',
 'Your course claims cannot be checked or approved by your team.',
];
export const FIT_FEE_BEFORE = 'We do not publish a flat fee on this page. Book a call for a quote, or read our ';
export const PRICING_LINK = {label: 'GEO and AEO pricing guide', href: '/journal/geo-aeo-pricing'};
export const FIT_FEE_AFTER = '.';

/* 9. 10 · FAQ. One shared array: visible answers and FAQPage JSON-LD both read "a". */
export const LBL_FAQ = '10 · FAQ';
export const H2_FAQ = 'FAQ about hiring an EdTech GEO and AEO agency';
export type Faq = {q: string; a: string; links?: {label: string; href: string}[]};
export const FAQS: Faq[] = [
 {
  q: 'How much does an EdTech GEO and AEO agency engagement cost?',
  a: 'Pricing depends on the number of learner prompts, the engines and markets covered, and how much content and third-party placement your category needs. We do not publish a flat fee on this page. Book a call for a quote for your courses and markets, or read our GEO and AEO pricing guide.',
  links: [{label: 'GEO and AEO pricing guide', href: '/journal/geo-aeo-pricing'}],
 },
 {
  q: 'What does an EdTech GEO and AEO agency do for a course or certification brand?',
  a: 'An EdTech GEO and AEO agency maps the questions learners ask AI tools, writes answer-first course, fee and comparison pages, earns mentions on the guides, portals, directories and communities those engines cite, keeps proof points consistent everywhere, and tracks whether answers name your brand first, name it, or cite your pages.',
 },
 {
  q: 'Which AI engines and markets do you cover for EdTech brands?',
  a: 'Nakama Growth typically covers ChatGPT, Gemini, Perplexity, Google AI Overviews and Google AI Mode, with the exact engine list set per engagement. Nakama Growth works with EdTech brands in India, including city-level training markets such as Bangalore, Mumbai, and Delhi NCR, and with companies selling worldwide, and we build separate prompt sets for each market and language your learners use.',
 },
 {
  q: 'Which types of EdTech companies can work with Nakama Growth?',
  a: 'We work with certification and upskilling providers, online course and bootcamp platforms, test prep companies, universities and higher education programs, and B2B EdTech sold to schools, institutions or companies. Each segment gets its own prompt set, because learners ask different questions about a certification, a degree, an exam or a learning platform.',
 },
 {
  q: 'How is an EdTech GEO and AEO agency different from an EdTech SEO agency?',
  a: 'An EdTech SEO agency works to rank your course pages and earn clicks from search results. An EdTech GEO and AEO agency works on whether AI answers name, cite or recommend your brand when learners ask which course or institute to choose. Rankings still help, but AI answers also draw on third-party guides, portals and communities.',
 },
 {
  q: 'Can you guarantee that ChatGPT will recommend our courses?',
  a: 'No. Neither Nakama Growth nor any other agency can guarantee that ChatGPT or any other AI engine will recommend a brand. We improve the sources those answers rely on, keep your course facts consistent across them, and report named first, named and cited as separate numbers, including the prompts and engines where your brand is still missing.',
 },
 {
  q: 'What do you need from our team to get started?',
  a: 'We usually start with your priority courses and markets, access to Search Console and Bing Webmaster data, common questions from sales or admissions calls, and one person who can approve course facts such as fees, schedules, credentials and outcomes. From there we agree the prompt set and baseline before any new content ships.',
 },
 {
  q: 'Does YouTube, Reddit, or Quora help an EdTech brand show up in AI answers?',
  a: 'Yes. For worth-it, career-switch, and review prompts, YouTube explainers and Reddit and Quora discussions often surface in Google AI Overviews, Gemini, and Perplexity answers, while ChatGPT leans more on certification bodies and structured comparison guides. Nakama Growth covers these sources through its YouTube and Reddit and community work, alongside course pages and comparison content.',
  links: [{label: 'its YouTube', href: '/services/youtube'}, {label: 'Reddit and community', href: '/services/reddit'}],
 },
];

/* 10. 11 · Next step */
export const LBL_FIN = '11 · Next step';
export const H2_FIN = 'See how AI answers describe your EdTech brand';
export const FIN_LEAD = 'Book a call and we will walk through your learner prompts, the engines your audience uses, and where your brand is named or missing today.';
export const RELATED: {label: string; href: string}[] = [
 {label: 'GEO services', href: '/services/geo'},
 {label: 'AEO services', href: '/services/aeo'},
 {label: 'AI visibility audit', href: '/services/ai-visibility-audit'},
 {label: 'GEO and AEO pricing guide', href: '/journal/geo-aeo-pricing'},
 {label: 'StarAgile case study', href: '/work/staragile'},
 {label: 'See all industries', href: '/industries'},
];
