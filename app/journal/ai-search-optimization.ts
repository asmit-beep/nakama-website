import type {Article} from './articles';
import {journalCta, stripJournalCta} from './cta';

/**
 * Preview ship time. ISO 8601 with +05:30, seconds 00.
 * PUBLISHED_AT and MODIFIED_AT feed datePublished, dateModified, og/article times
 * and the visible "Updated ..." line. They stay equal on this first preview.
 *
 * PREVIEW true: noindex,follow (the Article preview default when nofollow is omitted),
 * and this note stays out of the sitemap, llms.txt, llms-full.txt, RSS, /resources
 * and the author index. feedArticles, articlesBy and the resources page filter on noindex.
 */
const PUBLISHED_AT = '2026-12-10T20:28:00+05:30';
const MODIFIED_AT = '2026-12-10T20:28:00+05:30';
const PREVIEW = true;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const modifiedDate = shortDate(MODIFIED_AT);

const SLUG = 'ai-search-optimization';
const H1 = 'What Is AI Search Optimization? GEO, AEO and LLMO Explained';
const META_TITLE = 'What Is AI Search Optimization? GEO, AEO and LLMO Explained';
const DESCRIPTION = 'What is AI search optimization? A plain definition, how it differs from SEO, why GEO, AEO and LLMO all name it, and the levers that get your brand cited by AI.';
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const AUTHOR_URL = 'https://www.nakama.in/authors/asmit-choudhary';
const CRUMB = 'What Is AI Search Optimization?';
const HERO_ALT = 'Nakama Growth journal cover: What is AI search optimization? Four labels, GEO, AEO, AI SEO and LLMO, all lead into one answer card where your page is the highlighted result.';
const OG_ALT = 'What is AI search optimization? GEO, AEO and LLMO, one job with many names. Four labels point to one answer card that features your page.';

const faqId = (q: string) => q.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;

/** One array feeds the FAQPage mainEntity and the visible FAQ. Answers stay plain here. */
const FAQS: {q: string; a: string}[] = [
 {
  q: 'Can ChatGPT do SEO?',
  a: 'ChatGPT can help with SEO tasks such as drafting outlines, clustering keywords or writing schema. It cannot rank your pages or replace crawl, index and click data from Google Search Console. It is a tool you use for SEO, and also a place where your brand can be cited.',
 },
 {
  q: 'Is ChatGPT an AI search engine?',
  a: 'ChatGPT is partly an AI search engine. When ChatGPT searches the web, OpenAI says sites must allow OAI-SearchBot to be eligible, and when it partners with other search providers it "typically rewrites your query into one or more targeted queries." When search is off, it answers from what the model already knows.',
 },
 {
  q: 'What does AI optimization mean?',
  a: 'AI optimization has two meanings. In search, it means improving how AI search tools find, cite and recommend your brand, the work this page covers. Google\'s guide calls this optimizing for generative AI search and says it is "still SEO." Some shorten it to AIO, also short for AI Overviews. In machine learning, it means tuning a model\'s performance.',
 },
 {
  q: 'Is AEO part of GEO?',
  a: 'AEO and GEO overlap, and people disagree on which contains which. In practice, AEO usually means answer-first pages on your own site, and GEO adds being named and cited across engines, including on other sites. Google\'s guide treats both as part of SEO, not a replacement for it. Pick one label for your team and define it on first use.',
 },
];

function faqAnswerHtml(q: string, a: string): string {
 if (q === 'Is ChatGPT an AI search engine?') {
  const href = 'https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt';
  const html = a.replace('OpenAI says', link(href, 'OpenAI says'));
  if (html === a) throw new Error('ai-search-optimization: FAQ 2 link missing');
  return html;
 }
 if (q === 'What does AI optimization mean?') {
  const href = 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide';
  const html = a.replace("Google's guide", `Google's ${link(href, 'guide')}`);
  if (html === a) throw new Error('ai-search-optimization: FAQ 3 link missing');
  return html;
 }
 return a;
}

