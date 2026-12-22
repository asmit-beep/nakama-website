import type {Article} from './articles';
import {journalCta, QUOTE_URL, stripJournalCta} from './cta';

/**
 * Journal post: Query fan out. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible freshness line, JSON-LD,
 * og/article times and, because PREVIEW is false, the sitemap lastmod via `date`.
 * Publish dates are set to the real ship time in the final commit before merge.
 */
const PUBLISHED_AT = '2026-12-12T03:44:00+05:30';
const MODIFIED_AT = '2026-12-12T03:44:00+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const SLUG = 'query-fan-out';
const TITLE = 'Query Fan Out: How to Optimize SaaS Pages for AI Search';
const H1 = 'Query fan out: what it changes for SaaS pages, and how to map it';
const DESCRIPTION = 'What is query fan out? AI search splits one question into many searches. Learn what query fan out SEO changes for SaaS pages and how to map sub-queries.';
const FRESHNESS = `Updated ${shortDate(MODIFIED_AT)}`;
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const HERO_ALT = "Cover for Nakama Growth's guide What is query fan out?: a buyer question branches into four sub-queries, fit, price, integrations and comparison, which feed one AI answer card where one cited page, labeled Your page, is highlighted.";
const OG_ALT = HERO_ALT;
const HERO_PNG = `${CANONICAL}/${SLUG}-hero.png`;
const OG_URL = `${CANONICAL}/${SLUG}-og.png`;
const AUTHOR_URL = 'https://www.nakama.in/authors/yash-kumar';
const CRUMB = 'What Is Query Fan Out?';

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string}[] = [
 {
  q: 'What is query fan out SEO?',
  a: 'Query fan out SEO is making sure your pages answer the sub-questions an AI engine is likely to generate, not only the phrase a buyer typed. In practice it means mapping sub-queries, giving each cluster one owning URL, and writing a direct answer for each one, usually as sections on pages you already have.',
 },
 {
  q: 'How many fan out queries does Google run?',
  a: 'Google has not published a fixed number. At Google I/O 2025 it said Deep Search "can issue hundreds of searches" for more thorough research reports. It does not say how many searches a typical AI Overview or AI Mode answer uses, so treat any exact count you see online as a third-party estimate.',
 },
 {
  q: 'Do fan out queries each need their own page?',
  a: "No. Answer close sub-questions as sections on one page, and create a new page only when the intent or the answer is different. Google's guide says separate content for fan out queries, made mainly to manipulate rankings or AI answers, violates its scaled content abuse policy.",
 },
];

