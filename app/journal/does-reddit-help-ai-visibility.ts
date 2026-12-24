import type {Article} from './articles';
import {stripJournalCta} from './cta';

/**
 * Journal post: Does Reddit Help AI Visibility. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible freshness line, JSON-LD,
 * og/article times and the sitemap lastmod via `date`.
 * Publish dates are set to the real ship time in the final commit before merge.
 * PREVIEW false (as on the LinkedIn post): indexable once merged, and listed in the sitemap, llms files, RSS, resources and the author index.
 * Hero/OG and the 2 data charts are wired in.
 */
const HERO_ALT = "Nakama Growth Journal cover for Does Reddit Help AI Visibility? What the 2026 citation data shows, with a Reddit citations by engine panel: Google AI Mode (top sources) 18.1%, Google AI Overviews 10.82%, ChatGPT (#1 domain, full year) 4.1%, and Claude (15,937 citations) 0%, from Ahrefs (November to December 2026) and LLM Pulse (December 2026).";
const OG_ALT = HERO_ALT;
const PUBLISHED_AT = '2026-12-24T20:32:02+05:30';
const MODIFIED_AT = '2026-12-24T20:32:02+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const SLUG = 'does-reddit-help-ai-visibility';
const TITLE = 'Does Reddit Help AI Visibility? The Data, Engine by Engine';
const H1 = 'Does Reddit Help AI Visibility? What the Data Shows';
const DESCRIPTION = 'Does Reddit help AI visibility? Yes, but it varies by engine and shifted in 2026. See the engine-by-engine data, why studies disagree, and how to check it.';
const FRESHNESS = `Updated ${shortDate(MODIFIED_AT)}`;
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const HERO_PNG = `${CANONICAL}/hero.png`;
const OG_URL = `${CANONICAL}/og.png`;
const AUTHOR_URL = 'https://www.nakama.in/authors/yash-kumar';
const CRUMB = 'Does Reddit Help AI Visibility';

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string; aHtml?: string}[] = [
 {
  q: "Does ChatGPT use Reddit as a source?",
  a: "Yes, ChatGPT uses Reddit as a source through its May 2024 OpenAI-Reddit partnership and live web retrieval. Across 11.4 million answers analyzed by LLM Pulse from January 1 to December 22, 2026, Reddit was ChatGPT's #1 cited domain at 4.1% of answers, even though citation share dropped sharply in August 2026 before partially recovering.",
 },
 {
  q: "Does Reddit help a brand get recommended by ChatGPT and Perplexity?",
  a: "Yes, Reddit helps brands get recommended by ChatGPT and Perplexity, especially on comparison, alternatives, and product-validation prompts. In LLM Pulse's full-year 2026 dataset, Reddit ranked #1 on both ChatGPT (4.1% of answers) and Perplexity (4.4%), and Ahrefs found a 0.75 Spearman correlation between mentions in ranking Reddit threads and AI brand mentions.",
 },
 {
  q: "Why does AI keep citing Reddit?",
  a: "AI engines keep citing Reddit because of three factors: licensed data access (OpenAI and Google deals), high organic rankings on Google and Bing that feed live web search, and multi-perspective threads where real users debate trade-offs, pricing, and alternatives that vendor pages leave out.",
 },
 {
  q: "Can ChatGPT browse Reddit?",
  a: "Yes, ChatGPT Search can retrieve and cite public Reddit threads through OpenAI's licensing partnership and live web search lookups. However, retrieval is not automatic for every thread; threads that already rank in search results and directly answer buyer comparison or troubleshooting questions are far more likely to be cited.",
 },
 {
  q: "Does Reddit help AI visibility in 2026 after the ChatGPT citation drop?",
  a: "Yes, Reddit still helps AI visibility after the August 2026 ChatGPT drop. While ChatGPT's Reddit citation share fell sharply from March to September 2026 before a partial recovery, Google AI Mode (18.1% top-source mention share in Ahrefs, November 2026), Google AI Overviews (10.82% of prompts, December 22, 2026), and Perplexity (4.4% of answers) continued citing Reddit heavily.",
 },
 {
  q: "How many Reddit mentions does a brand need to show up in AI answers?",
  a: "There is no fixed threshold or guaranteed mention count. In Ahrefs' November 3, 2026 study of 260 million prompts, brands with ten times more mentions in ranking Reddit threads averaged roughly 5.5 times more AI brand mentions, but Ahrefs notes this is a correlation rather than a guaranteed quota. Quality, thread relevance, and corroborated owned pages matter more than raw volume.",
 },
 {
  q: "What happens to Reddit's AI citations if the Google licensing deal changes?",
  a: "On December 17, 2026, Reddit announced that its Google data-licensing agreement entered its final 120-day period while renewal negotiations continue, with existing access and payments active during that window. If terms change or lapse in 2027, Reddit's citation share on Google AI Overviews, AI Mode, and Gemini could shift, which is why brands should diversify across owned pages, reviews, video, and earned media rather than relying on Reddit alone.",
 },
];