const h2 = (text: string) => `<h2 id="${faqId(text)}">${text}</h2>`;
const h3 = (text: string) => `<h3 id="${faqId(text)}">${text}</h3>`;

const TOC: {href: string; label: string}[] = [
 {href: '#what-is-ai-search-optimization', label: 'What AI search optimization is'},
 {href: '#what-is-ai-search-optimization-called', label: 'What it is called'},
 {href: '#how-does-ai-search-optimization-work', label: 'How it works'},
 {href: '#is-seo-dead-now-that-ai-answers-exist', label: 'Is SEO dead?'},
 {href: '#what-does-google-say-about-optimizing-for-ai-search', label: 'What Google says'},
 {href: '#how-do-the-main-ai-search-engines-pick-sources', label: 'How each engine picks sources'},
 {href: '#which-levers-improve-your-chances-of-being-cited', label: 'The levers'},
 {href: '#how-do-you-measure-ai-search-visibility', label: 'How to measure it'},
 {href: '#what-does-ai-search-optimization-look-like-in-practice', label: 'What it looks like in practice'},
 {href: '#which-guide-should-you-read-next', label: 'What to read next'},
 {href: '#faq', label: 'FAQ'},
 {href: '#ready-to-get-cited', label: 'Ready to get cited?'},
];

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="${item.href}">${item.label}</a></li>`).join('')}</ol></nav>`;

const ctaBand = journalCta({
 variant: 'band',
 id: 'ai-search-optimization-1',
 eyebrow: 'Next step',
 headline: "Find out where AI search names you, and where it doesn't",
 sub: "Tell us where you stand and we'll come back with a plan and a price.",
 buttonLabel: 'Get a quote',
 buttonHref: 'https://www.nakama.in/pricing#quote',
 steps: ['Share the basics', '15-minute pricing call', 'Written proposal'],
 secondaryLabel: null,
});

const authorBox = `<div class="author-box" id="asmit-choudhary"><img src="/authors/asmit-choudhary-nakama-ai-geo.webp" srcset="/authors/asmit-choudhary-nakama-ai-geo.webp 400w, /authors/asmit-choudhary-nakama-ai-geo-800.webp 800w" sizes="96px" alt="Asmit Choudhary, AI &amp; GEO Strategist at Nakama Growth" width="96" height="96" loading="lazy" decoding="async"><div class="author-box-text"><p><a href="${AUTHOR_URL}" rel="author">Asmit Choudhary</a> is an AI and GEO Strategist at Nakama Growth, based in India. He owns brand strategy end to end, shaping how a brand looks and sounds from the core and making every piece across AEO, GEO, Reddit and SEO clear, consistent and ready for AI answers from tools like ChatGPT, Perplexity and Google AI Overviews.</p></div></div>`;

const hero = `<figure><img src="/journal/${SLUG}/${SLUG}-hero.png" alt="${HERO_ALT}" width="1600" height="900" loading="eager" fetchpriority="high" decoding="async"></figure>`;

const faqHtml = FAQS.map(({q, a}) => `${h3(q)}<p>${faqAnswerHtml(q, a)}</p>`).join('');

const GOOGLE_GUIDE = 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide';
const GOOGLE_BLOG = 'https://developers.google.com/search/blog/2026/12/the-ai-search-conversation';
const OPENAI_BOTS = 'https://developers.openai.com/api/docs/bots';
const ANTHROPIC_CRAWL = 'https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler';