const faqId = (q: string) => q.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const articleLd = {
 "@context": "https://schema.org",
 "@graph": [
  {
   "@type": "Article",
   "@id": `${CANONICAL}#article`,
   "headline": TITLE,
   "description": DESCRIPTION,
   "image": [OG_URL],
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
   "@type": "ImageObject",
   "@id": `${CANONICAL}#primaryimage`,
   "url": HERO_PNG,
   "contentUrl": HERO_PNG,
   "width": 1600,
   "height": 900,
   "caption": HERO_ALT
  },
  {
   "@type": "ImageObject",
   "@id": `${CANONICAL}#ogimage`,
   "url": OG_URL,
   "contentUrl": OG_URL,
   "width": 1200,
   "height": 630,
   "caption": OG_ALT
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
 {label: 'What query fan out is', heading: 'What is query fan out?'},
 {label: 'Which engines fan out', heading: 'Do ChatGPT, Google AI Mode, Perplexity, Gemini and Copilot all fan out?'},
 {label: 'Which pages get cited', heading: 'Does query fan out change which pages get cited?'},
 {label: 'Query fan out SEO vs keyword targeting', heading: 'What is query fan out SEO, and how is it different from keyword targeting?'},
 {label: 'What it changes for a SaaS product page', heading: 'What does query fan out change about a SaaS product page?'},
 {label: 'Mapping sub-queries for a SaaS product page', heading: 'Query fan out optimization: how do you map sub-queries for a SaaS product page?'},
 {label: 'Reports that show fan out coverage', heading: 'Which reports show whether your fan out coverage is working?'},
 {label: 'FAQ', heading: 'FAQ'},
];

const faqHtml = FAQS.map(({q, a}) => {
 const html = q.startsWith('How many')
  ? a.replace('Google I/O 2025', '<a href="https://blog.google/products-and-platforms/products/search/google-search-ai-mode-update/">Google I/O 2025</a>')
  : a;
 return `<h3 id="${faqId(q)}">${q}</h3>\n<p>${html}</p>`;
}).join('\n');

const ctaInline = journalCta({
 variant: 'inline',
 id: 'query-fan-out-1',
 headline: 'Want this map built for your category?',
 sub: 'Share your site, goals, budget and timeline. We confirm scope on a 15-minute pricing call, then send a written proposal.',
 buttonHref: QUOTE_URL,
});

/** End band. Get a quote, the free AI visibility check, and Book a call. Book a call is a button.nkf-btn so the site-wide booking dialog opens. */
const ctaBand = journalCta({
 variant: 'band',
 id: 'query-fan-out-2',
 eyebrow: 'Next step',
 headline: "Find out which parts of your buyers' questions AI answers without you",
 sub: "Nakama Growth maps and improves AI visibility for SaaS, tech and AI brands across Google AI Overviews, AI Mode, ChatGPT and Perplexity. Tell us where you stand and we'll come back with a plan and a price.",
 buttonHref: QUOTE_URL,
}).replace(
 '</a></div></aside>',
 '</a><button type="button" class="nkf-btn" aria-haspopup="dialog">Book a call</button></div></aside>',
);

const authorBox = `<div class="author-box" id="yash-kumar">
<img src="/authors/yash-kumar-nakama-ceo.webp" srcset="/authors/yash-kumar-nakama-ceo.webp 400w, /authors/yash-kumar-nakama-ceo-800.webp 800w" sizes="96px" alt="Yash Kumar, Co-founder and CEO of Nakama Growth" width="96" height="96" loading="lazy" decoding="async">
<div class="author-box-text">
<p><a href="${AUTHOR_URL}" rel="author">Yash Kumar</a> is Co-founder and CEO of Nakama Growth, an AEO and GEO agency in India that helps B2B and SaaS brands get named when buyers ask ChatGPT, Perplexity, Gemini and Google AI Overviews what to choose. He leads Nakama Growth's work on earning mentions on the sources those tools read.</p>
</div>
</div>`;

/** Hero sits once, right after the byline. Eager, fetchpriority high. Nothing else gets fetchpriority high. */
const coverHtml = `<figure><picture><source srcset="/journal/${SLUG}/${SLUG}-hero.webp" type="image/webp"><img src="/journal/${SLUG}/${SLUG}-hero.png" alt="${HERO_ALT}" width="1600" height="900" loading="eager" fetchpriority="high" decoding="async"></picture></figure>`;

const figure = (name: string, alt: string, width: number, height: number, caption?: string) =>
 `<figure><picture><source srcset="/journal/${SLUG}/${name}.webp" type="image/webp"><img src="/journal/${SLUG}/${name}.png" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></picture>${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;

const diagramFig = figure(
 'query-fan-out-diagram',
 "Diagram titled How query fan out works, using Google's example: the question how to fix a lawn that's full of weeds branches into three sub-queries the model writes, best herbicides for lawns, remove weeds without chemicals and how to prevent weeds in lawn, which feed one AI answer citing three pages, one highlighted as your page.",
 1600,
 900,
);
const mapFig = figure(
 'query-fan-out-saas-sub-query-map',
 'Illustrative sub-query map for one SaaS question: best product analytics tool for a 20-person B2B SaaS team that already uses HubSpot splits into six facets, each owned by one page: fit to the use case page, capability to the integration page, price to the pricing page, proof to case studies, risk to the security page and comparison to the comparison page.',
 1600,
 1000,
);

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${faqId(item.heading)}">${item.label}</a></li>`).join('')}</ol></nav>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="${faqId(H1)}" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Yash Kumar</a>, Co-founder and CEO, Nakama Growth</p>
${coverHtml}
<p><strong>What is query fan out?</strong> It is when an AI search feature writes its own related sub-queries from one question, runs them at the same time, and builds one answer from the pages they return. <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality">Google says</a> AI Overviews and AI Mode may use query fan out, so a SaaS page can be cited for one sub-query without ranking for the original question. To optimize for it, map the sub-queries behind your buyers' questions, give each cluster one owning page, and answer each one directly. For how AI Mode uses fan-out across follow-up questions, see <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-mode">how to rank in Google AI Mode</a>.</p>
<p>Those fan out queries are why query fan out SEO starts from the questions behind a keyword, not the keyword alone.</p>
<blockquote><p><strong>How we checked</strong></p><p>Outside research first: on 11 Dec 2026 we read Google's Search Central documentation, the OpenAI, Perplexity, Gemini API and Microsoft Copilot documentation, Bing Webmaster Tools help, iPullRank's patent analysis and Surfer's citation study. Each source is linked where we use it.</p></blockquote>
${toc}
${h2('What is query fan out?')}
<p>Query fan out is the step where an AI search feature writes its own extra searches before it answers. Google's guide defines it as "a set of concurrent, related queries generated by the model to request more information and fetch additional relevant search results to address the user's query."</p>
<p>Google described it when it <a href="https://blog.google/products-and-platforms/products/search/ai-mode-search/">introduced AI Mode in March 2025</a>. In its <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">guide to optimizing for generative AI features</a>, a search for "how to fix a lawn that's full of weeds" might fan out into "best herbicides for lawns", "remove weeds without chemicals" and "how to prevent weeds in lawn".</p>
<p>It is unrelated to fan-in and fan-out in software engineering, which share the name only.</p>
${diagramFig}
${h2('Do ChatGPT, Google AI Mode, Perplexity, Gemini and Copilot all fan out?')}
<p>Each of these vendors documents a model that turns a prompt into one or more searches before it answers, though Google is the one that calls it query fan-out. The detail differs. Copilot shows the queries it sent and the Gemini API returns them in its response, while Google Search does not list fan out queries one by one.</p>
<div class="article-table"><table><thead><tr><th scope="col">Engine</th><th scope="col">What the vendor documents</th><th scope="col">Source</th></tr></thead><tbody>
<tr><td>Google AI Overviews and AI Mode</td><td>May run related searches across the Search index for different parts of the query</td><td><a href="https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality">Google attribution docs</a></td></tr>
<tr><td>ChatGPT search</td><td>Typically rewrites the prompt into one or more targeted queries for its search partners</td><td><a href="https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt">OpenAI Help Center</a></td></tr>
<tr><td>Perplexity</td><td>For a complex question, Pro Search can break the question into several searches and read the results</td><td><a href="https://www.perplexity.ai/help-center/en/articles/10352903-what-is-pro-search">Perplexity Help Center</a></td></tr>
<tr><td>Gemini (API with Grounding with Google Search)</td><td>The model "automatically generates one or multiple search queries and executes them," and the response lists the search queries it surfaced</td><td><a href="https://ai.google.dev/gemini-api/docs/google-search">Gemini API docs</a></td></tr>
<tr><td>Microsoft Copilot and Copilot Chat (work accounts)</td><td>Sends Bing a generated query of a few words informed by the prompt, and shows the exact queries in its citations</td><td><a href="https://learn.microsoft.com/en-us/copilot/plan/manage-public-web-access">Microsoft Learn</a></td></tr>
</tbody></table></div>
<p>The Gemini row covers the developer API, not the Gemini app; for the app, see our guide on <a href="https://www.nakama.in/journal/how-to-get-cited-by-gemini">how to get cited by Gemini</a>. Copilot documents one generated query per web search.</p>
${h2('Does query fan out change which pages get cited?')}
<p>Yes. Google's documentation says the model grounds its answer in the web results it found, including related searches, and then "cites and links to the pages that support the information in the response." So a page can be cited because it answers one sub-query well, even when it does not rank for the query the buyer typed.</p>
<p>Google's <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality">attribution documentation</a> also says its systems "balance relevance and quality signals from Search ranking" with "a diverse set of helpful sources" when choosing which links to show. One outside study, from an SEO software vendor, measured what that looks like in AI Overviews:</p>
<ul><li><strong>Surfer (page updated 2 December 2026).</strong> Across 10,000 keywords and 33,000 fan-out queries pulled with Gemini, <a href="https://surfer.ai/blog/query-fan-out/">Surfer found</a> that pages ranking for the main query and its fan-out queries were "161% more likely to be cited" in AI Overviews than pages ranking for the main query alone. Of cited pages that ranked, 51.2% ranked for the main query and at least one fan-out, against 19.6% for the main query only.</li></ul>
<p>It is a correlation study. Surfer itself notes that stronger pages tend to rank for more queries and get cited more. For a SaaS product page, our reading is that covering the sub-queries around a buyer question gives you more chances to be cited than ranking for one head term alone. That means covering them on the pages you have: Google's guide says creating separate content for fan out queries, mainly to manipulate rankings or AI answers, violates its scaled content abuse policy.</p>
${h2('What is query fan out SEO, and how is it different from keyword targeting?')}
<p>Query fan out SEO is making sure your pages answer the sub-questions an AI engine is likely to generate, not only the phrase the buyer typed. Keyword targeting builds a page around a phrase. Fan out work starts from the buyer's decision and checks that each part has a clear answer on your site.</p>
<p><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">Google's guide</a> says its systems can match pages "even when there is no exact match between the query and the page's primary content," so a missing answer costs you more than a missing phrase. Query fan out SEO is one part of the wider work we define in <a href="https://www.nakama.in/journal/ai-search-optimization">what AI search optimization is</a>.</p>
${h2('What does query fan out change about a SaaS product page?')}
<p>Query fan out changes what gets judged on a SaaS product page: each section, not the page as a whole. Because fan out retrieves pages for each part of a buyer's question, each section has to answer one buyer check: fit, capability, price, proof, risk or comparison.</p>
<p>A page that skips a facet leaves the engine to cite a review site or a competitor for that part.</p>
<p>Google's <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality">attribution documentation</a> says related searches retrieve pages that "address different parts of the user's initial search query." For SaaS, we group those parts into six buyer checks:</p>
<div class="article-table"><table><thead><tr><th scope="col">Facet (our SaaS model)</th><th scope="col">Where it usually belongs on a SaaS site</th><th scope="col">What makes the answer worth citing</th></tr></thead><tbody>
<tr><td>Fit</td><td>Use case or industry page</td><td>Named customer types, limits of fit</td></tr>
<tr><td>Capability</td><td>Feature and integration pages, docs</td><td>Exact integration names, how the sync works</td></tr>
<tr><td>Price and packaging</td><td>Pricing page</td><td>Plan names, inclusions, how billing scales</td></tr>
<tr><td>Proof</td><td>Case studies</td><td>Before and after figures you can publish</td></tr>
<tr><td>Risk</td><td>Security page, migration guide</td><td>Certifications held, migration steps, export options</td></tr>
<tr><td>Comparison</td><td>Comparison pages, plus third-party reviews</td><td>A fair table with your real weaknesses</td></tr>
</tbody></table></div>
<p>This is Nakama Growth's working model of what software buyers check, not a list Google publishes.</p>
<p>A pricing page with only a "Contact sales" button gives the engine nothing to retrieve for a price sub-query. Comparison sub-queries can go to third-party pages; our <a href="https://www.nakama.in/journal/answer-engine-optimization">answer engine optimization guide</a> covers earning those mentions.</p>
${h2('Query fan out optimization: how do you map sub-queries for a SaaS product page?')}
<p>Query fan out optimization for a SaaS product page means finding the sub-queries an engine is likely to generate from your buyers' questions, deciding which one URL answers each, and writing each answer so it can be lifted on its own. We call the method sub-query mapping. It has six steps and ends in a coverage table, not new pages.</p>
<p>Here is what step 2 and step 5 produce for one illustrative seed question, "best product analytics tool for a 20-person B2B SaaS team that already uses HubSpot." The rows are built with this method, not observed from Google:</p>
<div class="article-table"><table><thead><tr><th scope="col">Sub-query type (iPullRank's reading, Mike King, 27 May 2025)</th><th scope="col">Example buyer query</th><th scope="col">Owning page and section</th></tr></thead><tbody>
<tr><td>Related</td><td>product analytics tools for B2B SaaS startups</td><td>Product page "Who it's for" section, naming the team sizes it fits</td></tr>
<tr><td>Implicit</td><td>product analytics pricing for small teams</td><td>Pricing page plan table, with seat or event limits stated</td></tr>
<tr><td>Comparative</td><td>your tool vs the category leader</td><td>Comparison page with a fair table, weaknesses included</td></tr>
<tr><td>Entity-expanded</td><td>product analytics HubSpot integration</td><td>Integration page saying what syncs and how often</td></tr>
<tr><td>Reformulation</td><td>how to track feature adoption in a SaaS product</td><td>Product page feature section or docs, phrased without the category name</td></tr>
</tbody></table></div>
${mapFig}
${h3('Step 1: What question does your buyer ask AI?')}
<p>Write the seed question the way a buyer types it into AI Mode or ChatGPT, constraints included, like the HubSpot question in the table above. Take the wording from sales calls, demo notes and support tickets, so the seed reflects how buyers actually talk rather than how your own team describes the product, its category or its features.</p>
${h3('Step 2: Which fan out queries will the engine likely generate?')}
<p>Start from the six SaaS facets (fit, capability, price, proof, risk, comparison), then use query types to find the sub-queries inside each facet. Google has not published the rules it uses to generate fan out queries. One public reading comes from Mike King of iPullRank, whose <a href="https://ipullrank.com/how-ai-mode-works">May 2025 analysis of Google patent filings</a> groups synthetic queries into seven types.</p>
<p>Patents describe methods Google has claimed, not what runs in AI Mode today. Of the seven types (related, implicit, comparative, recent, personalized, reformulation, entity-expanded), we find four are easiest to map in advance: implicit, comparative, reformulation and entity-expanded.</p>
${h3('Step 3: Which sub-queries do the engines actually show you?')}
<p>Check your estimates against first-party data before you trust them. Search Console and Bing Webmaster Tools both show grouped queries tied to AI answers, and your own runs in each engine show which sub-topics an answer covers and which pages it cites. Until then, generated lists are estimates.</p>
<ul>
<li><strong>Search Console.</strong> The Insights card for generative AI features "groups semantically similar queries together into top, trending up, and trending down query groups." Google is <a href="https://developers.google.com/search/blog/2026/12/search-generative-ai-insights">rolling it out gradually</a>, so your property may not show it yet.</li>
<li><strong>Bing Webmaster Tools.</strong> The <a href="https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c">AI Performance report</a> lists grounding queries, grouped phrases that Bing says are "not full user questions or prompts." Bing says the data "represents a sample of overall citation activity" from Copilot, Bing's AI summaries and select partners.</li>
</ul>
${h3('Step 4: Which sub-queries need the same answer?')}
<p>Group sub-queries that one answer satisfies, even when the words differ. "HubSpot integration," "sync events to HubSpot" and "does it work with our CRM" are one cluster. "Pricing for 20 seats" is another. If two sub-queries need the same paragraph, they share a section.</p>
<p>If they serve a different decision, they may need a different page, following the <a href="https://www.nakama.in/journal/topics-vs-keywords">one intent per page rule from our topics vs keywords guide</a>.</p>
${h3('Step 5: Which URL owns each cluster?')}
<p>Build a coverage table with one row per cluster: owning URL, status (covered, thin, missing), the fact that would make the answer citable, and who can supply it. One owner per cluster stops pages competing for the same sub-query. Many clusters land on existing pages; a new page needs an intent no page serves.</p>
<p><strong>How Nakama Growth does this.</strong> Our <a href="https://www.nakama.in/services/geo">GEO services</a> start with a buyer prompt map of the questions your buyers already ask AI in your category, and an audit of where engines name competitors instead of you. Answer-first pages on your own site fall under our AEO services, below.</p>
${h3('Step 6: How do you write each facet so it can be cited?')}
<p>Use the sub-question as the heading, answer it in the first one or two sentences with the specific fact (plan name, limit, integration, certification), and add the evidence only you hold, such as setup steps, a screenshot description or a customer result you may publish. Chaptered videos can cover sub-questions the same way; see <a href="https://www.nakama.in/journal/does-youtube-help-ai-visibility">YouTube and AI visibility</a>.</p>
<p>Do not turn the map into a page per sub-query. Writing these answer-first passages is the core of our <a href="https://www.nakama.in/services/aeo">AEO services</a>.</p>
${ctaInline}
${h2('Which reports show whether your fan out coverage is working?')}
<p>Watch impression share for the query groups you mapped in Search Console, which Google's <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">optimization guide</a> says "shows how often generative AI responses for a query group included a link to your site." In Bing Webmaster Tools, watch for new grounding queries on the pages you expanded.</p>
<p>For prompt tracking across engines, see our guide to <a href="https://www.nakama.in/journal/track-brand-mentions-in-ai-search">tracking brand mentions in AI search</a>.</p>
${h2('FAQ')}
${faqHtml}
${ctaBand}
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

export const queryFanOutArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: TITLE,
 description: DESCRIPTION,
 readTime: `${Math.max(2, Math.round(plainWords / 220))} min read`,
 motif: 'guide',
 metaTitle: TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: 'Yash Kumar',
 /** PREVIEW false: indexable, and this note is listed in the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 nofollow: PREVIEW,
 nextSlug: 'how-to-rank-in-google-ai-overviews',
 coverImage: {src: `/journal/${SLUG}/${SLUG}-hero.webp`, width: 1600, height: 900, alt: HERO_ALT},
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