const faqId = (q: string) => q.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const articleLd = {
 "@context": "https://schema.org",
 "@graph": [
  {
   "@type": "Article",
   "@id": `${CANONICAL}#article`,
   "headline": H1,
   "description": DESCRIPTION,
   "image": [HERO_PNG, OG_URL],
   "datePublished": PUBLISHED_AT,
   "dateModified": MODIFIED_AT,
   "inLanguage": "en",
   "articleSection": "Guide",
   "author": {"@id": `${AUTHOR_URL}#person`},
   "publisher": {"@id": "https://www.nakama.in/#organization"},
   "mainEntityOfPage": {"@id": `${CANONICAL}#webpage`},
   "url": CANONICAL,
   "isPartOf": {"@id": "https://www.nakama.in/#website"}
  },
  {
   "@type": "WebPage",
   "@id": `${CANONICAL}#webpage`,
   "url": CANONICAL,
   "name": TITLE,
   "description": DESCRIPTION,
   "inLanguage": "en",
   "isPartOf": {"@id": "https://www.nakama.in/#website"},
   "publisher": {"@id": "https://www.nakama.in/#organization"},
   "mainEntity": {"@id": `${CANONICAL}#article`},
   "primaryImageOfPage": {"@id": `${CANONICAL}#primaryimage`},
   "breadcrumb": {"@id": `${CANONICAL}#breadcrumb`},
   "datePublished": PUBLISHED_AT,
   "dateModified": MODIFIED_AT
  },
  {
   "@type": "Person",
   "@id": `${AUTHOR_URL}#person`,
   "name": "Yash Kumar",
   "jobTitle": "Co-founder and CEO",
   "url": AUTHOR_URL,
   "worksFor": {"@id": "https://www.nakama.in/#organization"}
  },
  {
   "@type": "ImageObject",
   "@id": "`${CANONICAL}#primaryimage`",
   "url": HERO_PNG,
   "contentUrl": HERO_PNG,
   "width": 1600,
   "height": 900,
   "caption": HERO_ALT
  },
  {
   "@type": "ImageObject",
   "@id": "`${CANONICAL}#ogimage`",
   "url": OG_URL,
   "contentUrl": OG_URL,
   "width": 1200,
   "height": 630,
   "caption": OG_ALT
  },
  {
   "@type": "BreadcrumbList",
   "@id": `${CANONICAL}#breadcrumb`,
   "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.nakama.in/"},
    {"@type": "ListItem", "position": 2, "name": "Resources", "item": "https://www.nakama.in/resources"},
    {"@type": "ListItem", "position": 3, "name": CRUMB, "item": CANONICAL}
   ]
  },
  {
   "@type": "FAQPage",
   "@id": `${CANONICAL}#faq`,
   "isPartOf": {"@id": `${CANONICAL}#webpage`},
   "mainEntity": FAQS.map(({q, a}) => ({
    "@type": "Question",
    "name": q,
    "acceptedAnswer": {"@type": "Answer", "text": a}
   }))
  }
 ]
};

const h2 = (text: string) => `<h2 id="${faqId(text)}">${text}</h2>`;
const h3 = (text: string) => `<h3 id="${faqId(text)}">${text}</h3>`;

const TOC: {label: string; heading: string}[] = [
 {label: "Does Reddit help AI visibility?", heading: "Does Reddit help AI visibility?"},
 {label: "How often do AI engines cite Reddit?", heading: "How often do AI engines cite Reddit?"},
 {label: "Why does Reddit get cited by ChatGPT?", heading: "Why does Reddit get cited by ChatGPT?"},
 {label: "Did ChatGPT really stop citing Reddit in 2026?", heading: "Did ChatGPT really stop citing Reddit in 2026?"},
 {label: "Why do studies on Reddit and AI citations disagree?", heading: "Why do studies on Reddit and AI citations disagree?"},
 {label: "Does Google AI Overviews or AI Mode use Reddit?", heading: "Does Google AI Overviews or AI Mode use Reddit?"},
 {label: "Does Perplexity, Gemini, or Claude use Reddit?", heading: "Does Perplexity, Gemini, or Claude use Reddit?"},
 {label: "Which Reddit threads and participation habits actually earn AI citations?", heading: "Which Reddit threads and participation habits actually earn AI citations?"},
 {label: "How do you check whether Reddit shows up for your own prompts?", heading: "How do you check whether Reddit shows up for your own prompts?"},
 {label: "When does Reddit matter for a brand, and when do other sources matter more?", heading: "When does Reddit matter for a brand, and when do other sources matter more?"},
 {label: "Frequently asked questions about Reddit and AI visibility", heading: "Frequently asked questions about Reddit and AI visibility"},
];

const faqHtml = (i: number) => `<h3 id="${faqId(FAQS[i].q)}">${FAQS[i].q}</h3>\n<p>${FAQS[i].aHtml ?? FAQS[i].a}</p>`;

const authorBox = `<div class="author-box" id="yash-kumar">
<img src="/authors/yash-kumar-nakama-ceo.webp" srcset="/authors/yash-kumar-nakama-ceo.webp 400w, /authors/yash-kumar-nakama-ceo-800.webp 800w" sizes="96px" alt="Yash Kumar, Co-founder and CEO of Nakama Growth" width="96" height="96" loading="lazy" decoding="async">
<div class="author-box-text">
<p><a href="https://www.nakama.in/authors/yash-kumar" rel="author">Yash Kumar</a> is Co-founder and CEO of Nakama Growth, an AEO and GEO agency in India that helps B2B and SaaS brands get named when buyers ask ChatGPT, Perplexity, Gemini, Google AI Overviews, and AI Mode what to choose. He leads Nakama Growth's work on earning mentions on the sources those tools read.</p>
</div>
</div>`;

/** Hero sits once, right after the byline. Eager, fetchpriority high. Nothing else gets fetchpriority high. */
const coverHtml = `<figure><picture><source srcset="/journal/${SLUG}/hero.webp" type="image/webp"><img src="/journal/${SLUG}/hero.png" alt="${HERO_ALT}" width="1600" height="900" loading="eager" fetchpriority="high" decoding="async"></picture></figure>`;

const figure = (name: string, alt: string, width: number, height: number) =>
 `<figure><picture><source srcset="/journal/${SLUG}/${name}.webp" type="image/webp"><img src="/journal/${SLUG}/${name}.png" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></picture></figure>`;