const labelsTable = `<div class="article-table"><table><thead><tr><th scope="col">Label</th><th scope="col">Where the term came from</th><th scope="col">What it stresses</th><th scope="col">Use it when</th></tr></thead><tbody>
<tr><td>AI search optimization</td><td>No single origin; a plain-English umbrella used across guides. Also written as AI search engine optimization, and as AI search optimisation in UK and Indian English</td><td>Every AI answer surface</td><td>You explain the work to buyers or non-SEO teams</td></tr>
<tr><td>GEO (generative engine optimization)</td><td>Named in a ${link('https://arxiv.org/abs/2311.09735', 'research paper')} submitted 16 Nov 2023 and accepted to KDD 2024; ${link('https://blogs.bing.com/search/2026/2/Elevating-the-Role-of-Grounding-on-the-AI-Web/', 'Microsoft')} also uses it</td><td>Being included and cited in generated answers</td><td>You mean being named and cited across engines, including on other sites</td></tr>
<tr><td>AEO (answer engine optimization)</td><td>In use by 7 Feb 2018 for voice and answer boxes (${link('https://searchenginewatch.com/2018/02/07/the-rise-of-answer-engine-optimization-why-voice-search-matters/', 'Search Engine Watch')}); later reused for AI answers</td><td>Answer-first passages an engine can quote</td><td>You mean the on-page structure of direct answers; see ${link('https://www.nakama.in/journal/answer-engine-optimization', 'what AEO is')}</td></tr>
<tr><td>AI SEO</td><td>No single origin; Google's post says it "might be a good term"</td><td>SEO extended to AI features</td><td>You are talking to SEO leads. It can also mean using AI tools for SEO, so define it</td></tr>
<tr><td>LLMO (LLM optimization, short for large language model optimization)</td><td>${link('https://jina.ai/news/seo-is-dead-long-live-llmo/', 'Jina AI blog')}, 15 Dec 2022, "a term we coined"</td><td>What models themselves say about a brand</td><td>You mean the model's knowledge of you, not only live retrieval</td></tr>
<tr><td>AISO</td><td>Short form used in several guides</td><td>Same as the umbrella</td><td>You see it in tools; it is an abbreviation</td></tr>
<tr><td>AIO (AI optimization)</td><td>No single origin; also short for AI Overviews</td><td>Broad AI optimization</td><td>Spell it out to avoid confusion with AI Overviews</td></tr>
<tr><td>Search Everywhere Optimization</td><td>Coined by Ashley Liddell of Deviation, credited by ${link('https://sparktoro.com/blog/its-still-seo-search-everywhere-optimization/', 'SparkToro')} in May 2025</td><td>Every place an audience searches, AI answers included</td><td>You mean a multi-platform strategy</td></tr>
<tr><td>SEO</td><td>Google calls optimizing for generative AI search "still SEO"</td><td>Crawling, indexing, ranking</td><td>You mean the foundation under all of the above</td></tr>
</tbody></table></div>`;

const enginesTable = `<div class="article-table"><table><thead><tr><th scope="col">Engine</th><th scope="col">What the company says about finding sources</th><th scope="col">What you control</th></tr></thead><tbody>
<tr><td>Google AI Overviews and AI Mode</td><td>Rooted in core Search ranking and quality systems (${link(GOOGLE_GUIDE, 'Google guide')}). Google calls AI Mode its "most powerful AI search" and, in its June 2025 India launch post, says it ${link('https://blog.google/intl/en-in/products/google-search-introducing-ai-mode-in-india/', '"breaks your question into subtopics and issues a multitude of queries simultaneously"')}</td><td>Indexing, snippet eligibility, useful and original content</td></tr>
<tr><td>ChatGPT search</td><td>"Sites that are opted out of OAI-SearchBot will not be shown in ChatGPT search answers." (${link(OPENAI_BOTS, 'OpenAI')})</td><td>Allow OAI-SearchBot in robots.txt; OpenAI says changes can take about 24 hours</td></tr>
<tr><td>Perplexity</td><td>PerplexityBot "is designed to surface and link websites in search results on Perplexity" (${link('https://docs.perplexity.ai/docs/resources/perplexity-crawlers', 'Perplexity')})</td><td>Allow PerplexityBot and Perplexity-User</td></tr>
<tr><td>Microsoft Copilot</td><td>"Powered by Bing's search index" (${link('https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers', 'Microsoft Advertising')})</td><td>Be indexed in Bing; check citations in Bing Webmaster Tools</td></tr>
<tr><td>Claude</td><td>Claude-SearchBot "navigates the web to improve search result quality"; Claude-User fetches pages when a person asks; ClaudeBot collects training data (${link(ANTHROPIC_CRAWL, 'Anthropic')})</td><td>Allow Claude-SearchBot and Claude-User for search visibility</td></tr>
</tbody></table></div>`;

