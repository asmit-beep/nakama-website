import type {Article} from './articles';
import {journalCta, QUOTE_URL, stripJournalCta} from './cta';

/**
 * Journal post: Does LinkedIn Help AI Visibility. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible freshness line, JSON-LD,
 * og/article times and, because PREVIEW is false, the sitemap lastmod via `date`.
 * Publish dates are set to the real ship time in the final commit before merge.
 */
const PUBLISHED_AT = '2026-12-23T00:19:40+05:30';
const MODIFIED_AT = '2026-12-23T00:19:40+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const SLUG = 'does-linkedin-help-ai-visibility';
const TITLE = 'Does LinkedIn Help AI Visibility? What the 2026 Data Shows';
const H1 = 'Does LinkedIn Help AI Visibility? Which AI Engines Cite LinkedIn, and When';
const DESCRIPTION = 'LinkedIn helps AI visibility mostly for B2B and SaaS queries through public Pulse articles, original posts, and company pages. See the 2026 engine data.';
const FRESHNESS = `Updated ${shortDate(MODIFIED_AT)}`;
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const HERO_ALT = "Nakama Growth journal cover: Does LinkedIn Help AI Visibility, showing public LinkedIn Pulse articles, original posts, and company pages routing to citations across Google AI Overviews and AI Mode, ChatGPT Search, Perplexity, and Gemini.";
const OG_ALT = HERO_ALT;
const HERO_PNG = `${CANONICAL}/${SLUG}-hero.png`;
const OG_URL = `${CANONICAL}/${SLUG}-og.png`;
const AUTHOR_URL = 'https://www.nakama.in/authors/yash-kumar';
const CRUMB = 'Does LinkedIn Help AI Visibility';

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string; aHtml?: string}[] = [
 {
  q: "Does LinkedIn show up in AI search tools like ChatGPT, Perplexity, and Gemini?",
  a: "Yes, on ChatGPT, Perplexity, Google AI Overviews, and Google AI Mode, but almost never on Gemini. Citation rates vary by prompt set and date, from 10.2% of B2B SaaS answers in Google AI Mode (Rock The Rankings, Dec 2026) and heavy Perplexity share (OtterlyAI and Meltwater) down to 0%-0.01% on Gemini across every tracked 2026 study.",
 },
 {
  q: "Does LinkedIn Pulse SEO still work for AI citations?",
  a: "Yes, especially in Google AI Mode, AI Overviews, Copilot, and Perplexity. While Pulse's ChatGPT share fell during 2026 (to 5.6% in First Page Digital and 18.1% in BrightEdge Dec 2026), Pulse articles still earned 3.6x more citations than feed posts in Goodie AI's study and 6.5x more per piece in Meltwater's analysis.",
 },
 {
  q: "How do I optimize LinkedIn articles for SEO and AI search?",
  a: "Publish 800 to 2,000 words of original analysis answering one buyer question, set visibility to public, use question H2s with 1-to-2 sentence direct answers underneath, and include named tools, numbers, and comparison tables. Public Pulse pages ship with readable HTML and Article JSON-LD.",
  aHtml: "Publish 800 to 2,000 words of original analysis answering one buyer question, set visibility to public, use question H2s with 1-to-2 sentence direct answers underneath, and include named tools, numbers, and comparison tables. Public Pulse pages ship with readable HTML and <code>Article</code> JSON-LD.",
 },
 {
  q: "How do I optimize a LinkedIn company page for SEO and AI visibility?",
  a: "Match your About section word-for-word with your homepage and review profiles so AI engines see one consistent entity, stating your category, services, target buyer, and headquarters in the opening two sentences. Company pages accounted for 14.5% to 33.7% of LinkedIn's ChatGPT citations in late-2026 BrightEdge and Promptwatch datasets.",
 },
 {
  q: "How do you use LinkedIn for AEO without wasting time on vanity posts?",
  a: "Have founders and experts publish 1 to 2 original, 150-to-300-word practical posts per week (never reshares) and 2 to 4 structured Pulse guides or comparisons per month. Likes correlate near zero with AI citations (r = -0.06 in OtterlyAI), so prioritize answer clarity over viral hooks.",
  aHtml: "Have founders and experts publish 1 to 2 original, 150-to-300-word practical posts per week (never reshares) and 2 to 4 structured Pulse guides or comparisons per month. Likes correlate near zero with AI citations (<code>r = -0.06</code> in OtterlyAI), so prioritize answer clarity over viral hooks.",
 },
 {
  q: "Does LinkedIn help SEO as well as AI visibility?",
  a: "LinkedIn supports branded search visibility and entity trust in Google, though it rarely replaces an owned page for competitive non-branded rankings. Googlebot and Bingbot crawl public company pages and Pulse articles, while OtterlyAI's November 2026 experiment found 0 of 240 LinkedIn pieces ranked in classic Google organic results for tracked prompts.",
  aHtml: "LinkedIn supports branded search visibility and entity trust in Google, though it rarely replaces an owned page for competitive non-branded rankings. <code>Googlebot</code> and <code>Bingbot</code> crawl public company pages and Pulse articles, while OtterlyAI's November 2026 experiment found 0 of 240 LinkedIn pieces ranked in classic Google organic results for tracked prompts.",
 },
 {
  q: "Can AI crawlers access LinkedIn without logging in?",
  a: "Yes, for approved search crawlers. As of 22 Dec 2026, LinkedIn's robots.txt allows Googlebot, Bingbot, Applebot, OAI-SearchBot, and Claude-SearchBot on public /pulse/, /posts/, /company/, /in/, and /newsletters/ paths, while blocking GPTBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, and unnamed bots sitewide.",
  aHtml: "Yes, for approved search crawlers. As of 22 Dec 2026, LinkedIn's <code>robots.txt</code> allows <code>Googlebot</code>, <code>Bingbot</code>, <code>Applebot</code>, <code>OAI-SearchBot</code>, and <code>Claude-SearchBot</code> on public <code>/pulse/</code>, <code>/posts/</code>, <code>/company/</code>, <code>/in/</code>, and <code>/newsletters/</code> paths, while blocking <code>GPTBot</code>, <code>ChatGPT-User</code>, <code>PerplexityBot</code>, <code>ClaudeBot</code>, <code>Google-Extended</code>, and unnamed bots sitewide.",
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
 {label: "Does LinkedIn help AI visibility?", heading: "Does LinkedIn help AI visibility?"},
 {label: "Which AI engines cite LinkedIn?", heading: "Which AI engines cite LinkedIn?"},
 {label: "Can AI crawlers read LinkedIn pages?", heading: "Can AI crawlers read LinkedIn pages?"},
 {label: "Which LinkedIn pages get cited: Pulse articles, feed posts, or company pages?", heading: "Which LinkedIn pages get cited: Pulse articles, feed posts, or company pages?"},
 {label: "Personal profiles or company pages: who gets cited more?", heading: "Personal profiles or company pages: who gets cited more?"},
 {label: "Why do the 2026 LinkedIn AI studies disagree?", heading: "Why do the 2026 LinkedIn AI studies disagree?"},
 {label: "How do you write LinkedIn content that AI engines actually cite?", heading: "How do you write LinkedIn content that AI engines actually cite?"},
 {label: "When is LinkedIn worth prioritizing for AI visibility (and when is it not)?", heading: "When is LinkedIn worth prioritizing for AI visibility (and when is it not)?"},
 {label: "How can you tell if LinkedIn is earning AI citations?", heading: "How can you tell if LinkedIn is earning AI citations?"},
 {label: "What does LinkedIn for AI visibility look like in practice?", heading: "What does LinkedIn for AI visibility look like in practice?"},
 {label: "Frequently asked questions about LinkedIn and AI visibility", heading: "Frequently asked questions about LinkedIn and AI visibility"},
];

const faqHtml = (i: number) => `<h3 id="${faqId(FAQS[i].q)}">${FAQS[i].q}</h3>\n<p>${FAQS[i].aHtml ?? FAQS[i].a}</p>`;

/** End band. Get a quote, the free AI visibility check, and Book a call. Book a call is a button.nkf-btn so the site-wide booking dialog opens. */
const ctaBand = journalCta({
 variant: 'band',
 id: 'does-linkedin-help-ai-visibility-2',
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

const figure = (name: string, alt: string, width: number, height: number) =>
 `<figure><picture><source srcset="/journal/${SLUG}/${name}.webp" type="image/webp"><img src="/journal/${SLUG}/${name}.png" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></picture></figure>`;

const diagramCrawler = figure(
 'does-linkedin-help-ai-visibility-crawler-access',
 "Two-column diagram of live linkedin.com/robots.txt AI crawler access in December 2026, listing Googlebot, Bingbot, Applebot, OAI-SearchBot, and Claude-SearchBot as allowed on public /pulse/, /posts/, and /company/ paths, and GPTBot, ChatGPT-User, PerplexityBot, Perplexity-User, ClaudeBot, Claude-User, and Google-Extended as blocked sitewide.",
 1600,
 900,
);
const diagramFormats = figure(
 'does-linkedin-help-ai-visibility-formats',
 "Four-row matrix showing which LinkedIn formats earn AI citations: Pulse articles and comparisons perform strongest in Google AI Overviews, AI Mode, and Perplexity; original executive feed posts hold a rising share in ChatGPT Search and AI Overviews; company pages earn branded and entity citations; reshares are rarely cited and Gemini cites LinkedIn at 0% to 0.01% across 2026 studies.",
 1600,
 900,
);

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${faqId(item.heading)}">${item.label}</a></li>`).join('')}</ol></nav>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="${faqId(H1)}" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Yash Kumar</a>, Co-founder and CEO, Nakama Growth</p>
${coverHtml}
<p>Does LinkedIn help AI visibility? Yes, mainly for B2B, professional, and SaaS buyer queries, and mostly through public LinkedIn Pulse articles, original feed posts, and company pages rather than reshares. Citation share depends heavily on the AI engine and time period: Google AI Overviews, Google AI Mode, Perplexity, and ChatGPT all cite LinkedIn, while Gemini cites it almost never.</p>
<p>For <a href="https://www.nakama.in/services/geo">GEO</a> and <a href="https://www.nakama.in/services/aeo">AEO</a> programs in India and global B2B markets, we treat LinkedIn as a targeted B2B authority and entity channel, not a replacement for your own site. When buyers search for software comparisons or brand verification, public LinkedIn pages earn citations quickly. For consumer retail or Gemini-first audiences, other channels matter more.</p>
<blockquote><p><strong>Key takeaways</strong></p><ul><li><strong>Where it works:</strong> Google AI Mode, Google AI Overviews, Perplexity, and ChatGPT cite LinkedIn for B2B tech, SaaS, education, and professional queries. Gemini cites LinkedIn at 0% to 0.01% across every 2026 study that tracks it.</li><li><strong>What gets cited:</strong> Pulse articles led early-2026 studies, while original feed posts gained share on ChatGPT and AI Overviews in late 2026. Company pages appear consistently on branded and entity lookups. Reshares rarely get cited.</li><li><strong>Who gets cited:</strong> Individual executives earn most feed-post citations, while company pages hold their own on Perplexity, entity lookups, and Pulse articles. Likes and follower counts show near-zero correlation with AI citations.</li></ul></blockquote>
<blockquote><p><strong>How we checked</strong></p><p>This guide reviews 2026 studies from Semrush, Profound, Meltwater, OtterlyAI, cloro, Goodie AI, BrightEdge, Promptwatch, Knowatoa, Suff Digital, Rock The Rankings, and First Page Digital, plus a live read of <code>https://www.linkedin.com/robots.txt</code> and public LinkedIn HTML on 22 Dec 2026. These publishers sell AI tracking tools or agency services, and each used its own prompt set, window, and metric. Every study is reported separately with its date and sample, never combined. Nakama Growth client placements and our 16 Dec 2026 OpenSEO US snapshot are labeled separately as small-sample observations. All figures and URLs were verified on 22 Dec 2026.</p></blockquote>
${toc}
${h2("Does LinkedIn help AI visibility?")}
<p>LinkedIn helps AI visibility when you publish original, public B2B content that answers buyer questions directly, though its citation share shifted meaningfully across 2026.</p>
<p>Early-2026 studies placed LinkedIn near the top of AI search citations. <a href="https://www.semrush.com/blog/linkedin-ai-visibility-study/" target="_blank" rel="noopener">Semrush (Mar 2026)</a> analyzed 325,000 prompts across 12 industries (Jan-Feb 2026, with LinkedIn) and ranked LinkedIn #2 across ChatGPT Search, Google AI Mode, and Perplexity (~11% of responses), with semantic similarity of 0.57-0.60 versus Reddit (0.53-0.54) and Quora (0.435).</p>
<p>Professional-query data told a similar story. <a href="https://www.tryprofound.com/blog/linkedin-is-the-most-cited-domain-for-professional-queries-in-ai-search" target="_blank" rel="nofollow noopener">Profound (Mar 2026)</a> (1.4M citations, six models) ranked LinkedIn #1 for professional queries and tracked its ChatGPT rank rising from ~#11 (Nov 2025) to ~#5 (Feb 2026). A later <a href="https://enterprise.semrush.com/resources/article/linkedin-youtube-ai-search/" target="_blank" rel="noopener">Semrush Enterprise report (Aug 2026)</a> (~126M US prompts) showed single LinkedIn pieces cited across 517 to 557 separate prompts.</p>
<p>Later-2026 data is more selective. On 116 fixed prompts tracked monthly across four engines, <a href="https://cloro.com/blog/linkedin-articles-vs-posts/" target="_blank" rel="nofollow noopener">cloro (Oct 2026)</a> found LinkedIn's answer share dropped from 13.8% (Feb) to 4.8% (Jul), ranking #14 overall (1.61% of 390,151 August answers) behind YouTube (14.07%) and Reddit (11.30%).</p>
<p>B2B SaaS buyer prompts still show meaningful LinkedIn presence, especially in Google's AI surfaces. <a href="https://www.rocktherankings.com/research/linkedin-g2-ai-search-citations" target="_blank" rel="nofollow noopener">Rock The Rankings (Dec 2026)</a> (177,688 B2B SaaS buyer answers) found LinkedIn in 10.2% of AI Mode answers, 4.9% of AI Overviews, 4.8% of Perplexity answers, and 1.0% of ChatGPT answers, compared with G2 at 7.5%-9.3% across every engine.</p>
<p>LinkedIn is no longer an automatic #2 shortcut across every query. It remains a strong B2B layer alongside <a href="https://www.nakama.in/journal/does-youtube-help-ai-visibility">YouTube for AI visibility</a> and <a href="https://www.nakama.in/services/reddit">Reddit, Quora, and the niche communities AI engines cite</a>. Our data guide answers <a href="https://www.nakama.in/journal/does-reddit-help-ai-visibility">whether Reddit helps AI visibility</a>.</p>
${h2("Which AI engines cite LinkedIn?")}
<p>Google AI Mode, Google AI Overviews, Perplexity, and ChatGPT all cite LinkedIn, while Gemini cites it near zero in every 2026 study. Compare engines within a row, never across studies, because denominators differ.</p>
<div class="article-table"><table><thead><tr><th scope="col">Study (date)</th><th scope="col">Sample and metric</th><th scope="col">AI Mode</th><th scope="col">AI Overviews</th><th scope="col">Perplexity</th><th scope="col">ChatGPT</th><th scope="col">Gemini</th></tr></thead><tbody>
<tr><td>Semrush (Mar 2026)</td><td>325K prompts (% responses)</td><td>13.5%</td><td>Not tracked</td><td>5.3%</td><td>14.3%</td><td>Not tracked</td></tr>
<tr><td><a href="https://otterly.ai/blog/linkedin-ai-search-citations-study/" target="_blank" rel="nofollow noopener">OtterlyAI</a> (Jun 2026)</td><td>1.31M LinkedIn cites (% share)</td><td>9.0%</td><td>22.2%</td><td>43.3%</td><td>18.7%</td><td>0.01%</td></tr>
<tr><td><a href="https://knowatoa.com/reports/linkedin-citations" target="_blank" rel="nofollow noopener">Knowatoa</a> (Jun 2026)</td><td>90-day multi-engine (% all cites)</td><td>1.3%</td><td>1.1%</td><td>0.7%</td><td>0.2%</td><td>Not listed</td></tr>
<tr><td><a href="https://www.meltwater.com/en/intelligence-hub/ai-search-visibility-report-august-2026" target="_blank" rel="noopener">Meltwater</a> (Sep 2026)</td><td>~7.3M cites, consumer mix (count)</td><td>13,855</td><td>8,232</td><td>69,302 (~69%)</td><td>0</td><td>0</td></tr>
<tr><td><a href="https://www.suffdigital.com/resources/data-studies/linkedin-citations-ai-business-answers" target="_blank" rel="nofollow noopener">Suff Digital</a> (Sep 2026)</td><td>4,966 business answers (% answers)</td><td>2.6%</td><td>2.5%</td><td>4.0%</td><td>0.3%</td><td>0.0%</td></tr>
<tr><td>Rock The Rankings (Dec 2026)</td><td>177,688 SaaS answers (% answers)</td><td>10.2%</td><td>4.9%</td><td>4.8%</td><td>1.0%</td><td>0.0%</td></tr>
<tr><td>Nakama Growth OpenSEO (16 Dec 2026)</td><td>110 US agency answers (small sample)</td><td>3 (4 cites)</td><td>9</td><td>Not tracked</td><td>1 (branded)</td><td>0</td></tr>
</tbody></table></div>
<p>Three patterns hold across these datasets:</p>
<ul><li><strong>Google AI Mode and AI Overviews are reliable B2B surfaces.</strong> AI Mode hit 10%+ in 16 of 40 SaaS categories (up to 44.8%) in Rock The Rankings, and 12 of 13 LinkedIn-citing answers in our 16 Dec OpenSEO run came from Google AI Overviews or AI Mode, reinforcing <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews">Google AI Overviews</a> and <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-mode">Google AI Mode</a> work.</li><li><strong>Perplexity cites LinkedIn heavily.</strong> Perplexity captured 43.3% of LinkedIn citations in OtterlyAI and 69,302 of LinkedIn's 100,200 citations in Meltwater's August report (Copilot 3,941, Grok 3,540, Claude 699).</li><li><strong>ChatGPT depends on category, and Gemini stays near zero.</strong> <a href="https://www.brightedge.com/resources/weekly-ai-search-insights/linkedin-pages-chatgpt-cites" target="_blank" rel="noopener">BrightEdge (Dec 2026)</a> shows LinkedIn taking 12.7% of US ChatGPT education citations (#2 behind bls.gov at 25.2%), 6.0% in insurance, and 5.5% in B2B tech, versus 0.2% in e-commerce. Gemini cited LinkedIn 0 times in Meltwater August, Suff Digital, Rock The Rankings, and our OpenSEO run, and once in 56,423 answers in cloro.</li></ul>
${h2("Can AI crawlers read LinkedIn pages?")}
<p>Yes, for approved search crawlers. A live read of <a href="https://www.linkedin.com/robots.txt" target="_blank" rel="noopener"><code>linkedin.com/robots.txt</code></a> on 22 Dec 2026 (last modified 18 Dec 2026) disproves the claim that LinkedIn blocks all AI bots: LinkedIn allows major search and AI-search crawlers on public <code>/pulse/</code>, <code>/posts/</code>, <code>/company/</code>, <code>/in/</code>, and <code>/newsletters/</code> paths while blocking training bots and unnamed crawlers sitewide.</p>
${diagramCrawler}
<div class="article-table"><table><thead><tr><th scope="col">User agent</th><th scope="col"><code>robots.txt</code> rule (22 Dec 2026)</th><th scope="col"><code>/pulse/</code>, <code>/posts/</code>, <code>/company/</code>, <code>/in/</code>, <code>/newsletters/</code></th><th scope="col"><code>/feed/update/</code></th></tr></thead><tbody>
<tr><td><code>Googlebot</code></td><td>Path-level disallows only</td><td>Allowed</td><td>Disallowed</td></tr>
<tr><td><code>Bingbot</code></td><td>Identical to <code>Googlebot</code></td><td>Allowed</td><td>Disallowed</td></tr>
<tr><td><code>Applebot</code></td><td>Path-level disallows only</td><td>Allowed</td><td>Allowed</td></tr>
<tr><td><code>OAI-SearchBot</code></td><td>Path-level disallows only</td><td>Allowed</td><td>Allowed</td></tr>
<tr><td><code>Claude-SearchBot</code></td><td>Identical to <code>OAI-SearchBot</code></td><td>Allowed</td><td>Allowed</td></tr>
<tr><td><code>GPTBot</code>, <code>ChatGPT-User</code></td><td><code>Disallow: /</code></td><td>Blocked</td><td>Blocked</td></tr>
<tr><td><code>PerplexityBot</code>, <code>Perplexity-User</code></td><td><code>Disallow: /</code></td><td>Blocked</td><td>Blocked</td></tr>
<tr><td><code>ClaudeBot</code>, <code>Claude-User</code></td><td><code>Disallow: /</code></td><td>Blocked</td><td>Blocked</td></tr>
<tr><td><code>Google-Extended</code></td><td><code>Disallow: /</code></td><td>Blocked</td><td>Blocked</td></tr>
<tr><td><code>CCBot</code>, <code>Bytespider</code>, <code>Meta-ExternalAgent</code>, <code>*</code></td><td><code>Disallow: /</code></td><td>Blocked</td><td>Blocked</td></tr>
</tbody></table></div>
<p>LinkedIn's AI search strategist confirmed this breakdown on <a href="https://searchengineland.com/linkedin-content-ai-search-discover-retrieve-cite-504058" target="_blank" rel="noopener">Search Engine Land (10 Dec 2026)</a>. Three technical details matter:</p>
<ul><li><strong><code>robots.txt</code> governs crawling, not index mechanics.</strong> LinkedIn blocks <code>PerplexityBot</code> sitewide, yet Perplexity cites LinkedIn heavily. Search Engine Land cited Cloudflare's findings on undeclared crawlers, and engines also use search indexes and third-party feeds.</li><li><strong>Public HTML loads without login.</strong> In indicative logged-out checks on 22 Dec 2026, public Pulse articles returned full HTML with <code>Article</code> JSON-LD (<code>isAccessibleForFree: true</code>), feed posts returned readable text with <code>DiscussionForumPosting</code> JSON-LD, and company pages returned About text with <code>Organization</code> JSON-LD. A <code>GPTBot</code> user agent got HTTP 999 on every sample. All tested pages carried <code>noarchive</code>, affecting caching rather than indexing.</li><li><strong>Newsletters resolve to Pulse, and <code>/advice/</code> is retired.</strong> Newsletter index pages (<code>/newsletters/</code>) link to <code>/pulse/</code> editions where the readable body lives. Bare <code>/advice/</code> now 301-redirects to <code>/top-content/</code>, retiring old collaborative-article tactics.</li></ul>
${h2("Which LinkedIn pages get cited: Pulse articles, feed posts, or company pages?")}
<p>Pulse articles led early-2026 studies, while feed posts caught up or surpassed Pulse in late-2026 snapshots, especially on ChatGPT. Company pages consistently hold 10% to 34% on entity and branded prompts.</p>
${diagramFormats}
<div class="article-table"><table><thead><tr><th scope="col">Study (date)</th><th scope="col">Scope</th><th scope="col">Pulse (<code>/pulse/</code>)</th><th scope="col">Posts (<code>/posts/</code>)</th><th scope="col">Company (<code>/company/</code>)</th><th scope="col">Profiles (<code>/in/</code>)</th></tr></thead><tbody>
<tr><td>Semrush (Mar 2026)</td><td>3 engines, Jan-Feb</td><td>50-66%</td><td>15-28%</td><td>By publisher</td><td>By publisher</td></tr>
<tr><td>OtterlyAI (Jun 2026)</td><td>1.31M cites, 6 engines</td><td>72.2% (8.5/URL)</td><td>26.1% (5.9/URL)</td><td>Not split</td><td>1.7%</td></tr>
<tr><td>Knowatoa (Jun 2026)</td><td>7 platforms, 90 days</td><td>56.8%</td><td>15.6%</td><td>9.3% (ChatGPT 48.6%)</td><td>2.7%</td></tr>
<tr><td><a href="https://promptwatch.com/data/linkedin-citation-page-types-august-2026" target="_blank" rel="nofollow noopener">Promptwatch</a> (Sep 2026)</td><td>Aug, 4 engines (ChatGPT / AI Mode)</td><td>30.4% (3.7% / 34.7%)</td><td>27.8% (26.5% / 24.4%)</td><td>18.1% (33.7% / 13.5%)</td><td>Outside top 3</td></tr>
<tr><td><a href="https://higoodie.com/blog/linkedin-ai-search-visibility-study/" target="_blank" rel="nofollow noopener">Goodie AI</a> (Oct 2026)</td><td>219,351 cites, 9 engines</td><td>78% (3.6x posts)</td><td>22%</td><td>Split by format</td><td>Split by format</td></tr>
<tr><td>cloro (Oct 2026)</td><td>366,217 answers, Oct</td><td>35.9%</td><td>51.8%</td><td>Remainder</td><td>Remainder</td></tr>
<tr><td><a href="https://otterly.ai/blog/geo-experiment-linkedin-ai-search-impact/" target="_blank" rel="nofollow noopener">OtterlyAI Exp.</a> (Nov 2026)</td><td>2,846 cites, Sep-Oct</td><td>46.7% (AI Mode 68.2%)</td><td>49.9% (ChatGPT 66.4%)</td><td>Remainder</td><td>Remainder</td></tr>
<tr><td><a href="https://www.firstpagedigital.sg/resources/ai-seo/is-linkedin-pulse-worth-it-for-ai-search/" target="_blank" rel="nofollow noopener">First Page Digital</a> (Nov 2026)</td><td>Ahrefs, Nov 2025-Nov 2026</td><td>AIO 56% to 12.4%; ChatGPT 35.4% to 5.6%</td><td>Led 5 of 6 samples</td><td>Remainder</td><td>Remainder</td></tr>
<tr><td>BrightEdge (Dec 2026)</td><td>US ChatGPT, Oct-Nov</td><td>18.1%</td><td>43.9%</td><td>14.5%</td><td>3.4% (Jobs 6.5%)</td></tr>
</tbody></table></div>
<p>Two practical conclusions follow:</p>
<ul><li><strong>Pulse still wins per-URL efficiency and AI Mode share.</strong> <a href="https://www.meltwater.com/en/blog/linkedin-ai-visibility-questions" target="_blank" rel="noopener">Meltwater's 9.5M-citation FAQ</a> found text posts were 72% of cited formats by volume, yet Pulse articles earned 6.5x more citations per piece. In Rock The Rankings, 5 of the 6 LinkedIn URLs inside any category's top 50 cited pages were Pulse "best X" listicles (top URL: 576 answers).</li><li><strong>ChatGPT rotated toward posts and company pages.</strong> Profound saw ChatGPT's profile share drop from 33.9% to 14.5% (Nov 2025-Feb 2026) while posts rose to 26.0%. By December, BrightEdge put member posts at 43.9% on US ChatGPT (up sharply from <a href="https://www.brightedge.com/resources/weekly-ai-search-insights/profiles-over-posts-chatgpt-google-ai-overviews" target="_blank" rel="noopener">BrightEdge's August 2026 report</a>, which logged ~80% entity and jobs pages versus ~12% posted content).</li></ul>
${h2("Personal profiles or company pages: who gets cited more?")}
<p>Individual members earn most feed-post citations, while company pages perform strongly on Perplexity, branded entity queries, and Pulse articles.</p>
<ul><li><strong>Feed posts belong to people:</strong> Goodie AI (Oct 2026) found personal profiles captured 73% of feed-post citations (86% in AI Overviews). <a href="https://www.linkedin.com/business/marketing/blog/ai-search/new-meltwater-research-shares-5-insights-from-9-million-citations" target="_blank" rel="noopener">Meltwater and LinkedIn (May 2026)</a> reported 75% individual members versus 25% company pages across 9.5M citations, and OtterlyAI logged 91.7% named individuals.</li><li><strong>Pulse splits evenly:</strong> Goodie AI found Pulse citations split 51% personal and 49% company pages (83,973 company-page article citations versus 12,669 feed-post citations).</li><li><strong>Engines diverge by publisher:</strong> Semrush found company pages led Perplexity (59%), while individuals led ChatGPT Search (59%) and AI Mode (59%). BrightEdge's August report added that entity prompts drove 14.0% of LinkedIn's ChatGPT citations versus under 5% for YouTube or Reddit.</li></ul>
<p>Operational rule: publish original feed posts from founders and experts, publish structured Pulse comparisons from executive profiles or the company page, and keep your company About copy aligned with your homepage.</p>
${h2("Why do the 2026 LinkedIn AI studies disagree?")}
<p>The 2026 LinkedIn AI studies disagree because they measure different prompt mixes, time windows, citation denominators, and content freshness. Those four variables explain why one study calls LinkedIn #2 in AI search while another puts it at 1.6% of answers:</p>
<ol><li><strong>Prompt mix:</strong> Career and B2B prompts cite LinkedIn far more than consumer retail (Meltwater August) or general services (Suff Digital: 4.8% on careers, 0 of 854 on "best services").</li><li><strong>Timing and engine shifts:</strong> Pulse listicles peaked in H1 2026 before ChatGPT and AI Mode re-weighted feed posts and other domains in H2.</li><li><strong>Metric definitions:</strong> "Share of LinkedIn citations" (OtterlyAI: Perplexity 43.3%) and "% of all AI answers citing LinkedIn" (Rock The Rankings: Perplexity 4.8%) measure different denominators.</li><li><strong>Freshness:</strong> Meltwater found 48% of cited LinkedIn content was under three months old (only 12% older than a year), and BrightEdge noted most individual LinkedIn URLs are cited once or twice.</li></ol>
${h2("How do you write LinkedIn content that AI engines actually cite?")}
<p>To apply LinkedIn for AEO and GEO effectively, treat every public Pulse article, feed post, and company page as an extractable reference page rather than a social teaser.</p>
${h3("1. Structure Pulse articles for extraction (LinkedIn Pulse SEO and LinkedIn articles SEO)")}
<ul><li><strong>Target 800 to 2,000 words:</strong> Semrush found 500-2,000 words cited most; OtterlyAI's median cited Pulse piece was 1,021 words, and Meltwater's top median was 1,725 words (raw length correlation is near zero at <code>r = 0.03</code>).</li><li><strong>Use question H2s and specifics:</strong> Meltwater found 92% of top-cited articles used clear headings, 75% named specific tools or companies, and 67% included hard numbers. Open each H2 with a 1-to-2 sentence direct answer naming the product explicitly.</li><li><strong>Prioritize comparisons and pricing guides:</strong> Keep Pulse drafts distinct from your blog so you do not duplicate your own site verbatim.</li></ul>
${h3("2. Publish original executive feed posts")}
<ul><li><strong>Skip reshares:</strong> Semrush found ~95% of cited posts were original and ~5% were reshares.</li><li><strong>Stay practical:</strong> 54%-64% of cited posts in Semrush shared educational advice, with 50-299 words taking the largest share (OtterlyAI median: 185 words). Avoid generic AI filler, especially after LinkedIn's July 2026 "AI slop" feedback signal.</li><li><strong>Cadence beats viral likes:</strong> About 75% of cited authors in Semrush posted 5+ times in four weeks, yet the median cited post had 15-25 reactions and at most 1 comment (OtterlyAI likes correlation: <code>r = -0.06</code>). Set every post to "Anyone" (public).</li></ul>
${h3("3. Align your company page for entity lookups (SEO for LinkedIn company page)")}
<p>Match your one-sentence category definition, core services, target market (such as India and global B2B SaaS), and headquarters word-for-word across your LinkedIn About section, homepage, G2, Capterra, and Crunchbase. State what you sell and who you serve in the opening two sentences.</p>
${h3("4. Pair LinkedIn with owned pages, YouTube, and Reddit")}
<p>AI engines corroborate claims across domains before building shortlists. Pair LinkedIn with owned comparison pages, <a href="https://www.nakama.in/journal/does-youtube-help-ai-visibility">YouTube explainers</a>, <a href="https://www.nakama.in/services/reddit">Reddit, Quora, and the niche communities AI engines cite</a>, and <a href="https://www.nakama.in/journal/review-sites-cited-by-chatgpt">review sites cited by ChatGPT and AI Mode</a>, plus <a href="https://www.nakama.in/journal/does-digital-pr-help-ai-visibility">digital PR and earned media</a>.</p>
${h2("When is LinkedIn worth prioritizing for AI visibility (and when is it not)?")}
<p>LinkedIn fits B2B SaaS, education, HR tech, and enterprise services in India and globally, and is low priority for consumer retail or Gemini-heavy programs.</p>
<div class="article-table"><table><thead><tr><th scope="col">Scenario</th><th scope="col">Priority</th><th scope="col">Why (2026 evidence)</th><th scope="col">Better primary focus if low</th></tr></thead><tbody>
<tr><td>B2B SaaS and tech (India + global)</td><td>High</td><td>10.2% of AI Mode SaaS answers (Rock The Rankings); 5.5% of B2B tech ChatGPT cites (BrightEdge Dec).</td><td>Pair with G2/Capterra, YouTube demos, owned comparisons.</td></tr>
<tr><td>Education, careers, training</td><td>High</td><td>12.7% of US ChatGPT education cites, #2 behind bls.gov (BrightEdge Dec); 4.8% of careers (Suff Digital).</td><td>Pair with YouTube and outcome pages.</td></tr>
<tr><td>B2B agencies and consulting</td><td>Medium-High</td><td>Company pages appear on branded/alternatives prompts; Pulse guides appear in AI Overviews (Nakama Growth OpenSEO).</td><td>Suff Digital found 0 of 854 general "best services" answers cited LinkedIn; build owned service pages first.</td></tr>
<tr><td>Consumer e-commerce, D2C</td><td>Low</td><td>0.2% of e-commerce and 0.4% of entertainment ChatGPT cites (BrightEdge Dec).</td><td>Product pages, Reddit threads, YouTube reviews.</td></tr>
<tr><td>Gemini-focused audiences</td><td>Low</td><td>0%-0.01% across OtterlyAI, Meltwater Aug, cloro, Suff Digital, Rock The Rankings, and Nakama Growth OpenSEO.</td><td>Google Search fundamentals, YouTube, editorial/review sites.</td></tr>
</tbody></table></div>
<p>Keep classic Google rankings in perspective too. In OtterlyAI's November 2026 experiment (240 pieces across 60 topics), LinkedIn earned 107 AI citations (99.1% from Copilot and Perplexity), yet 0 of 240 ranked in classic Google organic results for tracked prompts. LinkedIn complements <a href="https://www.nakama.in/services/content">editorial content on your own domain</a>.</p>
${h2("How can you tell if LinkedIn is earning AI citations?")}
<p>You can tell if LinkedIn is earning AI citations by tracking 20 to 50 buyer prompts across AI engines for 30 days and logging cited <code>/pulse/</code>, <code>/posts/</code>, and <code>/company/</code> URLs, because LinkedIn's native analytics only measure in-app impressions and reactions.</p>
<ol><li><strong>Baseline 20 to 50 buyer prompts by engine:</strong> Check category, alternatives, pricing, and branded prompts across Google AI Overviews, AI Mode, ChatGPT, and Perplexity, logging cited <code>/pulse/</code>, <code>/posts/</code>, and <code>/company/</code> URLs. See <a href="https://www.nakama.in/journal/track-brand-mentions-in-ai-search">how to track brand mentions in AI search</a>.</li><li><strong>Separate branded from discovery citations:</strong> Company pages on "What is [Brand]?" confirm entity clarity; Pulse or executive posts on "Best [Category] tools" measure buyer discovery.</li><li><strong>Re-sample weekly and check GA4 referrals:</strong> Ship 2-4 Pulse pieces and 4-8 original executive posts, re-check weekly, and monitor LinkedIn referral clicks to commercial pages.</li></ol>
${h2("What does LinkedIn for AI visibility look like in practice?")}
<p>Two live observations from Nakama Growth show how LinkedIn surfaces inside real AI answers:</p>
<p><strong>Nakama Growth client placement (Inventive AI, B2B SaaS):</strong> On our <a href="https://www.nakama.in/work">client work page</a>, we document four live placements for Inventive AI (AI RFP software). For <em>"Top RFP Software in 2026,"</em> Google's AI Overview cited our LinkedIn comparison right under its Inventive AI recommendation. On the same page, a recreated Perplexity answer for <em>"Best Responsive Alternatives"</em> highlights Inventive AI with the LinkedIn source shown (<em>"LinkedIn: Best Responsive Alternatives in 2026"</em>).</p>
<p><strong>Nakama Growth small-sample observation (16 Dec 2026, OpenSEO US tracker):</strong> Across 110 completed US answers (ChatGPT, Gemini, AI Overviews, AI Mode), 13 answers cited LinkedIn (14 citations): 9 in AI Overviews, 3 in AI Mode (4 citations), 1 in ChatGPT, and 0 in Gemini. By URL type, that split into 7 <code>/company/</code> pages, 6 <code>/pulse/</code> articles, and 1 <code>/posts/</code> update, with neutral agency prompts ("best GEO agencies," pricing, "GEO vs. AEO vs. SEO") repeatedly citing Pulse guides in AI Overviews.</p>
<p>On branded entity prompts in the same run, Nakama Growth's company page (<code>in.linkedin.com/company/nakama-growth</code>) was cited #1 on ChatGPT for <em>"What is Nakama Growth?"</em>, #2 on AI Overviews for <em>"What is Nakama Growth?"</em>, #3 on AI Overviews for <em>"Is Nakama Growth a good GEO agency for SaaS companies?"</em>, and #2 on AI Mode for <em>"How much does Nakama Growth charge?"</em>.</p>
${h2("Frequently asked questions about LinkedIn and AI visibility")}
${faqHtml(0)}
${faqHtml(1)}
${faqHtml(2)}
${faqHtml(3)}
${faqHtml(4)}
${faqHtml(5)}
${faqHtml(6)}
${h2("Next step")}
<p>Want to see whether AI engines already cite LinkedIn in your category, and which third-party sources (LinkedIn, YouTube, Reddit, or review sites) you are missing? <a href="https://www.nakama.in/services/ai-visibility-audit#free-ai-visibility-check">Start with a free AI visibility check</a>, explore our <a href="https://www.nakama.in/services/geo">GEO services</a> and <a href="https://www.nakama.in/services/content">editorial content work</a>, review live <a href="https://www.nakama.in/work">client placements</a>, or <a href="https://www.nakama.in/pricing#quote">request a quote</a>.</p>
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

export const doesLinkedinHelpAiVisibilityArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: H1,
 description: DESCRIPTION,
 readTime: `${Math.max(2, Math.round(plainWords / 220))} min read`,
 motif: 'guide',
 llmsDescription: '2026 data on which AI engines cite LinkedIn, live linkedin.com/robots.txt crawler access, Pulse vs. feed posts vs. company pages, and how B2B teams earn LinkedIn AI citations.',
 metaTitle: TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: 'Yash Kumar',
 /** PREVIEW false: indexable, and this note is listed in the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 nofollow: PREVIEW,
 nextSlug: 'does-youtube-help-ai-visibility',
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