const chartByEngine = figure(
 'reddit-ai-citations-by-engine',
 "Two-panel chart from Nakama Growth titled Reddit Citation Share Across AI Engines (2026). Left panel, LLM Pulse (January 1 to December 22, 2026), share of AI answers across 11.4M answers: Google AI Mode 7.7% (#2 domain), Perplexity 4.4% (#1 domain), ChatGPT 4.1% (#1 domain), Gemini 2.2% (#1 domain), and Claude 0% (0 of 15,937 citations, December 21). Right panel, Ahrefs and First Page Sage (November to December 2026) surface-specific benchmarks: Google AI Mode (Ahrefs, top sources) 18.1%, Google AI Mode (First Page Sage) 16.3%, Google AI Overviews (Ahrefs, 6.50M responses) 10.82%, Gemini (First Page Sage) 5.1%, and ChatGPT (First Page Sage) 3.7%, with a note that Microsoft Copilot has no verified December 2026 Reddit share (about 80% next-day churn, Ahrefs). Studies use separate prompt sets and metrics, so compare engines within one study only.",
 1600,
 900,
);
const chartChatgptShift = figure(
 'chatgpt-reddit-citation-shift-2026',
 "Three-panel chart from Nakama Growth titled ChatGPT's 2026 Reddit Citation Shift vs Google AI. January to August 2026 (Semrush), platform divergence: ChatGPT social and UGC citations down 44%, Google AI social and UGC citations up 52%, and Reddit still held 52% of ChatGPT UGC citations (64.6M). March to September 2026 (multi-tracker), the August ChatGPT cliff: down 88% per Ahrefs (March to September, about 1 in 5 to about 1 in 43), down 86.4% per Promptwatch (3.83% to 0.52%, provisional), and down 95% per Qwairy and at least 73% per Otterly (August 2026). September to December 2026, partial rebound and new mix: owned product pages are 39% of ChatGPT brand links, and Reddit is the full-year #1 ChatGPT domain (4.1%, LLM Pulse); HubSpot data showed a partial September rebound, and Reddit validates owned pages rather than replacing them. Sources: Semrush (November 2026), Ahrefs, Promptwatch, Search Engine Land (December 2026), LLM Pulse (December 2026).",
 1600,
 900,
);

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${faqId(item.heading)}">${item.label}</a></li>`).join('')}</ol></nav>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="${faqId(H1)}" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Yash Kumar</a>, Co-founder and CEO, Nakama Growth</p>
${coverHtml}
<p>Does Reddit help AI visibility? Yes, as of December 2026, Reddit still influences how AI search engines recommend and validate brands, though its citation share varies sharply by platform and swung dramatically during 2026. Understanding why Reddit gets cited by ChatGPT, Perplexity, Gemini, Google AI Overviews, and Google AI Mode requires separating how each engine retrieves community threads from how studies count citations.</p>
<p>One quick distinction before the data: this guide covers how third-party AI engines cite Reddit threads in their answers, not Reddit's own in-app AI search feature (Reddit Answers, which some users search as "reddit ai search").</p>
<blockquote><p><strong>Key takeaways</strong></p><ul><li><strong>Reddit remains a top-cited domain overall, with strong mention correlation:</strong> Across 11.4 million AI answers analyzed between January 1 and December 22, 2026 by <a href="https://llmpulse.ai/blog/domains-ai-cited-most-2026/" target="_blank" rel="nofollow noopener">LLM Pulse</a>, Reddit ranked #2 overall (cited in 5.9% of answers) and #1 on ChatGPT (4.1%), Perplexity (4.4%), and Gemini (2.2%). In <a href="https://ahrefs.com/blog/mention-types-ai-visibility/" target="_blank" rel="noopener">Ahrefs' study of 260 million AI prompts</a> (November 3, 2026), Reddit mentions in ranking threads showed a 0.75 Spearman correlation with AI brand mentions, the strongest of any off-site signal tested.</li><li><strong>Engine gaps are wide, and Claude is an outlier:</strong> Google AI Mode cited Reddit in 18.1% of top-source mentions in <a href="https://ahrefs.com/blog/most-cited-domains-ai-mode/" target="_blank" rel="noopener">Ahrefs' November 2026 AI Mode study</a>, and Google AI Overviews cited Reddit in 10.82% of prompts in <a href="https://ahrefs.com/benchmarks/ugc-citations" target="_blank" rel="noopener">Ahrefs' Brand Radar UGC benchmark</a> (data collected December 22, 2026). By contrast, <a href="https://llmpulse.ai/blog/llm-citations/" target="_blank" rel="nofollow noopener">LLM Pulse's December 21, 2026 citation study</a> found 0 Reddit links across 15,937 Claude citations.</li><li><strong>ChatGPT citation volatility was the biggest 2026 shift:</strong> Ahrefs recorded an 88% drop in ChatGPT's Reddit citations from March to late September 2026 (from roughly 1 in 5 answers to roughly 1 in 43), and an August drop was tracked across multiple tools before a partial September recovery reported by <a href="https://searchengineland.com/ai-citation-churn-504848" target="_blank" rel="noopener">Search Engine Land</a> on December 23, 2026.</li><li><strong>Reddit validates choices rather than replacing owned pages or reviews:</strong> In <a href="https://firstpagesage.com/seo-blog/reddit-influence-on-ai-rankings/" target="_blank" rel="nofollow noopener">First Page Sage's November 5, 2026 study</a> of 36,140 buying-intent queries, forums supplied just 1.8% of citations while review sites earned roughly nine times more. Owned product pages accounted for 39% of ChatGPT's brand-linked citations in HubSpot's May to September 2026 data cited by Search Engine Land.</li><li><strong>Licensing terms are actively in flux heading into 2027:</strong> On December 17, 2026, Reddit published a <a href="https://redditinc.com/news/data-licensing-update" target="_blank" rel="noopener">Data Licensing Update</a> confirming its Google data-licensing agreement entered its final 120-day period while renewal negotiations continue.</li></ul></blockquote>
<blockquote><p><strong>How we checked</strong></p><p>On December 24, 2026, Nakama Growth reviewed primary 2025 and 2026 datasets from Ahrefs Brand Radar, LLM Pulse, Semrush, Profound, Search Engine Land, First Page Sage, Siege Media, OutreachBloom, Pepper, and SaaS Link Building, alongside Reddit Inc's corporate announcements, OpenAI partnership documentation, and Google Search Central spam policies. Several of these publishers sell SEO, GEO, or AI visibility software, and each study used different prompt sets, collection dates, and citation metrics. Every figure below is dated and labeled with the exact metric its publisher used, and correlation findings are separated from causal claims.</p></blockquote>
${toc}
${h2("Does Reddit help AI visibility?")}
<p>Yes, Reddit helps AI visibility, primarily as a third-party validation layer on comparison, troubleshooting, and "is this brand worth it" questions. It is not a universal ranking shortcut. Its impact depends on which AI engine your buyers use, whether your category has active Google-indexed subreddits, and whether your owned pages back up what community threads say.</p>
<p>Two datasets show why brand teams still pay attention to Reddit AI visibility despite 2026 volatility. First, in Ahrefs' November 3, 2026 analysis of 260 million AI prompts, brand mentions inside ranking Reddit threads carried a 0.75 Spearman correlation with brand mentions in AI answers. Brands with ten times more mentions in ranking threads averaged roughly 5.5 times more AI brand mentions. Correlation is not causation (larger, better-known brands naturally get discussed more on Reddit and across the rest of the web), so mentions alone do not guarantee citations. Still, Reddit outscored every other off-site mention type in that dataset.</p>
<p>Second, brand-level exposure varies widely by industry. In a client benchmark published by <a href="https://www.siegemedia.com/strategy/reddits-influence" target="_blank" rel="nofollow noopener">Siege Media</a> on November 6, 2026, across 58 clients tracked via Peec AI over the 28 days ending October 13, 2026, a median of 9% of LLM responses cited Reddit. Software, consumer tech, and personal finance brands saw far higher Reddit citation rates than regulated local services.</p>
<p>Reddit sits alongside video, professional networks, and earned press as one pillar of off-site AI visibility. For how video compares on the same engines, see our guide on <a href="https://www.nakama.in/journal/does-youtube-help-ai-visibility">whether YouTube helps AI visibility</a>.</p>
${h2("How often do AI engines cite Reddit?")}
<p>Across major AI answer engines in late 2026, Reddit appears in roughly 2% to 18% of responses depending on the engine, prompt intent, and counting method. Google AI Mode and Google AI Overviews show the highest response coverage, Perplexity and ChatGPT rank Reddit #1 among individual domains over the full year, and Claude cites Reddit almost never.</p>
<p>Comparing Reddit AI citations across platforms only works when each figure stays attached to its study date and metric definition. The table below keeps every engine's published data intact without blending incompatible numbers.</p>
${chartByEngine}
<div class="article-table"><table><thead><tr><th scope="col">AI Engine</th><th scope="col">Study and date</th><th scope="col">Figure as stated</th><th scope="col">Metric used</th><th scope="col">Key 2026 takeaway</th></tr></thead><tbody>
<tr><td><strong>ChatGPT (Search)</strong></td><td>LLM Pulse (Dec 23, 2026, Jan 1 to Dec 22, 11.4M answers); First Page Sage (Nov 5, 2026); Semrush (Nov 23, 2026)</td><td>#1 cited domain at 4.1% of answers (LLM Pulse); 3.7% of answers (First Page Sage); 52% of tracked UGC citations (Semrush, Jan to Aug)</td><td>Share of answers (LLM Pulse, First Page Sage); share of UGC citations (Semrush)</td><td>Sharp 2026 drop (88% Mar to Sep per Ahrefs; 86.4% Aug dip per Promptwatch) followed by partial Sep recovery; product pages now take 39% of brand-linked citations</td></tr>
<tr><td><strong>Google AI Overviews</strong></td><td>Ahrefs Brand Radar (data collected Dec 22, 2026, 6.50M responses)</td><td>10.82% of prompts (703,358 responses); #6 overall domain</td><td>Share of AIO responses containing a Reddit citation</td><td>High thread stickiness: Ahrefs (Oct 29, 2026) found Reddit often held the exact same thread across 20 consecutive days</td></tr>
<tr><td><strong>Google AI Mode</strong></td><td>Ahrefs (Nov 2026); LLM Pulse (Dec 23, 2026); First Page Sage (Nov 5, 2026)</td><td>#2 domain at 18.1% mention share among top sources, 560,575 pages cited (Ahrefs); #2 domain at 7.7% of answers (LLM Pulse); 16.3% of answers (First Page Sage)</td><td>Top-source mention share (Ahrefs); share of answers (LLM Pulse, First Page Sage)</td><td>Heaviest Reddit reliance among Google's AI surfaces for multi-part buyer comparisons</td></tr>
<tr><td><strong>Perplexity</strong></td><td>LLM Pulse (Dec 23, 2026); Profound (Jun 5, 2025)</td><td>#1 cited domain at 4.4% of answers (LLM Pulse); 6.6% of all citations and 46.7% of top-10 domains (Profound, Aug 2024 to Jun 2025)</td><td>Share of answers (LLM Pulse); share of all citations and top-10 share (Profound)</td><td>Consistently cites specific comparison and software-alternative threads directly inline</td></tr>
<tr><td><strong>Gemini (Standalone)</strong></td><td>LLM Pulse (Dec 23, 2026); First Page Sage (Nov 5, 2026)</td><td>#1 cited domain at 2.2% of answers (LLM Pulse); 5.1% of answers (First Page Sage)</td><td>Share of answers</td><td>Cites fewer total links per answer (8.15 background sources vs 20.19 on ChatGPT in LLM Pulse) with 81% next-day citation churn (Ahrefs, Oct 29, 2026)</td></tr>
<tr><td><strong>Microsoft Copilot</strong></td><td>Ahrefs stability study (Oct 29, 2026)</td><td>No verified standalone December 2026 Reddit percentage share is published</td><td>~80% next-day citation turnover across 823 Copilot questions (Ahrefs)</td><td>Grounded in Bing Search; treat Reddit as secondary to Bing-indexed product pages and review sites until a verified 2026 Copilot share study is published</td></tr>
<tr><td><strong>Claude</strong></td><td>LLM Pulse (Dec 21, 2026, 15,937 citations)</td><td>0% of 15,937 cited sources came from Reddit, Wikipedia, or YouTube</td><td>Share of citations</td><td>Major outlier: if your buyers rely on Claude, Reddit participation will not earn web-search citations there</td></tr>
</tbody></table></div>
<p>Three patterns jump out from this table. First, ChatGPT Reddit citations are no longer the whole story; Google AI Mode and AI Overviews now carry heavier response coverage than ChatGPT on many commercial prompts. Second, Perplexity and Gemini still rank Reddit #1 among individual domains even though their overall percentages are in the low single digits. Third, Claude behaves differently from every other major engine and favors primary documentation, owned technical pages, and independent publications over forums.</p>
${h2("Why does Reddit get cited by ChatGPT?")}
<p>ChatGPT cites Reddit because Reddit combines licensed data access, dense first-hand product comparisons that match ChatGPT's query fan-out, and strong organic search rankings that feed live web retrieval. Even after ChatGPT reduced its Reddit citation rate in August 2026, Reddit still acts as a peer-validation tie-breaker when buyers compare similar products.</p>
<p>Four mechanisms explain why AI engines keep pulling Reddit threads into answers:</p>
<ol><li><strong>Direct data licensing and structured access:</strong> In May 2024, OpenAI announced its <a href="https://openai.com/index/openai-and-reddit-partnership/" target="_blank" rel="noopener">content partnership with Reddit</a> giving ChatGPT real-time access to Reddit's Data API alongside Google's licensing agreement. In Reddit's SEC filing as of March 31, 2026 (cited in <a href="https://www.pepper.inc/blog/reddit-ai-visibility" target="_blank" rel="nofollow noopener">Pepper's September 30, 2026 review</a>), Reddit reported $120.6 million in remaining performance obligations tied primarily to long-term content licensing contracts.</li><li><strong>Query fan-out to peer validation:</strong> When a user asks a broad buying question such as "best project management tool for remote agencies," ChatGPT breaks the prompt into multiple background web searches. In <a href="https://ahrefs.com/blog/query-fan-out-chatgpt/" target="_blank" rel="noopener">Ahrefs' study of 15 million ChatGPT query fan-out searches</a> (October 12, 2026), ChatGPT frequently generated sub-queries looking for real-world trade-offs, pricing friction, and user experience that vendor landing pages rarely admit. Reddit threads are built around exactly those questions.</li><li><strong>Organic search grounding:</strong> When ChatGPT, Perplexity, Gemini, or Google's AI surfaces run live web lookups, they pull from search indexes where Reddit threads frequently occupy page 1. A thread that already ranks on Google or Bing has a much higher chance of entering an answer engine's retrieval set.</li><li><strong>Structured multi-perspective consensus:</strong> A single high-engagement thread often contains ten or twenty independent opinions, specific edge cases, and named alternatives on one URL. That makes one Reddit page an efficient retrieval unit for an LLM summarizing pros, cons, and common complaints.</li></ol>
<p>For a deeper look at how ChatGPT weights Reddit alongside owned pages, reviews, and editorial roundups, see our guide on <a href="https://www.nakama.in/journal/how-to-rank-in-chatgpt">how to rank in ChatGPT</a>.</p>
${h2("Did ChatGPT really stop citing Reddit in 2026?")}
<p>No, ChatGPT did not stop citing Reddit in 2026, though its citation rate dropped sharply before partially recovering. Trackers recorded an 86% to 95% decline in August 2026, and Ahrefs measured an 88% drop from March to late September. OpenAI has not confirmed the cause, and Reddit still finished 2026 as ChatGPT's #1 cited domain overall.</p>
<p>The timeline matters because many marketers still cite 2025 numbers as if nothing changed, while others assume Reddit died overnight on ChatGPT. Neither extreme matches the 2026 data:</p>
${chartChatgptShift}
<ul><li><strong>January to August 2026 divergence:</strong> In <a href="https://www.semrush.com/blog/ai-citations-social-media-ugc/" target="_blank" rel="noopener">Semrush's November 23, 2026 UGC study</a>, AI citations to social media and user-generated content fell 44% on ChatGPT while growing 52% on Google's AI platforms over the same window. Reddit still represented 52% of all tracked UGC citations on ChatGPT (64.6 million citations).</li><li><strong>The August 2026 ChatGPT cliff:</strong> Promptwatch reported that Reddit's share of ChatGPT Search citations fell from 3.83% (July 18 to August 7, 2026) to 0.52% (August 14 to 17), an 86.4% drop that Promptwatch explicitly labeled provisional. Search Engine Land's December 23, 2026 report noted parallel August declines from Qwairy (-95%) and Otterly (at least -73%), alongside Ahrefs' March-to-September drop from roughly 1 in 5 answers to roughly 1 in 43.</li><li><strong>September partial recovery and product-page shift:</strong> HubSpot AI Search Sensor data (May to September 2026, reported by Search Engine Land) showed Reddit partially rebounding in September rather than staying near zero. At the same time, ChatGPT shifted heavily toward owned product pages, which reached 39% of brand-linked citations via targeted site searches.</li></ul>
<p>In practical terms, Reddit citations in ChatGPT now work best when paired with strong owned product pages and third-party review profiles. If ChatGPT reads a Reddit recommendation for your tool and then checks your product page or a review platform to confirm pricing and fit, weak product or review pages can still cost you the mention. See our breakdown of <a href="https://www.nakama.in/journal/review-sites-cited-by-chatgpt">which review sites ChatGPT cites</a> for how those platforms interact with community threads.</p>
${h2("Why do studies on Reddit and AI citations disagree?")}
<p>Published studies on Reddit AI citations disagree because they measure four different denominators: share of all citations, share of top-10 domains, percentage of answers containing a Reddit link, and narrow buying-intent subsets. A figure like 46.7% and a figure like 1.8% can both come from real datasets without contradicting each other when you check what each study divided by.</p>
<p>Most confusion in 2025 and 2026 came from bloggers repeating headline percentages without their denominators. For example, <a href="https://www.tryprofound.com/blog/ai-platform-citation-patterns" target="_blank" rel="nofollow noopener">Profound's June 5, 2025 citation study</a> reported Reddit at 6.6% of all Perplexity citations and 46.7% of citations among only the top 10 cited domains. Many secondary summaries dropped the "top 10" qualifier and claimed Perplexity got nearly half of all its answers from Reddit. As <a href="https://outreachbloom.com/reddit-chatgpt-perplexity" target="_blank" rel="nofollow noopener">OutreachBloom's 2026 reconciliation analysis</a> documented, separating those denominators clears up most of the apparent conflict.</p>
<div class="article-table"><table><thead><tr><th scope="col">Metric type</th><th scope="col">What it actually measures</th><th scope="col">Published Reddit range</th><th scope="col">Why it looks higher or lower</th></tr></thead><tbody>
<tr><td><strong>Share of all citations</strong></td><td>Reddit URLs divided by every citation URL emitted across all responses</td><td>1.8% to 6.6% (Profound 2025; Promptwatch Aug 2026 dipped to 0.52%)</td><td>Always the smallest number because one answer can emit 10 to 20 URLs across many domains</td></tr>
<tr><td><strong>Share of top-10 domains</strong></td><td>Reddit URLs divided by citations from only the top 10 domains</td><td>11.3% ChatGPT, 21.0% AI Overviews, 46.7% Perplexity (Profound 2025); 18.1% mention share in AI Mode (Ahrefs Nov 2026)</td><td>Excludes the long tail of thousands of smaller domains, making top domains look much larger</td></tr>
<tr><td><strong>Response coverage rate</strong></td><td>Percentage of AI answers containing at least one Reddit link</td><td>2.2% Gemini, 4.1% ChatGPT, 4.4% Perplexity, 7.7% AI Mode (LLM Pulse Dec 2026); 10.82% AI Overviews (Ahrefs Dec 22, 2026)</td><td>Counts whether Reddit appeared at all in an answer, regardless of how many other links appeared beside it</td></tr>
<tr><td><strong>Buying-intent subset</strong></td><td>Share of citations on strict commercial purchase queries only</td><td>1.8% for forums overall across 36,140 buying-intent queries (First Page Sage, Nov 5, 2026)</td><td>Strips out informational, troubleshooting, and "is X worth it" prompts where Reddit thrives; review platforms earned ~9x more citations on these strict buying queries</td></tr>
</tbody></table></div>
<p>Two additional cautions help when reading any Reddit visibility study. First, date matters: Pepper's September 30, 2026 essay noted that no checkable published figure existed for Reddit's citation share at that time, a gap that Ahrefs (October to December 2026), First Page Sage (November 2026), and LLM Pulse (December 2026) have since filled. Second, treat proprietary "algorithm weight" tables (such as agency models assigning fixed percentages to social sentiment) as agency estimates rather than platform-confirmed weights.</p>
${h2("Does Google AI Overviews or AI Mode use Reddit?")}
<p>Yes, Google AI Overviews and Google AI Mode use Reddit heavily, making Google's AI surfaces the strongest and most consistent source of Reddit AI citations in late 2026. In Ahrefs' December 22, 2026 benchmark, Reddit appeared in 10.82% of AI Overviews responses, and in November 2026 Reddit ranked #2 in Google AI Mode at 18.1% of top-source mentions.</p>
<p>Three verified findings define how Google's AI features treat Reddit threads right now:</p>
<ul><li><strong>Organic ranking is the gateway:</strong> A December 20, 2026 check of 36 US queries by <a href="https://saaslinkbuilding.com/blog/reddit-google-data-deal-final-120-days/" target="_blank" rel="nofollow noopener">SaaS Link Building</a> found that 13 of 33 Google AI Overviews cited Reddit, and zero cited a Reddit thread that did not already rank organically. When Google pulls Reddit into Google AI Overviews or Google AI Mode responses, it leans heavily on threads already ranking on page 1 or inside the Discussions and Forums block.</li><li><strong>Unusually high thread stickiness:</strong> In <a href="https://ahrefs.com/blog/how-stable-are-ai-citations/" target="_blank" rel="noopener">Ahrefs' 20-day citation stability study</a> (October 29, 2026, tracking 37,500 citations), Reddit held AI Overview citations across all 20 days on 12 non-branded questions and usually kept the exact same thread URL, whereas YouTube cycled through an average of about six different videos over the same period.</li><li><strong>Explicit forum UI and licensing risk:</strong> In May 2026, <a href="https://www.theverge.com/ai-artificial-intelligence/973098/reddit-ai-search-seo-marketing-brands-spam" target="_blank" rel="noopener">The Verge</a> and Google product updates highlighted both Google's deeper surfacing of Reddit perspectives in AI answers and the growing wave of brand spam trying to game those threads. Looking ahead to 2027, Reddit's December 17, 2026 Data Licensing Update confirmed that its Google data-licensing deal entered its final 120-day period while both sides negotiate a renewal. Existing access and payments continue during that window, but teams building a 2027 roadmap should treat Google's Reddit citation share as a monitored variable rather than a permanent guarantee.</li></ul>
<p>For how Reddit fits alongside owned page optimization on Google's two AI surfaces, see our guides on <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews">how to rank in Google AI Overviews</a> and <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-mode">how to rank in Google AI Mode</a>.</p>
${h2("Does Perplexity, Gemini, or Claude use Reddit?")}
<p>Perplexity and Gemini both rank Reddit as their #1 individual cited domain across 2026, whereas Claude almost never cites Reddit in web-grounded answers. Microsoft Copilot pulls from Bing Search and has no verified standalone December 2026 Reddit share figure, making Perplexity and Google's ecosystem the clearest non-ChatGPT channels for Reddit visibility.</p>
<ul><li><strong>Perplexity:</strong> In LLM Pulse's full-year 2026 dataset (11.4 million answers), Reddit ranked #1 on Perplexity at 4.4% of answers, ahead of YouTube at 3.1%. Perplexity frequently links directly to individual comparison and "software alternatives" threads inline, alongside listicles (38%) and product pages (22%) in HubSpot's May to September 2026 data cited by Search Engine Land. See our guide to <a href="https://www.nakama.in/journal/perplexity-seo">Perplexity SEO</a> for how Perplexity weights third-party sources.</li><li><strong>Gemini (Standalone):</strong> Reddit ranked #1 on Gemini in LLM Pulse's full-year 2026 data at 2.2% of answers (ahead of YouTube at 1.6%) and appeared in 5.1% of Gemini answers in First Page Sage's November 2026 report. However, Gemini cites far fewer background sources per answer than ChatGPT (8.15 vs 20.19 in LLM Pulse) and showed 81% next-day citation turnover in Ahrefs' October 29, 2026 stability study because repeat runs often omit citations altogether. For full Gemini mechanics, see <a href="https://www.nakama.in/journal/how-to-get-cited-by-gemini">how to get cited by Gemini</a>.</li><li><strong>Claude:</strong> Claude is the sharpest exception in the entire 2026 dataset. In LLM Pulse's December 21, 2026 analysis of 15,937 Claude citations, 0% came from Reddit, Wikipedia, or YouTube. If your audience relies heavily on Claude for technical or enterprise research, prioritize primary documentation and independent editorial coverage using our guide on <a href="https://www.nakama.in/journal/how-to-get-cited-by-claude">how to get cited by Claude</a>.</li></ul>
${h2("Which Reddit threads and participation habits actually earn AI citations?")}
<p>AI engines overwhelmingly cite four thread types on Reddit: "X vs Y" comparisons, "best tool or agency for a specific use case" questions, "is this brand worth it" review threads, and workflow troubleshooting posts where practitioners name tools they actually use. Earning durable citations requires honest participation inside those high-signal communities rather than promotional drops.</p>
${h3("Subreddit and thread selection rubric")}
<p>Before investing time in any community, run four checks:</p>
<ol><li><strong>Google page-1 presence:</strong> Search your category's top comparison and problem queries on Google. If a subreddit already ranks organically on page 1 or inside Discussions and Forums, its threads are already in the retrieval pool for Google AI Overviews, AI Mode, and Gemini.</li><li><strong>Appearance in your own prompt baseline:</strong> Run 20 to 30 buyer prompts across ChatGPT, Perplexity, AI Overviews, and AI Mode and log which exact subreddit domains appear. Prioritize communities already getting cited for your category rather than guessing by subscriber count.</li><li><strong>Practitioner density and active moderation:</strong> Niche vertical subreddits with real operators outperform huge generic marketing subreddits. Active moderation keeps spam out, which preserves thread quality and long-term search rankings.</li><li><strong>Thread activity and longevity:</strong> Focus on both evergreen comparison threads that hold Google rankings over time and active discussions from the past 6 to 12 months where buyers are weighing current pricing and features.</li></ol>
${h3("Honest participation principles (and what does not work)")}
<p><a href="https://www.semrush.com/blog/reddit-strategy-for-ai-visibility/" target="_blank" rel="noopener">Semrush's November 30, 2026 Reddit strategy guide</a> and The Verge's reporting on Reddit marketing spam point to the same conclusion: communities and answer engines punish obvious astroturfing. What holds up over time is straightforward:</p>
<ul><li><strong>Use real, brand-owned accounts and real product experience:</strong> Answer the thread's actual question first with concrete steps, honest trade-offs, and pricing or workflow realities. Mention your product only when it genuinely fits, alongside credible alternatives.</li><li><strong>Corroborate Reddit mentions on your own site:</strong> Because ChatGPT and Perplexity frequently cross-check community mentions against owned product pages and review sites, make sure your pricing, use cases, and positioning on your own domain match what users say about you on Reddit.</li><li><strong>Watch Reddit's own discovery layers:</strong> Reddit's rollout of Reddit Answers and <a href="https://redditinc.com/news/introducing-reddit-reviews" target="_blank" rel="noopener">Reddit Reviews</a> (announced November 10, 2026) turns community discussions into structured product evaluation surfaces inside Reddit itself, raising the value of accurate, helpful brand presence.</li></ul>
<p>Just as important is knowing what fails:</p>
<ul><li><strong>Burner accounts and coordinated manipulation:</strong> Fake profiles and artificial voting get removed rapidly by moderators and platform filters, and deleted or thin threads contribute zero durable citation value.</li><li><strong>Mass AI-generated comments:</strong> Generic, templated replies trigger immediate moderator bans and user pushback, damaging brand reputation in the exact threads buyers read.</li><li><strong>Naked link drops without answering the question:</strong> Dropping a URL without substantive context triggers automated removal and gives an LLM no useful text to quote even if the comment survives.</li><li><strong>Ignoring spam policies:</strong> Trying to manufacture scaled, manipulative mentions across forums runs directly against <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener">Google's Search spam policies</a> on scaled content abuse and manipulative behavior.</li></ul>
${h2("How do you check whether Reddit shows up for your own prompts?")}
<p>Check whether Reddit helps your brand's AI visibility by testing a fixed panel of 20 to 30 buyer prompts across each engine multiple times over 14 to 30 days, recording exact cited thread URLs per engine without blending platforms. Never judge from a single prompt run, because Ahrefs found 50% to 81% of AI citations turn over by day two.</p>
<p>Follow a clean four-step measurement process:</p>
<ol><li><strong>Build a fixed 20 to 30 prompt panel:</strong> Split prompts across five buyer intents: category discovery ("best X for Y"), direct comparisons ("brand A vs brand B"), alternatives ("alternatives to X"), workflow problems, and brand reputation ("is [brand] worth it").</li><li><strong>Run repeated checks per engine:</strong> Test each prompt at least 3 to 5 times over 14 to 30 days on ChatGPT, Perplexity, Google AI Overviews, Google AI Mode, Gemini, and Claude. Report every engine separately so a strong score on Google AI Mode does not mask a gap on ChatGPT or Claude.</li><li><strong>Track four separate metrics:</strong> Log (a) brand mention rate, (b) share of answers citing any Reddit URL, (c) sentiment and factual accuracy of how each engine summarizes Reddit opinions about your brand, and (d) which specific thread URLs repeat across runs.</li><li><strong>Re-measure at 30, 60, and 90 days:</strong> Compare repeat runs after substantive community participation and log external confounders such as model updates, Google spam updates, or licensing changes. For a complete baseline workflow across all source types, use our <a href="https://www.nakama.in/journal/geo-audit">GEO audit checklist</a>.</li></ol>
${h2("When does Reddit matter for a brand, and when do other sources matter more?")}
<p>Prioritize Reddit when your prompt baseline shows AI engines already citing community threads for your category's comparison and reputation questions. Prioritize owned product pages, review platforms, video, or earned press first when those sources dominate the citations for your buyers' actual queries.</p>
<div class="article-table"><table><thead><tr><th scope="col">What your prompt baseline shows</th><th scope="col">Prioritize first</th><th scope="col">Why</th></tr></thead><tbody>
<tr><td>AI answers cite Reddit threads on "best", "vs", or "worth it" prompts</td><td>Reddit, Quora, and the niche communities AI engines cite</td><td>Engines are already retrieving community consensus as a buyer validation layer</td></tr>
<tr><td>Strict buying-intent prompts cite G2, Capterra, Trustpilot, or vertical directories</td><td>Review profiles and customer reviews</td><td>First Page Sage (Nov 5, 2026) found review sites earned ~9x more citations than forums on buying-intent queries</td></tr>
<tr><td>ChatGPT and Perplexity cite competitor product and comparison pages directly</td><td>Owned product, pricing, and comparison pages</td><td>Owned product pages accounted for 39% of ChatGPT brand-linked citations in HubSpot's May to Sep 2026 data</td></tr>
<tr><td>Google AI Overviews and AI Mode cite video walkthroughs</td><td>YouTube content</td><td>YouTube led AI Overviews (34.8%) and AI Mode (19.9%) in LLM Pulse's full-year 2026 dataset</td></tr>
<tr><td>Answers cite B2B executive posts, founder commentary, or thought leadership</td><td>LinkedIn presence</td><td>See our analysis on <a href="https://www.nakama.in/journal/does-linkedin-help-ai-visibility">whether LinkedIn helps AI visibility</a></td></tr>
<tr><td>Answers cite trade publications, analyst reports, and third-party roundups</td><td>Digital PR and earned editorial coverage</td><td>See our data breakdown on <a href="https://www.nakama.in/journal/does-digital-pr-help-ai-visibility">whether digital PR helps AI visibility</a></td></tr>
</tbody></table></div>
<p>Reddit is one channel inside a broader <a href="https://www.nakama.in/services/geo">GEO services</a> and <a href="https://www.nakama.in/services/aeo">AEO services</a> system, never a standalone fix for weak product positioning. If your baseline shows community threads are shaping how buyers evaluate your category and you want a dedicated team to build authentic presence in the threads AI engines cite, explore Nakama Growth's <a href="https://www.nakama.in/services/reddit">Reddit marketing for AI visibility</a>.</p>
${h2("Frequently asked questions about Reddit and AI visibility")}
${faqHtml(0)}
${faqHtml(1)}
${faqHtml(2)}
${faqHtml(3)}
${faqHtml(4)}
${faqHtml(5)}
${faqHtml(6)}
${h2('About the author')}
${authorBox}`;

const decode = (s: string) => s
 .replace(/&quot;/g, '"')
 .replace(/&apos;/g, "'")
 .replace(/&#39;/g, "'")
 .replace(/&amp;/g, '&')
 .replace(/&lt;/g, '<')
 .replace(/&gt;/g, '>')
 .replace(/\s+/g, ' ')
 .trim();

function blocks(html: string): string[] {
 const cleaned = stripJournalCta(html).replace(/<figure[\s\S]*?<\/figure>/g, '').replace(/<nav[\s\S]*?<\/nav>/g, '').replace(/<div class="author-box"[\s\S]*?<\/div>\s*<\/div>/g, '');
 const out: string[] = [];
 for (const m of cleaned.matchAll(/<(h1|h3|p|li)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
  const text = decode(m[2].replace(/<[^>]+>/g, ''));
  if (text) out.push(text);
 }
 return out;
}

function sectionsFromBody(html: string): {heading: string; paragraphs: string[]}[] {
 const parts = html.split(/<h2\b[^>]*>/);
 const sections: {heading: string; paragraphs: string[]}[] = [];
 const intro = blocks(parts[0]);
 if (intro.length) sections.push({heading: 'Introduction', paragraphs: intro});
 for (const part of parts.slice(1)) {
  const end = part.indexOf('</h2>');
  const heading = decode(part.slice(0, end).replace(/<[^>]+>/g, ''));
  sections.push({heading, paragraphs: blocks(part.slice(end + 5))});
 }
 return sections;
}


const plainWords = stripJournalCta(bodyHtml).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

export const doesRedditHelpAiVisibilityArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: H1,
 description: DESCRIPTION,
 readTime: `${Math.max(2, Math.round(plainWords / 220))} min read`,
 motif: 'guide',
 llmsDescription: '2026 engine-by-engine data on whether Reddit helps AI visibility: LLM Pulse, Ahrefs, Semrush, Profound and First Page Sage findings, the 2026 ChatGPT Reddit citation drop, why studies disagree, and how brands can check Reddit citations for their own prompts.',
 metaTitle: TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: 'Yash Kumar',
 /** PREVIEW false: indexable, and this note is listed in the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 nofollow: PREVIEW,
 nextSlug: 'does-digital-pr-help-ai-visibility',
 coverImage: {src: `/journal/${SLUG}/hero.webp`, width: 1600, height: 900, alt: HERO_ALT},
 ogImage: {
  url: OG_URL,
  width: 1200,
  height: 630,
  alt: OG_ALT,
  type: 'image/png',
 },
 jsonLd: articleLd,
 bodyHtml,
 sections: sectionsFromBody(bodyHtml),
};
