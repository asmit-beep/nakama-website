import type {Article} from './articles';
import {stripJournalCta} from './cta';

/**
 * Journal post: Does Digital PR Help AI Visibility. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible freshness line, JSON-LD,
 * og/article times and the sitemap lastmod via `date`.
 * Publish dates are set to the real ship time in the final commit before merge.
 * PREVIEW false (as on the LinkedIn post): indexable once merged, and listed in the sitemap, llms files, RSS, resources and the author index.
 * Hero/OG (Gate-mark) and the 2 data charts are wired in.
 */
const PUBLISHED_AT = '2026-12-23T22:49:34+05:30';
const MODIFIED_AT = '2026-12-23T22:49:34+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const SLUG = 'does-digital-pr-help-ai-visibility';
const TITLE = 'Does Digital PR Help AI Visibility? What the 2026 Data Shows';
const H1 = 'Does Digital PR Help AI Visibility? What the 2026 Data Shows';
const DESCRIPTION = 'Digital PR helps AI visibility when it earns third-party coverage on sites AI engines cite; paid advertorials are 0.3% of citations. See the 2026 data.';
const FRESHNESS = `Updated ${shortDate(MODIFIED_AT)}`;
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const HERO_ALT = "Nakama Growth Journal cover for Does Digital PR Help AI Visibility? What the 2026 citation data shows, highlighting Muck Rack October 2026 AI citation shares: about 84% earned and third-party sources, 22.2% editorial journalism, 1.0% wire press releases, and 0.3% paid and advertorials.";
const OG_ALT = HERO_ALT;
const HERO_PNG = `${CANONICAL}/hero.png`;
const OG_URL = `${CANONICAL}/og.png`;
const AUTHOR_URL = 'https://www.nakama.in/authors/yash-kumar';
const CRUMB = 'Does Digital PR Help AI Visibility';

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string; aHtml?: string}[] = [
 {
  q: "Does digital PR help a brand get recommended by ChatGPT and Google AI Mode?",
  a: "Yes, digital PR can help when it earns genuine third-party coverage and mentions on pages that ChatGPT and Google AI Mode already cite for your buyers' questions. It is one input, not a guarantee. Paid advertorials are 0.3% of AI citations in Muck Rack's October 2026 data, so earned coverage matters far more than paid placement.",
 },
 {
  q: "Why do people say 84% of AI citations come from earned media when journalism is only 22%?",
  a: "Muck Rack's 84% earned media figure uses a broad definition that includes journalism, academic research, government and NGO sources, encyclopedic sites like Wikipedia, social platforms, and third-party corporate content. Journalism alone is 22.2% of citations in its October 2026 chart, while third-party corporate content is 25.1%.",
 },
 {
  q: "Do press releases help AI visibility in 2026?",
  a: "Rarely on their own. Press releases are 1% of AI citations in Muck Rack's October 2026 chart, and BuzzStream found syndicated press releases at 0.04% of 4 million citations. Omniscient Digital found wire URLs retrieved more often on branded prompts, 5.0% versus 0.7% on non-branded prompts, so releases mainly support branded questions.",
 },
 {
  q: "Do unlinked brand mentions count for AI visibility, or do I need a backlink?",
  a: "Unlinked mentions appear to count. In Ahrefs' study of 75,000 brands, brand web mentions correlated with AI Overview brand visibility at 0.664, compared with 0.218 for backlinks. This is a correlation, not proof of cause, but it suggests being mentioned across the web matters more than the link itself.",
 },
 {
  q: "Are paid advertorials or sponsored \"best of\" articles safe for AI search?",
  a: "They carry risk and rarely get cited. Paid and advertorial content is 0.3% of AI citations in Muck Rack's October 2026 data. Since 15 May 2026, Google's spam policies also apply to generative AI responses, and Google lists paid advertorials with links that pass ranking credit as link spam.",
 },
 {
  q: "How long does digital PR take to show up in AI answers?",
  a: "There is no fixed timeline. A placement must be published, crawled and retrieved before it can be cited, and answers vary between runs: Muck Rack found cited domains overlapped only 41% for ChatGPT when the same prompt ran twice in a day. Track repeated runs over several weeks rather than judging from one answer.",
 },
 {
  q: "Should Indian B2B and SaaS brands pitch Indian tech press or global trade publications for AI visibility?",
  a: "Pitch whichever outlets already appear in the AI answers for your buyers' questions in each market. Run your priority prompts for India and for your target markets, list the domains that repeat, and prioritize those. For buying questions, trade and specialist titles tend to matter most, based on Resonance's B2B technology study.",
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

const TOC: {label: string; heading: string}[] = [
 {label: "What does the 2026 data actually say about digital PR and AI visibility?", heading: "What does the 2026 data actually say about digital PR and AI visibility?"},
 {label: "How does earned media drive AI search visibility?", heading: "How does earned media drive AI search visibility?"},
 {label: "How does source mix vary across ChatGPT, Perplexity, Gemini, Claude, Google AI Overviews and AI Mode?", heading: "How does source mix vary across ChatGPT, Perplexity, Gemini, Claude, Google AI Overviews and AI Mode?"},
 {label: "Which digital PR formats actually earn AI citations, and which ones fail or trigger spam risk?", heading: "Which digital PR formats actually earn AI citations, and which ones fail or trigger spam risk?"},
 {label: "Do press releases help AI visibility in 2026?", heading: "Do press releases help AI visibility in 2026?"},
 {label: "Why does Google's May 2026 spam policy matter for digital PR and GEO?", heading: "Why does Google's May 2026 spam policy matter for digital PR and GEO?"},
 {label: "What are the best earned media strategies for AI search?", heading: "What are the best earned media strategies for AI search?"},
 {label: "How should B2B teams in India and globally plan digital PR for AI search?", heading: "How should B2B teams in India and globally plan digital PR for AI search?"},
 {label: "What does Nakama Growth see in client engagements?", heading: "What does Nakama Growth see in client engagements?"},
 {label: "When should you prioritize digital PR over other AI visibility channels?", heading: "When should you prioritize digital PR over other AI visibility channels?"},
 {label: "Frequently asked questions about digital PR and AI visibility", heading: "Frequently asked questions about digital PR and AI visibility"},
];

const faqHtml = (i: number) => `<h3 id="${faqId(FAQS[i].q)}">${FAQS[i].q}</h3>\n<p>${FAQS[i].aHtml ?? FAQS[i].a}</p>`;

const authorBox = `<div class="author-box" id="yash-kumar">
<img src="/authors/yash-kumar-nakama-ceo.webp" srcset="/authors/yash-kumar-nakama-ceo.webp 400w, /authors/yash-kumar-nakama-ceo-800.webp 800w" sizes="96px" alt="Yash Kumar, Co-founder and CEO of Nakama Growth" width="96" height="96" loading="lazy" decoding="async">
<div class="author-box-text">
<p><a href="${AUTHOR_URL}" rel="author">Yash Kumar</a> is Co-founder and CEO of Nakama Growth, an AEO and GEO agency in India that helps B2B and SaaS brands get named when buyers ask ChatGPT, Perplexity, Gemini, Google AI Overviews and AI Mode what to choose. He leads Nakama Growth's work on earning mentions on the sources those tools read.</p>
</div>
</div>`;

/** Hero sits once, right after the byline. Eager, fetchpriority high. Nothing else gets fetchpriority high. */
const coverHtml = `<figure><picture><source srcset="/journal/${SLUG}/hero.webp" type="image/webp"><img src="/journal/${SLUG}/hero.png" alt="${HERO_ALT}" width="1600" height="900" loading="eager" fetchpriority="high" decoding="async"></picture></figure>`;

const figure = (name: string, alt: string, width: number, height: number) =>
 `<figure><picture><source srcset="/journal/${SLUG}/${name}.webp" type="image/webp"><img src="/journal/${SLUG}/${name}.png" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></picture></figure>`;

const chartBreakdown = figure(
 'muck-rack-earned-media-breakdown',
"Horizontal bar chart from Nakama Growth breaking down Muck Rack October 2026 AI citations across 207 million citations: third-party corporate blogs and content 25.1%, journalistic 22.2%, aggregators and encyclopedic 18.3%, owned media 15.2%, government and NGO 9.6%, academic and research 4.4%, social and user-generated content 3.1%, press releases 1.0%, tech platforms 0.8%, and paid and advertorial 0.3%.",
 1600,
 900,
);
const chartSourceMix = figure(
 'ai-engine-source-mix',
"Two-panel chart from Nakama Growth comparing AI citation source mix across six engines in 2026. Left panel shows Muck Rack September 2026 journalism versus third-party corporate citation shares for Perplexity (27.8% vs 20.1%), Claude (23.22% vs 23.5%), ChatGPT (22.0% vs 9.1%), and Gemini (19.9% vs 17.3%). Right panel shows Meltwater November 16 to 30, 2026 earned and news citation share for Claude (34.9%), Perplexity (34.7%), Gemini (30.4%), ChatGPT (29.0%), Google AI Mode (26.9%), and Google AI Overviews (24.4%).",
 1600,
 900,
);

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${faqId(item.heading)}">${item.label}</a></li>`).join('')}</ol></nav>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="${faqId(H1)}" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Yash Kumar</a>, Co-founder and CEO, Nakama Growth</p>
${coverHtml}
<p>Yes, when digital PR earns genuine third-party coverage and brand mentions on sites AI engines already cite, and no, when it relies on wire press releases or paid advertorials. In Muck Rack's October 2026 data, earned and third-party sources make up about 84% of AI citations, journalism 22.2%, and paid advertorials 0.3%. It is one input, not the whole system.</p>
<blockquote><p><strong>Key takeaways</strong></p><ul><li><strong>Earned and third-party sources dominate, but "earned" is broader than news.</strong> Muck Rack's October 2026 report puts earned media at about 84% of AI citations. Inside that total, journalism is 22.2% and third-party corporate content is 25.1%.</li><li><strong>Paid placements and wire releases rarely get cited.</strong> Paid and advertorial content is 0.3% of AI citations. Press releases are 1% in the same October 2026 chart, and BuzzStream found syndicated press releases at 0.04% of 4 million citations.</li><li><strong>Target the outlets AI already cites for your category.</strong> In Resonance's B2B technology study, 3 in 4 media citations on buying questions came from trade and specialist titles, and Muck Rack found most AI citations for a given brand come from only about 20 outlets.</li></ul></blockquote>
<blockquote><p><strong>How we checked</strong></p><p>On 23 Dec 2026 we reviewed Muck Rack's <em>What Is AI Reading?</em> reports from December 2025, May 2026 and October 2026, Meltwater's November 2026 AI search visibility report, Ahrefs' brand visibility correlation studies, Resonance's September 2026 study of earned media in AI answers, BuzzStream's March 2026 study of news publications in AI citations, and Omniscient Digital's October 2026 press release study. We also read Google's Search spam policies, its 15 May 2026 documentation update and its guide to optimizing for generative AI features. Several of these publishers sell PR, outreach or media intelligence products, and each used its own prompt set, time window and source categories, so every figure is reported with its source, date and sample. Correlation studies are labeled as correlational. Nakama Growth client placements are labeled separately as a small set of engagements.</p></blockquote>
${toc}
${h2("What does the 2026 data actually say about digital PR and AI visibility?")}
<p>The 2026 data says AI engines cite earned and third-party sources far more often than anything a brand pays to publish, which is why digital PR can support AI visibility. The headline "84% earned media" needs care: it covers every third-party source a brand does not own, not just news coverage won by a PR team.</p>
<p>Muck Rack's fourth <em>What Is AI Reading?</em> report, published in October 2026, draws on more than 40 million AI responses and 207 million citations across 2026. It reports that <a href="https://media.muckrack.com/documents/What_Is_AI_Reading__Oct_2026.pdf" target="_blank" rel="noopener">about 84% of citations come from earned media</a>, a share that ranged from 82% to 89% across its four editions.</p>
<p>Muck Rack defines earned media as "journalism, academic research, government and NGO sources, encyclopedic sites like Wikipedia, social platforms, and third-party corporate content." A Wikipedia or government page counts toward the 84%, even though no PR team placed it.</p>
${chartBreakdown}
<div class="article-table"><table><thead><tr><th scope="col">Source type (Muck Rack, October 2026)</th><th scope="col">Share of AI citations</th><th scope="col">Counts toward "84% earned media"?</th></tr></thead><tbody>
<tr><td>Third-party corporate blogs and content</td><td>25.1%</td><td>Yes</td></tr>
<tr><td>Journalistic</td><td>22.2%</td><td>Yes</td></tr>
<tr><td>Aggregators and encyclopedic sites (Wikipedia, Britannica and similar)</td><td>18.3%</td><td>Yes</td></tr>
<tr><td>Owned media</td><td>15.2%</td><td>No</td></tr>
<tr><td>Government and NGO</td><td>9.6%</td><td>Yes</td></tr>
<tr><td>Academic and research</td><td>4.4%</td><td>Yes</td></tr>
<tr><td>Social and user-generated content</td><td>3.1%</td><td>Yes</td></tr>
<tr><td>Press releases</td><td>1%</td><td>No</td></tr>
<tr><td>Tech platforms</td><td>0.8%</td><td>No</td></tr>
<tr><td>Paid and advertorial</td><td>0.3%</td><td>No</td></tr>
</tbody></table></div>
<p>Read this way, journalism is about a fifth of citations, and it fell from about 27% in May 2026 to 22% in October 2026. The largest earned category is other companies' content, such as comparison pages, reviews and roundups.</p>
<p>Other large datasets point the same way. <a href="https://www.meltwater.com/en/intelligence-hub/ai-search-visibility-report-november-2026" target="_blank" rel="noopener">Meltwater's November 2026 report</a> analyzed about 131,000 prompts, 15.2 million answers and 111.5 million citations across eight AI platforms. It describes Earned/News as "where PR has the most direct influence", carrying "from about a quarter of AI Overviews' citations to two-fifths of Grok's."</p>
<p>Mentions matter alongside citations. In <a href="https://ahrefs.com/blog/ai-overview-brand-correlation/" target="_blank" rel="noopener">Ahrefs' study of 75,000 brands</a>, brand web mentions showed the strongest correlation with AI Overview brand visibility at 0.664, compared with 0.218 for backlinks. Ahrefs states that correlation is not causation, so this links mentions with visibility without proving cause.</p>
${h2("How does earned media drive AI search visibility?")}
<p>Earned media drives AI search visibility in two ways: AI engines retrieve third-party pages when they answer a question, and a brand that appears across many independent pages becomes easier to describe consistently. Coverage helps most when it answers the questions buyers ask, names the brand clearly, and sits on a domain the engine already uses for that topic.</p>
<p>Retrieval is the first path. The pages an AI engine pulls in to answer a prompt shape both the answer and the cited links, so a trade review that explains who a product is for gives it usable text.</p>
<p>Consistency is the second path. If several independent pages describe a brand with the same category, use case and proof points, the answer is more likely to repeat that description. This is how digital PR can improve how AI describes a brand.</p>
<p>Owned pages still matter. Muck Rack found owned media rose from 13.7% to 15.2% of citations by October 2026, and lists owned product pages and practical guides as one of four routes to broader AI visibility. Earned coverage works best next to clear owned pages, not instead of them.</p>
${h2("How does source mix vary across ChatGPT, Perplexity, Gemini, Claude, Google AI Overviews and AI Mode?")}
<p>Source mix varies sharply by engine. In Muck Rack's September 2026 collection, ChatGPT drew 34.6% of its citations from government and NGO sources, Gemini drew 34.4% from owned media, Perplexity cited journalism most at 27.8%, and Claude relied most on third-party corporate content at 23.5%. Only 212 domains were cited by all four providers.</p>
${chartSourceMix}
<div class="article-table"><table><thead><tr><th scope="col">Engine</th><th scope="col">Largest source type (Muck Rack, Sep 2026)</th><th scope="col">Journalism (Muck Rack, Sep 2026)</th><th scope="col">Third-party corporate content (Muck Rack, Sep 2026)</th><th scope="col">Earned/News, 16 to 30 Nov 2026 (Meltwater)</th></tr></thead><tbody>
<tr><td>ChatGPT</td><td>Government and NGO, 34.6%</td><td>22%</td><td>9.1%</td><td>29.0%</td></tr>
<tr><td>Claude</td><td>Third-party corporate content, 23.5%</td><td>23.22%</td><td>23.5%</td><td>34.9%</td></tr>
<tr><td>Gemini</td><td>Owned media, 34.4%</td><td>19.9%</td><td>17.3%</td><td>30.4%</td></tr>
<tr><td>Perplexity</td><td>Journalism, 27.8%</td><td>27.8%</td><td>20.1%</td><td>34.7%</td></tr>
<tr><td>Google AI Overviews</td><td>Not covered</td><td>Not covered</td><td>Not covered</td><td>24.4%</td></tr>
<tr><td>Google AI Mode</td><td>Not covered</td><td>Not covered</td><td>Not covered</td><td>26.9%</td></tr>
</tbody></table></div>
<p>Compare engines within one study only, because Muck Rack and Meltwater define categories differently.</p>
<ul><li><strong>ChatGPT favors big newsrooms when it cites news.</strong> The median monthly unique visitors of the outlets behind ChatGPT's journalism citations is over 6.5 million, while the other providers cite outlets with fewer than 1 million.</li><li><strong>Claude, Gemini and Perplexity cite smaller outlets.</strong> Muck Rack notes that Claude "is keen to cite small trade and regional outlets, a pitching opportunity many PR pros miss."</li><li><strong>Google AI Overviews gives earned news a smaller, steady share:</strong> 24.4% in late November 2026 in Meltwater's data.</li></ul>
<p>The question also changes the mix. Muck Rack found buyer's guides and reviews account for 45% of citations on best-of questions, and expert analysis for 41% on industry-trend prompts. For how formats differ by engine, see <a href="https://www.nakama.in/journal/which-pages-do-ai-engines-cite">the page types AI engines cite</a>.</p>
${h2("Which digital PR formats actually earn AI citations, and which ones fail or trigger spam risk?")}
<p>Formats that earn independent editorial coverage, original data and inclusion in third-party comparisons fit the 2026 citation data best. Wire press releases and paid advertorials are cited rarely, and paid placements that pass ranking credit or exist mainly to influence AI answers carry Google spam policy risk. The format matters as much as the outlet.</p>
<div class="article-table"><table><thead><tr><th scope="col">Digital PR format</th><th scope="col">What the 2026 data shows</th><th scope="col">Google spam policy risk</th><th scope="col">Best use</th></tr></thead><tbody>
<tr><td>Earned editorial coverage in trade and specialist press</td><td>Journalism is 22.2% of AI citations (Muck Rack, Oct 2026); trade and specialist titles take 74% of media citations on buying questions (Resonance, Sep 2026)</td><td>Low, when coverage is independent</td><td>Category buying questions and long-lived explainers</td></tr>
<tr><td>Original research and data PR</td><td>Muck Rack lists original analysis and expert commentary as the opportunity on industry-trend prompts, where expert analysis is 41% of citations</td><td>Low, when the method is public and findings are accurate</td><td>Giving journalists a reason to cite you, and building a citable source page</td></tr>
<tr><td>Third-party comparison, alternatives and listicle placements</td><td>Third-party corporate content is 25.1% of citations, the largest earned category (Muck Rack, Oct 2026)</td><td>Medium if paid links pass ranking credit; Google lists paid advertorials and links in articles as link spam</td><td>"Best" and "alternatives" questions from buyers</td></tr>
<tr><td>Contributed bylines and expert commentary</td><td>In ChatGPT's Forbes citations, editorial content outperformed the pay-to-play Councils program by about 1.7 to 1 (Muck Rack, Oct 2026)</td><td>Medium if the placement is paid and links pass ranking credit</td><td>Expert answers to category questions on editorially controlled pages</td></tr>
<tr><td>Wire press releases and syndication</td><td>Press releases are 1% of citations (Muck Rack, Oct 2026); syndicated press releases are 0.04% and newswire pages 0.21% (BuzzStream, Mar 2026)</td><td>Low for genuine announcements; Google lists wire and press release service sites as not inconsistent with its site reputation policy</td><td>Announcing news, mostly for branded questions</td></tr>
<tr><td>Paid advertorials and bulk "AI citation" placements</td><td>Paid and advertorial content is 0.3% of AI citations (Muck Rack, Oct 2026)</td><td>High when payment buys links that pass ranking credit, or when placements are made to manipulate generative AI responses</td><td>Exposure to human readers, not AI citations</td></tr>
</tbody></table></div>
<p><strong>Original research earns citations indirectly.</strong> A study gives reporters a finding to write about, and the coverage that follows can become the source engines retrieve.</p>
<p><strong>Third-party comparisons are the biggest earned bucket.</strong> Third-party corporate content covers other companies' blogs and content, where many comparison, alternatives and best-of pages sit.</p>
<p><strong>Paid contributions are not the same as editorial coverage.</strong> Muck Rack found Forbes editorial content ahead of its paid Councils program in almost all query types.</p>
${h2("Do press releases help AI visibility in 2026?")}
<p>Press releases rarely help AI visibility on their own. In Muck Rack's October 2026 chart, press releases are 1% of AI citations, and BuzzStream found press releases on syndicated channels such as Yahoo and MSN at 0.04% of 4 million citations. Releases can support branded questions, but distribution alone is not a citation strategy.</p>
<p>In <a href="https://a.storyblok.com/f/285956001491051/f0e79f943b/muckrack-generativepulse2025-1.pdf" target="_blank" rel="noopener">Muck Rack's December 2025 report</a>, press releases overall were about 6% of citations, up from 1.2% in July 2025, while direct citations to wire domains were about 1%. By <a href="https://media.muckrack.com/documents/What_Is_AI_Reading__May_2026.pdf" target="_blank" rel="noopener">May 2026</a>, press releases were 1.1%, and in October 2026 they were 1%. Keep the definitions apart: the 6% covers press releases overall, not wire pages alone.</p>
<p><a href="https://beomniscient.com/blog/press-releases-ai-search/" target="_blank" rel="nofollow noopener">Omniscient Digital's study</a> of 70,666 AI answers from September to October 2026 found wire URLs retrieved in about 1.2% of answers and cited inline in 0.6%. On prompts that named a brand, wire URLs were retrieved 5.0% of the time, compared with 0.7% on non-branded prompts.</p>
<p>Where a cited release lives differs by engine. Muck Rack found that in about 85% of press release citations, ChatGPT links to the company's own site, compared with 58% for Claude. <a href="https://www.buzzstream.com/blog/news-publications-ai-citations/" target="_blank" rel="nofollow noopener">BuzzStream's study</a> found internal newsroom content at 18.15% of ChatGPT citations but 2.98% overall.</p>
<p>Keep an accurate, crawlable newsroom on your own site, and treat wire distribution as a way to publish news, not to earn AI recommendations. If a release holds original data, the coverage journalists write from it is the part most likely to be cited.</p>
${h2("Why does Google's May 2026 spam policy matter for digital PR and GEO?")}
<p>It matters because Google now applies its spam policies to AI answers as well as rankings. On 15 May 2026, Google clarified that its spam policies apply to generative AI responses in Google Search, including AI Overviews and AI Mode. Paid placements and manipulative link schemes can now be treated as spam in AI answers too.</p>
<p>Google's <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener">spam policies for Google Search</a> define spam as techniques used to deceive users or manipulate Search systems, "such as attempting to manipulate Search systems into ranking content highly or attempting to manipulate generative AI responses in Google Search."</p>
<p>Two existing policies are especially relevant to digital PR:</p>
<ul><li><strong>Link spam.</strong> Google lists "advertorials or native advertising where payment is received for articles that include links that pass ranking credit", and links with optimized anchor text in articles, guest posts, or press releases distributed on other sites.</li><li><strong>Site reputation policy.</strong> This applies where third-party content is published on a host site mainly because of that host's ranking signals. Google notes that wire service or press release service sites, and work of an editorial nature, are not inconsistent with the policy.</li></ul>
<p>Google's <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">guide to optimizing for generative AI features</a> adds: "seeking inauthentic 'mentions' across the web isn't as helpful as it might seem." Safe digital PR is coverage a publisher stands behind editorially, written for readers.</p>
${h2("What are the best earned media strategies for AI search?")}
<p>The best earned media strategies for AI search start from the sources AI engines already cite for your buyers' questions, then earn coverage there with something worth reporting. That usually means trade and specialist publications for buying questions, original data journalists can use, expert commentary on category questions, and consistent brand facts across every placement.</p>
<ol><li><strong>Map the cited sources first.</strong> Run your priority buyer questions across the major AI engines several times and list the domains that keep appearing. Muck Rack found most AI citations for a given brand come from only about 20 outlets.</li><li><strong>Check your pitch list against that map.</strong> In Muck Rack's December 2025 report, the overlap between the most pitched journalists and those most cited by AI engines for a brand was only 2% on average.</li><li><strong>Match outlet type to question type.</strong> <a href="https://www.resonancecrowd.com/research/earned-media-in-ai-answers" target="_blank" rel="nofollow noopener">Resonance's study of earned media in AI answers</a> (24 September 2026, over 1.3 million citations, 116 B2B technology brands) found trade and specialist titles took 48% of media citations overall and 74% on buying questions, while national and business press led reputation questions.</li><li><strong>Lead with original data or a clear expert view</strong> that gives reporters a finding or a quote.</li><li><strong>Keep brand facts identical everywhere.</strong> Use the same category name, product description and proof points in every placement.</li><li><strong>Plan for shelf life.</strong> In Resonance's data, the typical trade article was about nine months old when cited, compared with 18 days for tech news (trade figure from a small sample of dated articles).</li></ol>
${h2("How should B2B teams in India and globally plan digital PR for AI search?")}
<p>B2B teams in India and globally should plan digital PR around the publications that already appear in their category's AI answers, not around logo value. For Indian SaaS and tech companies selling at home and abroad, that often means Indian startup and technology publications, category trade titles, and global comparison pages.</p>
<p>A practical sequence:</p>
<ol><li><strong>Build a prompt list from real buyer questions,</strong> from category to comparison, alternatives and pricing.</li><li><strong>Audit live answers by market.</strong> Run the prompts for India and each target market, and record which domains appear, on which engine, and for which question.</li><li><strong>Shortlist about 20 outlets per brand,</strong> favoring domains that repeat and have real readers.</li><li><strong>Pitch the shortlist with evidence,</strong> such as data or an expert view, and pair coverage with comparison visibility for "best" and "alternatives" questions.</li><li><strong>Repeat and measure</strong> over several weeks, not after one check.</li></ol>
<p>Expect coverage first and AI visibility later, because a placement must be published, crawled and retrieved before it can be cited. Muck Rack found that when the same prompt was asked twice on the same day, cited domains overlapped 94% for Perplexity, 56% for Claude, 45% for Gemini and 41% for ChatGPT.</p>
<p>Measure brand mentions in answers, citations of the placements you earned, branded queries in Google Search Console, and "How did you hear about us?" answers separately.</p>
${h2("What does Nakama Growth see in client engagements?")}
<p>In Nakama Growth client engagements, the third-party placements we document are comparison, alternatives and listicle pages that AI answers cited, not newsroom press coverage. They come from a small set of engagements and are reported separately from the studies above.</p>
<p>Our <a href="https://www.nakama.in/work">client work page</a> documents placements for Synup, StarAgile, Inventive AI, HubEngage and BacklinkOS, including comparison and alternatives placements that AI answers cited.</p>
<p>For <a href="https://www.nakama.in/work/synup">Synup</a>, we published answer-first comparison content where AI engines already look, with one consistent product story, and checked four engines every week. Between 24 August and 29 November 2026, AI engines named Synup in 95 AI answers and named it first in 38.</p>
<p>For <a href="https://www.nakama.in/work/staragile">StarAgile</a>, we audited which source types AI engines already cited, then built comparison guides, community answers and expert articles with the same proof points. Over 19 August to 9 November 2026, AI engines named StarAgile first in 45 answers.</p>
${h2("When should you prioritize digital PR over other AI visibility channels?")}
<p>Prioritize digital PR when AI answers in your category lean on third-party pages, such as trade coverage, comparisons and roundups, and your brand is missing from them. Prioritize other channels when cited sources are mostly video, community threads, review sites or your own pages. Most B2B programs combine channels rather than picking one.</p>
<div class="article-table"><table><thead><tr><th scope="col">Situation</th><th scope="col">Prioritize first</th><th scope="col">Why</th></tr></thead><tbody>
<tr><td>Answers to "best" or "alternatives" questions cite comparison and roundup pages</td><td>Digital PR and third-party comparison placements</td><td>Third-party corporate content is the largest earned category in Muck Rack's October 2026 data</td></tr>
<tr><td>Answers cite trade and specialist publications for category questions</td><td>Earned coverage in trade press</td><td>Trade titles take 74% of media citations on buying questions in Resonance's B2B technology study</td></tr>
<tr><td>Answers cite YouTube videos</td><td>YouTube content</td><td>Video sources serve questions that articles do not</td></tr>
<tr><td>Answers cite Reddit, Quora or niche communities</td><td>Community participation</td><td>Engines draw on discussions where buyers compare options</td></tr>
<tr><td>Answers cite review platforms</td><td>Review site profiles and reviews</td><td>Review sources carry buyer experience signals</td></tr>
<tr><td>Answers cite your own product and guide pages</td><td>Owned content</td><td>Owned media is 15.2% of citations in Muck Rack's October 2026 data</td></tr>
</tbody></table></div>
<p>For the other channels, see our guides on <a href="https://www.nakama.in/journal/does-youtube-help-ai-visibility">whether YouTube helps AI visibility</a>, <a href="https://www.nakama.in/journal/does-linkedin-help-ai-visibility">whether LinkedIn helps AI visibility</a> and <a href="https://www.nakama.in/journal/review-sites-cited-by-chatgpt">which review sites ChatGPT cites</a>, plus our work on <a href="https://www.nakama.in/services/reddit">Reddit, Quora and niche communities</a>. For community threads specifically, see our data on <a href="https://www.nakama.in/journal/does-reddit-help-ai-visibility">whether Reddit helps AI visibility</a>.</p>
<p>Digital PR is one input to AI visibility. For the full system, see our <a href="https://www.nakama.in/services/geo">GEO services</a>. If you want a team to run the placement work, our <a href="https://www.nakama.in/services/digital-pr">Digital PR services</a> cover placement-led outreach on sites you approve.</p>
${h2("Frequently asked questions about digital PR and AI visibility")}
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

export const doesDigitalPrHelpAiVisibilityArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: H1,
 description: DESCRIPTION,
 readTime: `${Math.max(2, Math.round(plainWords / 220))} min read`,
 motif: 'guide',
 llmsDescription: '2026 data on whether digital PR and earned media help AI visibility: Muck Rack, Meltwater and Ahrefs findings, press release citation rates, Google May 2026 spam policy risk, and earned media strategies for B2B teams in India and globally.',
 metaTitle: TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: 'Yash Kumar',
 /** PREVIEW false: indexable, and this note is listed in the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 nofollow: PREVIEW,
 nextSlug: 'does-linkedin-help-ai-visibility',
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