const nextTable = `<div class="article-table"><table><thead><tr><th scope="col">If you want to</th><th scope="col">Read</th></tr></thead><tbody>
<tr><td>Learn how to do AI search optimization, step by step</td><td>${link('https://www.nakama.in/journal/answer-engine-optimization', 'What answer engine optimization is and how to do it')}</td></tr>
<tr><td>Compare the labels in depth</td><td>${link('https://www.nakama.in/journal/aeo-vs-seo-vs-geo', 'AEO vs GEO vs SEO')}</td></tr>
<tr><td>Win Google's AI answers</td><td>${link('https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews', 'How to rank in Google AI Overviews')}</td></tr>
<tr><td>Decide on llms.txt</td><td>${link('https://www.nakama.in/journal/llms-txt', "What llms.txt does and what it won't")}</td></tr>
<tr><td>Get help with your AI search optimization strategy</td><td>${link('https://www.nakama.in/services/geo', 'GEO services')} or ${link('https://www.nakama.in/services/aeo', 'AEO services')}</td></tr>
</tbody></table></div>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="${faqId(H1)}">${H1}</h1>
<p>Updated ${modifiedDate}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Asmit Choudhary</a>, AI &amp; GEO Strategist, Nakama Growth</p>
${hero}
<p>What is AI search optimization? AI search optimization is the practice of improving how your brand, site and content are found, understood, mentioned, cited and recommended in answers from AI search tools such as ChatGPT, Google AI Overviews, Google AI Mode, Perplexity and Copilot. You shape what you publish, how you structure it and what other sites say about you.</p>
<p>In one line: SEO gets your page ranked, and AI search optimization gets your brand into the answer itself. Nakama Growth measures this by asking buyers' questions in each engine every week and counting how often the brand is named, per engine.</p>
<p><strong>Key takeaways</strong></p>
<ul>
<li><strong>What AI search optimization is:</strong> getting your brand found, cited and recommended in AI answers, beyond ranking in search.</li>
<li><strong>What it is called:</strong> GEO, AEO, AI SEO and LLMO. No single name is agreed.</li>
<li><strong>Where to start:</strong> let the right AI crawlers in, answer buyers' follow-up questions, and make your facts easy to confirm on other sites.</li>
</ul>
${toc}
<blockquote><p><strong>How we checked</strong></p><p>Outside research first: Google's AI optimization guide and Search Central posts, the crawler and search documentation from OpenAI, Perplexity, Microsoft and Anthropic, the GEO paper, and the guides ranking for this question.</p><p>Checked on 10 Dec 2026, with every figure linked where it was published.</p></blockquote>
${h2('What is AI search optimization?')}
<p>AI search optimization covers Google AI Overviews and AI Mode, ChatGPT search, Gemini, Perplexity, Microsoft Copilot and Claude. In AI search, a model writes the answer and links its sources, so the aim moves from ranking a link to being named inside it.</p>
<p>AI search is still a small traffic source: across 126,535 sites using Ahrefs Web Analytics, ${link('https://ahrefs.com/benchmarks/ai-vs-search', "Ahrefs' AI vs search benchmark")} shows AI assistants sent 0.60% of tracked visits in November 2026, up from 0.46% the month before, against 26.57% for search engines.</p>
<p>Clicks are also at stake. In a ${link('https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/', 'Pew Research Center study')} of 900 U.S. adults' browsing in March 2025, visits with a Google AI summary led to a click on a traditional result link 8% of the time, against 15% of visits without one.</p>
${h2('What is AI search optimization called?')}
<p>AI search optimization, also known as GEO (generative engine optimization), AEO (answer engine optimization), AI SEO, LLMO or AISO, has no single agreed name. Google's AI optimization guide names AEO and GEO and calls the work "still SEO," and its blog says there is ${link(GOOGLE_BLOG, '"no universally agreed term"')}.</p>
<p>So what is search engine optimization for AI called? Mostly AI SEO, GEO or AEO. The table sorts the labels, including what AI SEO and LLMO each mean:</p>
${labelsTable}
<p>For SEO vs AI search optimization side by side on goals, signals and metrics, read our ${link('https://www.nakama.in/journal/aeo-vs-seo-vs-geo', 'comparison of AEO vs GEO vs SEO')}.</p>
${h2('How does AI search optimization work?')}
<p>AI search optimization works by matching how an AI answer is built. In Google's documented pipeline, the engine retrieves pages from its index, may run related searches, checks the results against each other, then cites a diverse set of sources. You can influence each step.</p>
<p>How does AI search work in Google? Google's ${link('https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality', 'attribution and factuality documentation')} lays out the pipeline:</p>
<ol>
<li><strong>Retrieve:</strong> the first step uses "Results from the Google Search index." You control: being crawlable and indexed.</li>
<li><strong>Query fan-out:</strong> the model "may also run one or more related searches (also known as 'query fan-out')." You control: answering the follow-up questions.</li>
<li><strong>Ground and corroborate:</strong> the model checks its answer against the pages found. You control: whether other sources confirm your facts.</li>
<li><strong>Display:</strong> Google shows "a diverse set of helpful sources." You control: facts worth quoting.</li>
</ol>
${h2('Is SEO dead now that AI answers exist?')}
<p>SEO is not dead, on current evidence. Google says optimizing for generative AI search is "still SEO," and in Ahrefs' November 2026 benchmark of 126,535 sites, search engines still sent more than 40 times the visits AI assistants did. A page Google has not indexed, or cannot show with a snippet, is not eligible for its AI features at all.</p>
<p>SEO and AI search optimization work together. Keep the SEO foundation and add the work ranking alone does not secure: being quoted and named inside the answer.</p>
${h2('What does Google say about optimizing for AI search?')}
<p>The ${link(GOOGLE_GUIDE, 'Google AI optimization guide')} says generative AI features are "rooted in our core Search ranking and quality systems." Content people find "unique, compelling, and useful" will "likely influence" a site's AI search presence "in the long run more than any of the other suggestions in this guide."</p>
<p>Building separate pages for fan-out queries "primarily to manipulate rankings or generative AI responses" violates Google's scaled content abuse policy.</p>
<p>What you can skip for Google Search:</p>
<ul>
<li><strong>llms.txt and "special" markup:</strong> a file "will neither harm nor help" visibility, "as Google Search ignores them."</li>
<li><strong>Chunking into tiny pieces:</strong> "There's no requirement to break your content into tiny pieces for AI to better understand it."</li>
<li><strong>Structured data for AI search:</strong> there is "no special schema.org markup you need to add."</li>
</ul>
<p>Our ${link('https://www.nakama.in/journal/llms-txt', 'llms.txt guide')} covers who else reads it.</p>
${h2('How do the main AI search engines pick sources?')}
<p>Each engine documents its own crawler and index, and the shape is the same: a crawler collects pages, an index stores them, and the answer cites a few. The access rules differ, so check each engine separately. This table uses only what each company says on its own pages.</p>
${enginesTable}
<p>For engine-specific playbooks, see our guides on ${link('https://www.nakama.in/journal/how-to-rank-in-chatgpt', 'how to rank in ChatGPT')}, ${link('https://www.nakama.in/journal/perplexity-seo', 'Perplexity SEO')}, ${link('https://www.nakama.in/journal/how-to-get-cited-by-claude', 'getting cited by Claude')} and ${link('https://www.nakama.in/journal/how-to-get-cited-by-gemini', 'getting cited by Gemini')}.</p>
${h2('Which levers improve your chances of being cited?')}
<p>To optimize for AI search, keep the SEO basics in place, then work five levers: open access for AI crawlers, pages that answer the follow-up questions, a clear and consistent brand entity, facts only you can state, and genuine mentions on sites engines already read. Each is tagged by evidence: Documented, Studied or Practitioner.</p>
${h3('1. Let the right AI crawlers in (Documented)')}
<p>${link(OPENAI_BOTS, 'OpenAI')} and ${link(ANTHROPIC_CRAWL, 'Anthropic')} give search and training crawlers separate controls, so you can block training without leaving search answers. For AI agents, see ${link('https://www.nakama.in/journal/agentic-search-optimization', 'agentic search optimization')}.</p>
${h3('2. Answer the follow-up questions on one page (Documented)')}
<p>Google's query fan-out means it also searches for the sub-questions behind your keyword. Cover them in sections that each open with a direct answer.</p>
${h3('3. Keep your brand entity consistent (Practitioner)')}
<p>A brand entity is the company, product or person an engine recognizes behind a name. Use the same company name, category, product facts and pricing language on your site, profiles and directories. Entity SEO is the older name for this work. When these facts disagree, engines can describe a brand wrongly.</p>
${h3('4. Publish facts only you can state (Documented)')}
<p>Google's guide puts "unique, compelling, and useful" content above its other suggestions. Original data and specific product details give engines something to quote.</p>
${h3('5. Earn genuine mentions on the sites engines read (Studied and Documented)')}
<p>In a May 2025 study of 75,000 brands, ${link('https://ahrefs.com/blog/ai-overview-brand-correlation/', 'Ahrefs found')} the top three correlations with brand visibility in Google AI Overviews were all off-site: brand web mentions (0.664), brand anchor text (0.527) and brand search volume (0.392), against 0.218 for backlinks. That is correlation, not cause. Google's ${link(GOOGLE_BLOG, 'December 2026 post')} adds that your first-hand activity on social and video platforms can feed its AI responses.</p>
<blockquote><p><strong>Want to know where AI answers leave you out?</strong> Share your category and a few buyer questions. On a 15-minute pricing call we confirm scope, then send a written proposal. ${link('https://www.nakama.in/pricing#quote', 'Get a quote')}</p></blockquote>
${h2('How do you measure AI search visibility?')}
<p>AI visibility is how often AI answers name, cite or link your brand. Start with the free first-party reports: Google Search Console's generative AI performance report covers AI Overviews and AI Mode, and Bing Webmaster Tools ${link('https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/', 'reports citations across Copilot')}. Then run a fixed set of buyer questions in each engine and track how often you are named.</p>
<p>For the prompt set, ${link('https://www.aleydasolis.com/en/ai-search/ai-search-optimization-checklist/', "Aleyda Solis's checklist")} suggests starting with 30 to 50 tagged core prompts and keeping experimental prompts separate.</p>
<p>Since 9 Dec 2026, the Search Analytics API accepts a ${link('https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms', 'generativeAi scope')}. It returns clicks, impressions and CTR only.</p>
<p>Many answers name you without a click, so also ${link('https://www.nakama.in/journal/track-brand-mentions-in-ai-search', 'track brand mentions in AI search')} and how to ${link('https://www.nakama.in/journal/track-ai-referral-traffic-ga4', 'track AI referral traffic in GA4')}.</p>
${h2('What does AI search optimization look like in practice?')}
<p>For a SaaS company, AI search optimization starts with the questions buyers ask AI before they shortlist vendors. Map those questions, answer each one on pages AI engines can read, keep product facts consistent everywhere, and check the main engines on a schedule. The two Nakama Growth examples below show what that produced.</p>
<blockquote><p><strong>Nakama Growth example (B2B SaaS).</strong> Between 24 August and 29 November 2026, Nakama Growth got Synup named in 95 AI answers across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity. 38 of them named Synup first. That covered 62 distinct buyer searches. ${link('https://www.nakama.in/work/synup', 'Read the Synup case study')}.</p><p><strong>Nakama Growth example (India).</strong> Between 19 August and 9 November 2026, Nakama Growth got StarAgile named first in 45 of 89 AI answers across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity. That covered 23 of 48 tracked buyer queries. ${link('https://www.nakama.in/work/staragile', 'Read the StarAgile case study')}.</p></blockquote>
${h2('Which guide should you read next?')}
<p>This page defines the work; the how-to lives in our deeper guides, each built for one job. Start with the answer-first playbook if you are new, then move to the engine you care about most, and add the measurement guides once your pages are live.</p>
${nextTable}
${h2('FAQ')}
${faqHtml}
${h2('Ready to get cited?')}
${ctaBand}
<p>Not sure yet? Start with an ${link('https://www.nakama.in/services/ai-visibility-audit', 'AI visibility audit')}.</p>
${h2('About the author')}
${authorBox}`;

if (META_TITLE.length !== 59) throw new Error(`ai-search-optimization: meta title is ${META_TITLE.length} chars`);
if (DESCRIPTION.length !== 159) throw new Error(`ai-search-optimization: description is ${DESCRIPTION.length} chars`);
if ((bodyHtml.match(/<h1\b/g) || []).length !== 1) throw new Error('ai-search-optimization: expected one H1');
if (bodyHtml.includes('PLACEHOLDER') || bodyHtml.includes('Book a call (site-wide modal)') || bodyHtml.includes('{{') || bodyHtml.includes('<script')) {
 throw new Error('ai-search-optimization: forbidden marker left in the page');
}
if (bodyHtml.includes('\u2014') || bodyHtml.includes('\u2013')) throw new Error('ai-search-optimization: em or en dash in the page');
for (const item of TOC) {
 if (!bodyHtml.includes(`id="${item.href.slice(1)}"`)) throw new Error(`ai-search-optimization: TOC anchor missing ${item.href}`);
}

const decode = (s: string) => s
 .replace(/&quot;/g, '"')
 .replace(/&#39;/g, "'")
 .replace(/&apos;/g, "'")
 .replace(/&lt;/g, '<')
 .replace(/&gt;/g, '>')
 .replace(/&amp;/g, '&');

function visibleFaqs(html: string): {q: string; a: string}[] {
 const start = html.indexOf('<h2 id="faq">');
 const end = html.indexOf('<h2 id="ready-to-get-cited">');
 if (start < 0 || end < start) throw new Error('ai-search-optimization: FAQ block missing');
 const slice = html.slice(start, end);
 const out: {q: string; a: string}[] = [];
 for (const m of slice.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)) {
  out.push({q: decode(m[1].replace(/<[^>]+>/g, '')), a: decode(m[2].replace(/<[^>]+>/g, ''))});
 }
 if (out.length !== FAQS.length) throw new Error(`ai-search-optimization: expected ${FAQS.length} FAQs, got ${out.length}`);
 return out;
}

const visible = visibleFaqs(bodyHtml);
FAQS.forEach((faq, i) => {
 if (visible[i].q !== faq.q || visible[i].a !== faq.a) {
  throw new Error(`ai-search-optimization: visible FAQ ${i + 1} does not match the plain FAQ text`);
 }
});

const articleLd = {
 '@context': 'https://schema.org',
 '@graph': [
  {
   '@type': 'BlogPosting',
   '@id': `${CANONICAL}#article`,
   headline: H1,
   description: DESCRIPTION,
   url: CANONICAL,
   mainEntityOfPage: {'@id': `${CANONICAL}#webpage`},
   datePublished: PUBLISHED_AT,
   dateModified: MODIFIED_AT,
   inLanguage: 'en',
   author: {
    '@type': 'Person',
    '@id': `${AUTHOR_URL}#person`,
    name: 'Asmit Choudhary',
    url: AUTHOR_URL,
   },
   publisher: {'@id': 'https://www.nakama.in/#organization'},
   about: [
    {'@type': 'Thing', name: 'AI search optimization'},
    {'@type': 'Thing', name: 'Generative engine optimization'},
    {'@type': 'Thing', name: 'Answer engine optimization'},
   ],
   keywords: 'what is ai search optimization, ai search optimization, ai seo, generative engine optimization, llm optimization',
   image: [
    `${CANONICAL}/${SLUG}-og.png`,
    `${CANONICAL}/${SLUG}-hero.png`,
    `${CANONICAL}/${SLUG}-hero-1x1.png`,
   ],
  },
  {
   '@type': 'WebPage',
   '@id': `${CANONICAL}#webpage`,
   url: CANONICAL,
   name: H1,
   isPartOf: {'@id': 'https://www.nakama.in/#website'},
   breadcrumb: {'@id': `${CANONICAL}#breadcrumb`},
  },
  {
   '@type': 'BreadcrumbList',
   '@id': `${CANONICAL}#breadcrumb`,
   itemListElement: [
    {'@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.nakama.in/'},
    {'@type': 'ListItem', position: 2, name: 'Resources', item: 'https://www.nakama.in/resources'},
    {'@type': 'ListItem', position: 3, name: CRUMB, item: CANONICAL},
   ],
  },
  {
   '@type': 'FAQPage',
   '@id': `${CANONICAL}#faq`,
   mainEntity: FAQS.map(({q, a}) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {'@type': 'Answer', text: a},
   })),
  },
 ],
};

export const aiSearchOptimizationJsonLd = articleLd;

function blocks(source: string): string[] {
 const cleaned = stripJournalCta(source).replace(/<figure[\s\S]*?<\/figure>/g, '').replace(/<nav[\s\S]*?<\/nav>/g, '').replace(/<div class="author-box"[\s\S]*?<\/div>\s*<\/div>/g, '');
 const out: string[] = [];
 for (const m of cleaned.matchAll(/<(h1|h3|p|li|tr)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
  const tag = m[1];
  const inner = m[2];
  if (tag === 'tr') {
   const cells = [...inner.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(c => decode(c[1].replace(/<[^>]+>/g, '')));
   if (cells.some(Boolean)) out.push(cells.join(' | '));
   continue;
  }
  const text = decode(inner.replace(/<[^>]+>/g, ''));
  if (text) out.push(text);
 }
 return out;
}

function sectionsFromBody(source: string): {heading: string; paragraphs: string[]}[] {
 const parts = source.split(/<h2\b[^>]*>/);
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

export const aiSearchOptimizationArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: H1,
 description: DESCRIPTION,
 readTime: '10 min read',
 motif: 'guide',
 metaTitle: META_TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: 'Asmit Choudhary',
 /** PREVIEW true: noindex,follow, and this note stays out of the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 nextSlug: 'aeo-vs-seo-vs-geo',
 coverImage: {src: `/journal/${SLUG}/${SLUG}-hero.png`, width: 1600, height: 900},
 ogImage: {
  url: `${CANONICAL}/${SLUG}-og.png`,
  width: 1200,
  height: 630,
  alt: OG_ALT,
  type: 'image/png',
 },
 jsonLd: aiSearchOptimizationJsonLd,
 bodyHtml,
 sections: sectionsFromBody(bodyHtml),
};
