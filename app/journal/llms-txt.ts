import type {Article} from './articles';
import {journalCta, FREE_CHECK, stripJournalCta} from './cta';

/**
 * Preview. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible Updated line, Article
 * datePublished and dateModified, og/article times, and, once PREVIEW is
 * false, the sitemap lastmod via date.
 *
 * GO-LIVE TODO: set PREVIEW to false, and only after the owner's GO.
 * While PREVIEW is true the page stays noindex,follow and is omitted from
 * the sitemap, llms.txt, llms-full.txt, RSS, /resources and the author index.
 */
const PUBLISHED_AT = '2026-12-03T09:00:00+05:30';
const MODIFIED_AT = '2026-12-03T09:00:00+05:30';
const PREVIEW = true;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const modifiedDate = shortDate(MODIFIED_AT);

const SLUG = 'llms-txt';
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const H1 = "What is llms.txt? What it does and what it won't";
const META_TITLE = "llms.txt: what it is, how to add it, what it won't do";
const DESCRIPTION = 'llms.txt is a markdown file at your site root that points AI tools to key pages. What it is, how to add one, and why Google Search ignores it.';
const AUTHOR_URL = 'https://www.nakama.in/authors/sandeep-kumar';
const COVER_ALT = 'A short llms.txt file next to a card saying Google Search ignores the file.';
const OG_ALT = "What is llms.txt? What it does and what it won't, from Nakama Growth.";
const ANATOMY_ALT = 'Labeled parts of an llms.txt file: an H1, a blockquote summary, optional notes, H2 link lists and an Optional section.';
const WHO_ALT = 'Who reads llms.txt: Google Search ignores it, Chrome Lighthouse checks for it, coding agents fetch it, and ChatGPT, Claude, Perplexity and Bing search have not documented reading it.';
const VS_ALT = 'llms.txt, robots.txt and sitemap.xml compared by format, purpose and what each controls.';

const faqId = (q: string) => q.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string}[] = [
 {
  q: 'What is an llms.txt file?',
  a: 'It is a markdown file at a site\'s root, with an H1 site name, a short summary and links to key pages. It is written for AI agents and coding tools. It is a proposal from 2024, not an official standard, and it blocks and controls nothing.',
 },
 {
  q: 'Does Google use llms.txt?',
  a: 'No. Google\'s AI optimization guide says Google Search itself does not use the file and ignores it. Creating one will neither harm nor help your visibility or rankings in Google Search, including generative AI features such as AI Overviews and AI Mode.',
 },
 {
  q: 'Will llms.txt help SEO?',
  a: 'No evidence says it will. For llms.txt seo, Google states the file neither helps nor harms rankings, and Ahrefs found 97% of files in its study got no requests in May 2026. Keep it for documentation and agents, and put SEO effort into indexable pages and clear facts.',
 },
 {
  q: 'Is it llm.txt or llms.txt?',
  a: 'The file is named llms.txt, with an s. The spelling without the s is a common misspelling, so people search for both. A file saved under the wrong name will not be found by tools that look for that name at your site root.',
 },
 {
  q: 'What is the difference between llms txt and robots.txt?',
  a: 'People also type it without the dot, but the file is still named llms.txt. It differs from robots.txt because robots.txt sets crawl rules for bots, while this file is only a curated index of pages. As Ahrefs puts it, the file controls nothing and blocks nothing.',
 },
 {
  q: 'How do I get indexed by an LLM through an llms.txt file?',
  a: 'You cannot. The file is not an indexing or submission tool. Google says it ignores it, and Ahrefs found AI bots do not go looking for files that do not exist. OpenAI, Anthropic, Perplexity and Microsoft have not documented a way to get indexed by submitting or publishing one.',
 },
 {
  q: 'Do ChatGPT, Claude, Perplexity or Bing use llms.txt?',
  a: 'OpenAI, Anthropic, Perplexity and Microsoft have not documented that their search products read the file. Until they do, treat any claim that they use it as unsupported. Google is the exception: it says it ignores the file. Ahrefs found that no major AI platform has committed to reading it.',
 },
];

const articleLd = {
 '@context': 'https://schema.org',
 '@graph': [
  {
   '@type': 'Article',
   '@id': `${CANONICAL}#article`,
   headline: H1,
   description: DESCRIPTION,
   image: [
    `${CANONICAL}/${SLUG}-og.png`,
    `${CANONICAL}/${SLUG}-cover.png`,
   ],
   datePublished: PUBLISHED_AT,
   dateModified: MODIFIED_AT,
   inLanguage: 'en',
   articleSection: 'Guide',
   author: {'@id': `${AUTHOR_URL}#person`},
   publisher: {'@id': 'https://www.nakama.in/#organization'},
   mainEntityOfPage: {'@id': `${CANONICAL}#webpage`},
   url: CANONICAL,
   isPartOf: {'@id': 'https://www.nakama.in/#website'},
  },
  {
   '@type': 'WebPage',
   '@id': `${CANONICAL}#webpage`,
   url: CANONICAL,
   name: META_TITLE,
   description: DESCRIPTION,
   inLanguage: 'en',
   isPartOf: {'@id': 'https://www.nakama.in/#website'},
   publisher: {'@id': 'https://www.nakama.in/#organization'},
   mainEntity: {'@id': `${CANONICAL}#article`},
   breadcrumb: {'@id': `${CANONICAL}#breadcrumb`},
   datePublished: PUBLISHED_AT,
   dateModified: MODIFIED_AT,
   primaryImageOfPage: {
    '@type': 'ImageObject',
    url: `${CANONICAL}/${SLUG}-cover.png`,
    width: 1920,
    height: 1080,
    caption: COVER_ALT,
   },
  },
  {
   '@type': 'Person',
   '@id': `${AUTHOR_URL}#person`,
   name: 'Sandeep Kumar',
   jobTitle: 'SEO and GEO Specialist',
   url: AUTHOR_URL,
   worksFor: {'@id': 'https://www.nakama.in/#organization'},
  },
  {
   '@type': 'BreadcrumbList',
   '@id': `${CANONICAL}#breadcrumb`,
   itemListElement: [
    {'@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.nakama.in/'},
    {'@type': 'ListItem', position: 2, name: 'Resources', item: 'https://www.nakama.in/resources'},
    {'@type': 'ListItem', position: 3, name: H1, item: CANONICAL},
   ],
  },
  {
   '@type': 'FAQPage',
   '@id': `${CANONICAL}#faq`,
   isPartOf: {'@id': `${CANONICAL}#webpage`},
   mainEntity: FAQS.map(({q, a}) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: {'@type': 'Answer', text: a},
   })),
  },
 ],
};

const h2 = (text: string) => `<h2 id="${faqId(text)}">${text}</h2>`;
const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const code = (text: string) => `<code>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>`;
const esc = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const pre = (text: string) => `<pre style="display:block;max-width:100%;box-sizing:border-box;margin:22px 0;padding:16px 20px;white-space:pre;overflow-x:auto;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.12);border-radius:16px;color:#c9c8cf;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:15px;line-height:1.55"><code style="white-space:pre;font-family:inherit;font-size:inherit">${esc(text)}</code></pre>`;
const ul = (items: string[]) => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
const ol = (items: string[]) => `<ol>${items.map(item => `<li>${item}</li>`).join('')}</ol>`;
const table = (headers: string[], rows: string[][]) =>
 `<div class="article-table"><table><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const figure = (name: string, alt: string, width: number, height: number, eager = false) =>
 `<figure><picture><source srcset="/journal/${SLUG}/${name}.webp" type="image/webp"><img src="/journal/${SLUG}/${name}.png" alt="${alt}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async"></picture></figure>`;

const CURL = 'curl -I https://example.com/llms.txt';
const EXAMPLE = `# Example Co

> Example Co makes invoicing software for small agencies. Pricing, docs and policies are linked below.

Prefer these pages over older blog posts. Prices change, so use the live pricing page.

## Products

- [Invoicing](https://example.com/invoicing): what the product does and who it is for
- [Pricing](https://example.com/pricing): plans, limits and current prices

## Help

- [Quickstart](https://example.com/docs/quickstart.md): set up in ten minutes
- [API reference](https://example.com/docs/api.md): endpoints and auth

## Company

- [Security](https://example.com/security): certifications and dates
- [Contact](https://example.com/contact): sales and support

## Optional

- [Changelog](https://example.com/changelog): release notes`;

const TOC = [
 'How we checked this guide',
 'What is llms.txt?',
 'Does Google use llms.txt?',
 'Does anyone actually fetch llms.txt files?',
 'Do ChatGPT, Claude, Perplexity or Bing read llms.txt?',
 'Is llms.txt worth adding to your site?',
 'How do you add an llms.txt file?',
 'What does an llms.txt example look like?',
 'What is llms-full.txt?',
 'Do you need an llms.txt generator?',
 'What should you do instead of relying on llms.txt?',
 'Frequently asked questions',
];

const faqHtml = FAQS.map(({q, a}) => `<h3 id="faq-${faqId(q)}">${q}</h3><p>${a}</p>`).join('');
const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${faqId(item)}">${item}</a></li>`).join('')}</ol></nav>`;

const book = (html: string) => html.replace(
 '</a></div></aside>',
 '</a><button type="button" class="nkf-btn" aria-haspopup="dialog">Book a call</button></div></aside>',
);

const cta1 = book(journalCta({
 variant: 'inline',
 id: 'llms-txt-1',
 headline: 'Want your key pages ready before buyers ask AI?',
 sub: 'Share your site, goals, budget and timeline. We confirm scope on a 15-minute pricing call, then send a written proposal.',
}));

const cta2 = book(journalCta({
 variant: 'inline',
 id: 'llms-txt-2',
 headline: 'Missing an owner for part of this?',
 sub: 'Crawler access, page rewrites or re-running buyer prompts across AI engines. Tell us which parts your team cannot staff.',
}));

const band = book(journalCta({
 variant: 'band',
 id: 'llms-txt-3',
 eyebrow: 'Next step',
 headline: 'See where AI engines cite you, and what to fix first',
 sub: "Tell us where you stand and we'll come back with a plan and a price. You can also start with a free AI visibility check if you want a first look.",
 subLink: {text: 'free AI visibility check', href: FREE_CHECK.href},
 secondaryLabel: null,
}));

const authorBox = `<div class="author-box" id="sandeep-kumar"><img src="/authors/sandeep-kumar-nakama-seo-geo.webp" srcset="/authors/sandeep-kumar-nakama-seo-geo.webp 400w, /authors/sandeep-kumar-nakama-seo-geo-800.webp 800w" sizes="96px" alt="Sandeep, SEO and GEO Specialist at Nakama Growth" width="96" height="96" loading="lazy" decoding="async"><div class="author-box-text"><p><a href="${AUTHOR_URL}" rel="author">Sandeep Kumar</a> is an SEO and GEO Specialist at Nakama Growth, based in Delhi, India. He joined the team in June 2026 and works on content strategy and web content writing for brands that want to show up in Google search and in AI answers from tools like ChatGPT, Perplexity and Google AI Overviews.</p></div></div>`;

const GOOGLE = link('https://developers.google.com/search/docs/fundamentals/ai-optimization-guide', "Google's AI optimization guide");
const PROPOSAL = link('https://llmstxt.org/', 'proposal');
const AHREFS_STUDY = 'https://ahrefs.com/blog/llmstxt-study/';
const LIGHTHOUSE = link('https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt', 'agentic browsing audit');
const MINTLIFY = link('https://www.mintlify.com/blog/what-is-llms-txt', 'Mintlify');

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${H1}</li></ol></nav>
<h1 id="${faqId(H1)}" class="article-h1-wide">${H1}</h1>
<p>Updated ${modifiedDate}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Sandeep Kumar</a>, SEO and GEO Specialist, Nakama Growth</p>
${figure(`${SLUG}-cover`, COVER_ALT, 1920, 1080, true)}
<p>An llms.txt file is a plain markdown file at the root of a website that lists a site's key pages for AI tools and agents. ${GOOGLE} says Google Search ignores it. So it is not a Google AI lever.</p>
<p>The file can still be cheap to keep, mostly for developer documentation. This guide covers what it is, who reads it, how to add one, and what it will not do.</p>
<p>Nakama Growth keeps an llms.txt file at ${link('https://www.nakama.in/llms.txt', 'nakama.in/llms.txt')} because it is cheap to maintain, not because we have data that it earned citations.</p>
<blockquote><p><strong>Quick answer</strong></p>${ul([
 `<strong>What it is:</strong> a markdown index at the site root. It names a site, summarizes it and links to key pages. It controls nothing and blocks nothing, as Ahrefs puts it.`,
 `<strong>Google:</strong> Google says "Google Search ignores them." Creating one will "neither harm nor help" your visibility or rankings in Google Search.`,
 `<strong>Usage:</strong> in an Ahrefs study of 137,210 domains, 97% of the roughly 38,000 files received zero requests in May 2026, per ${link(AHREFS_STUDY, 'Ahrefs')}.`,
 `<strong>Other engines:</strong> OpenAI, Anthropic, Perplexity and Microsoft have not documented that ChatGPT, Claude, Perplexity or Bing read the file for ranking or citation. Google is the only engine in this guide with a documented position, and it says it ignores the file.`,
 `<strong>Verdict:</strong> add one if it is cheap, for docs and agents. Do not expect citations from it, and do not buy it as a fix.`,
])}</blockquote>
${toc}
${h2('How we checked this guide')}
<blockquote><p>The Google position in this guide comes from ${GOOGLE}, last updated 2026-12-02 UTC. The fetch figures come from Ahrefs' study ${link(AHREFS_STUDY, 'We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read')}, by Louise Linehan, published 15 Jun 2026. The file format comes from the ${link('https://llmstxt.org/', 'llms.txt proposal')}, v2.1, published 3 Sep 2024. OpenAI, Anthropic, Perplexity and Microsoft positions are taken from those companies' crawler or webmaster pages, linked where they are used. Citation and agent usage data come from SISTRIX and Mintlify, linked where used. Everything on this page was checked on the date above.</p></blockquote>
${cta1}
<p>Short on time? Jump to ${link(`#${faqId('How do you add an llms.txt file?')}`, 'how to add one')}.</p>
${h2('What is llms.txt?')}
<p>It is a proposed markdown file, placed at a website's root, that gives AI agents a short, curated map of the site. It names the site, summarizes it and links to the pages that matter most. It is a proposal from 2024, not an official standard.</p>
<p>Jeremy Howard of Answer.AI proposed it on 3 Sep 2024. The ${PROPOSAL} says the file can sit at the site root or at any subpath, and covers the URLs under its path.</p>
<p>The idea is simple. Web pages are built for people, with navigation, ads and scripts. A clean markdown index lets an agent find the right page without crawling everything.</p>
<p>The file is not a robots.txt file. ${link(AHREFS_STUDY, 'Ahrefs')} puts it this way: it "controls nothing and blocks nothing". Chrome's Lighthouse now has an ${LIGHTHOUSE} that looks for the file and calls it an emerging convention.</p>
${table(
 ['File', 'Format', 'What it is for', 'What it controls'],
 [
  ['llms.txt', 'Markdown', 'A curated index of key pages, for tools and agents', 'Nothing. It blocks nothing.'],
  ['robots.txt', 'Plain text rules', 'Crawl rules for named bots', 'Which paths a bot may request'],
  ['sitemap.xml', 'XML', 'A list of URLs you want search engines to find', 'Nothing about ranking or citations'],
 ],
)}
${figure(`${SLUG}-vs-robots-vs-sitemap`, VS_ALT, 1200, 675)}
${h2('Does Google use llms.txt?')}
<p>No. Google Search says it does not use the file, and creating one neither helps nor harms your Google rankings or visibility. That includes AI Overviews and AI Mode. Google's AI optimization guide says so in its mythbusting section, under what you can ignore for Google Search.</p>
<p>Here is the exact wording from the ${link('https://developers.google.com/search/docs/fundamentals/ai-optimization-guide', 'Google Search Central guide')}:</p>
<blockquote><p>"LLMS.txt files and other "special" markup: You don't need to create new machine readable files, AI text files, markup, or Markdown to appear in Google Search (including its generative AI capabilities), as Google Search itself doesn't use them. Note that Google may discover, crawl, and index many kinds of files in addition to HTML on a website: this doesn't mean that the file is treated in a special way."</p></blockquote>
<blockquote><p>"It's completely fine if you decide to create and maintain LLMS.txt files (or other similar files) for other services or systems that use these files. Doing so will neither harm nor help your site's visibility or rankings in Google Search, as Google Search ignores them."</p></blockquote>
<p>Two details matter. Google may still fetch and index the file as it would any text file, and that does not mean the file is treated in a special way. And Google says it is fine to keep one for other systems.</p>
<p>This is why the file is not a Google AI lever. For Google's AI features, the guide points you to normal SEO: a page must be indexed and eligible to show with a snippet, and the site must be included in Search generative AI features in Search Console. Our guide to ${link('https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews', 'how to rank in Google AI Overviews')} covers those steps.</p>
<p>Google's John Mueller has framed the file the same way. ${link(AHREFS_STUDY, 'Ahrefs')} quotes John Mueller saying llms.txt is "not done for search" and calling it a "temporary crutch, perhaps to save some tokens" for AI coding tools that read developer documentation. ${link('https://www.seroundtable.com/google-does-not-endorse-llms-txt-40789.html', 'Search Engine Roundtable')} covers the follow-up: Mueller said Google sites that still host the file are not an endorsement.</p>
<p>That is the whole answer for Google. If someone sells you the file as a way to win AI Overviews, they are selling something Google says it does not use.</p>
${h2('Does anyone actually fetch llms.txt files?')}
<p>Very few of the files are fetched at all. In an Ahrefs study of 137,210 domains using Ahrefs Web Analytics, about 38,000 (28%) published a valid file, and 97% of those received zero requests in May 2026. Of the requests that reached the remaining 3%, 96% came from bots and 19.5% came from named AI tools.</p>
<p>The study, by Louise Linehan, is linked in the method box above. The 97% is a share of files with a valid copy, in one month, on sites that use Ahrefs Web Analytics. It is not a share of the whole web.</p>
<p>Here is what the study found about the 3% that were fetched:</p>
${ul([
 '96% of the requests came from bots, and 4% from humans.',
 '19.5% came from named AI tools. GPTBot was top and Claude-Code second, ahead of every AI search and assistant bot.',
 '77% of the bots were not AI tools at all, such as SEO audit tools, general crawlers and tech profiling tools.',
 '12% came from GEO and AEO tools, checker tools and researchers studying the file.',
 'Zero requests came from AI bots for files that do not exist. They do not go looking.',
])}
<p>Ahrefs adds two cautions. Its customers skew technical and SEO-aware, so the 28% adoption figure is an upper bound. And a fetch does not prove the content was read or used.</p>
<p>Fetch counts are one view. Here is who reads the file:</p>
${table(
 ['Audience', 'What the primary source says'],
 [
  ['Google Search', 'Ignores the file, per the Google guide quoted above.'],
  ['Chrome Lighthouse', `An experimental ${LIGHTHOUSE} flags server errors on the file. A 404 is marked Not Applicable, because the file is optional.`],
  ['Coding agents on docs sites', `${MINTLIFY} reports agents requested the file about 10.8 million times across its hosted docs sites in August 2026.`],
  ['AI crawlers', `In the ${link(AHREFS_STUDY, 'Ahrefs')} sample, GPTBot and Claude-Code led the 19.5% of requests from named AI tools.`],
  ['ChatGPT, Claude, Perplexity and Bing search', 'Not documented. See below.'],
 ],
)}
${figure(`${SLUG}-who-reads-it`, WHO_ALT, 1200, 675)}
<p>So the honest reading is narrow. Most of the files sit unread, and the traffic that exists is mostly not from AI search engines. The study measured requests, not citations.</p>
${h2('Do ChatGPT, Claude, Perplexity or Bing read llms.txt?')}
<p>Not as a documented ranking or citation input. Google is the only engine in this guide with a primary page on the file, and it says it ignores it. OpenAI, Anthropic, Perplexity and Microsoft have not documented that they read it.</p>
<p>OpenAI has not documented that ChatGPT or its crawlers read the file. Its ${link('https://developers.openai.com/api/docs/bots', 'crawler docs')} cover GPTBot, OAI-SearchBot and ChatGPT-User, and its ChatGPT search help says to allow OAI-SearchBot in robots.txt to be eligible for ChatGPT search. The only mention of the file on the crawler page is a link to OpenAI's own documentation index.</p>
<p>Anthropic has not documented that Claude reads the file or uses it to choose sources. Its ${link('https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler', 'crawler help')} covers ClaudeBot, Claude-User and Claude-SearchBot, and says its bots honor robots.txt. Its web search docs and noindex help cover search, citations and robots tags, and none of those pages mentions the file. Our guide to ${link('https://www.nakama.in/journal/how-to-get-cited-by-claude', 'how to get cited by Claude')} covers the Claude side.</p>
<p>Perplexity has not documented that PerplexityBot or Perplexity-User reads the file. Its ${link('https://docs.perplexity.ai/docs/resources/perplexity-crawlers', 'crawler docs')} tell webmasters to allow PerplexityBot in robots.txt, and the only mention of the file there is a pointer to Perplexity's own documentation index. Microsoft has not documented that Bing or Copilot reads the file. Its ${link('https://www2.bing.com/webmasters/help/webmaster-guidelines-30fba23a', 'Webmaster Guidelines')} tell sites to use IndexNow, XML sitemaps and crawlable links, and Bing's AI Grounding preference is set with a meta tag or HTTP header, not this file.</p>
<p>One more thing to separate. Several AI labs publish a file of this name for their own developer docs, including Anthropic, OpenAI, Google (${link('https://aistudio.google.com/llms.txt', 'its Gemini docs index')}) and Perplexity. A company publishing a file is not the same as that company saying its search product reads yours. Ahrefs' ${link('https://ahrefs.com/blog/what-is-llms-txt/', 'explainer')} says no major LLM provider currently supports the file.</p>
${h2('Is llms.txt worth adding to your site?')}
<p>It can be, if it is cheap and your site has documentation that coding agents read. For the wider picture of how AI agents pick pages, see our ${link('https://www.nakama.in/journal/agentic-search-optimization', 'agentic search optimization guide')}. It is not worth buying as a citation fix. Google says the file neither helps nor harms Google visibility, and the other engines here have not documented that they use it.</p>
<p>Add one when:</p>
${ul([
 'You publish developer docs or an API that coding agents fetch.',
 'You can generate the file from your CMS without a project.',
 'You are fine with the honest result, which is that it may never be fetched.',
])}
<p>Skip the project when your goal is Google visibility, AI Overview citations or ranking. Google says it ignores the file, and the Ahrefs data shows most files are never requested. ${link('https://www.sistrix.com/blog/citation-worthiness-study/', 'SISTRIX')} compared domains cited by ChatGPT, AI Mode and AI Overviews with all domains: 11.7% of cited URLs came from domains with an llms.txt, against 14.0% across all domains. It found no measurable effect on AI citations. The comparison is correlational and covers the DACH region. ${link('https://www.searchenginejournal.com/llms-txt-shows-no-clear-effect-on-ai-citations-based-on-300k-domains/561542/', 'Search Engine Journal')} reported a similar result from SE Ranking's analysis of roughly 300,000 domains: no relationship between having the file and being cited.</p>
${h2('How do you add an llms.txt file?')}
<p>To add an llms.txt file, create a markdown file with that name, write an H1 with your site name, add a one or two sentence summary, list your key pages as links with short notes, and upload it to your site root.</p>
<p>Here are the steps, following the ${PROPOSAL}.</p>
${ol([
 '<strong>Give the file that name.</strong> Place it at the site root. A copy under /docs/ covers only the URLs under that path.',
 '<strong>Start with an H1.</strong> The site or project name is the only required section.',
 '<strong>Add a blockquote summary.</strong> One or two sentences with the facts someone needs to understand the rest of the file.',
 '<strong>Add H2 sections with link lists.</strong> Each item is a markdown link, then an optional colon and a short note. H1 and H2 are reserved for the file\'s structure.',
 '<strong>Link only pages you want agents to use.</strong> Keep it curated. It is an index, not a copy of your sitemap.',
 '<strong>Publish and test.</strong> Open the root file in a browser, confirm it loads as text and returns HTTP 200 as plain text, and fix any broken links.',
])}
${pre(CURL)}
<p>Look for HTTP 200 and a text content type.</p>
<p>Pick the route that fits your stack:</p>
${table(
 ['Your stack', 'How to add it'],
 [
  ['WordPress with Yoast SEO', `In Yoast SEO, go to Settings, Site features, AI tools, switch the toggle on and save. ${link('https://yoast.com/help/enable-llmstxt/', 'Yoast')} says it is not available for multisite.`],
  ['Next.js', `Add a route handler at app/llms.txt that returns your markdown as text/plain, as in ${link('https://vercel.com/academy/agent-friendly-apis/add-llms-txt', "Vercel's tutorial")}.`],
  ['WordPress with All in One SEO', `${link('https://aioseo.com/docs/how-to-create-an-llms-txt-using-all-in-one-seo/', 'All in One SEO')} enables the file by default. Open Sitemaps, then the LLMs.txt tab, to view it or exclude content.`],
  ['Framer', `${link('https://www.framer.com/help/articles/llms-txt-framer/', 'Framer')} hosts static files on Pro and Enterprise plans. Open Site Settings, then Hosting, then Files, and upload the file.`],
  ['Webflow', `${link('https://help.webflow.com/hc/en-us/articles/43240104183315-Upload-an-llms-txt-file-to-your-site', 'Webflow')} takes an upload under Site settings, SEO, LLMs.txt. The file must be UTF-8 and under 100 KB.`],
  ['GitBook docs', `${link('https://www.gitbook.com/blog/what-is-llms-txt', 'GitBook')} says it generates and updates the file automatically for published docs.`],
  ['Mintlify docs', `${MINTLIFY} generates the index, the full file and .md pages automatically for hosted docs.`],
  ['Any other host', 'Save the file as llms.txt and upload it to the web root, next to robots.txt.'],
 ],
)}
<p>Those steps are how you implement llms.txt for AI crawlers and coding agents.</p>
<p>The proposal suggests a standard link relation so clients can find it, and an "Optional" H2 for pages that can be skipped when context is short.</p>
<p>Nakama Growth keeps one, ${link('https://www.nakama.in/llms.txt', 'live on our site')}. We keep it because it is cheap, not because it earned us citations.</p>
${cta2}
${h2('What does an llms.txt example look like?')}
<p>llms.txt examples share one shape: a short markdown file with an H1, a blockquote summary and one or two H2 link lists. The example below is a made-up site, and the format follows the proposal. Lab documentation indexes can be much longer. Keep yours curated.</p>
${pre(EXAMPLE)}
${figure(`${SLUG}-anatomy`, ANATOMY_ALT, 1200, 675)}
<p>A real file has the same shape at scale. ${link('https://vercel.com/llms.txt', "Vercel's file")} opens with an H1 and a one-sentence blockquote, then a line telling agents that most pages are available as Markdown by adding .md to the URL. Links sit under H2 groups such as Start here and Documentation and guides, and the file ends with Optional. It runs about 15 KB.</p>
<p>Three live files show the same shape at documentation scale: ${link('https://supabase.com/llms.txt', "Supabase's")} is about 66 KB, grouped under Documentation, Pricing, Product overviews and API and agent resources. ${link('https://platform.claude.com/llms.txt', "Anthropic's")} runs about 113 KB. ${link('https://docs.stripe.com/llms.txt', "Stripe's")} is about 99 KB with 27 H2 sections, and it opens with instructions for agents. Mintlify's ${link('https://www.mintlify.com/blog/real-llms-txt-examples', 'real examples post')} walks through more.</p>
<p>Notice what these files leave out: no keyword list and no claim about rankings. Where they speak to agents, they give plain facts, such as how to fetch Markdown pages or which package version to install. Curate it, keep the notes factual, and keep the links current.</p>
${h2('What is llms-full.txt?')}
<p>llms-full.txt is a companion file some sites publish that holds the full text of their key pages in one markdown document, instead of only links. It is a convention built on the shorter index, not part of the core proposal, so check any tool that asks for it before you spend time on it.</p>
<p>The reasoning is convenience: one link, one fetch, all the text. The cost is size. ${MINTLIFY}, which generates both files for hosted docs, says it developed llms-full.txt with Anthropic and warns the larger file can take longer to load and process.</p>
<p>Nakama Growth publishes one at ${link('https://www.nakama.in/llms-full.txt', 'nakama.in/llms-full.txt')}. Ahrefs' study measured the index file only, so it says nothing about how often anyone fetches llms-full.txt.</p>
${h2('Do you need an llms.txt generator?')}
<p>No. An llms.txt generator is a tool that builds the file from your sitemap or CMS. It saves typing, and many documentation platforms generate the file automatically. You do not need one for the file to be valid, because the format is plain markdown you can write by hand in minutes.</p>
<p>If you use a generator, review the output. Remove pages you would not want an agent to use, add short notes, and re-run it when your site changes.</p>
${h2('What should you do instead of relying on llms.txt?')}
<p>Fix the basics that do not depend on any single file. Keep important pages indexable and crawlable, publish short and current facts, and earn accurate mentions on other sites. Google and OpenAI document the crawl and index steps below. You can test all three.</p>
<p>Start with three checks:</p>
${ul([
 "Is your key page indexed and eligible to show with a snippet in Google? Google's guide requires it for generative AI features.",
 `Are the crawlers you want to appear in allowed? Our ${link('https://www.nakama.in/journal/geo-audit', 'GEO audit guide')} lists the bots to check.`,
 `Do your pricing and feature pages say the facts in plain text, with the answer in the first sentences under the heading? Our ${link('https://www.nakama.in/journal/answer-engine-optimization', 'AEO playbook')} covers that page work. Mentions on other sites still matter. A file on your own site is not a substitute for that.`,
])}
<p>Those crawler names are not interchangeable: ${link('https://developers.openai.com/api/docs/bots', 'OpenAI documents')} GPTBot as the training crawler, OAI-SearchBot as the bot you allow to be eligible for ChatGPT search, and ChatGPT-User as the fetcher that may visit a page when a person asks. A ${code('Google-Extended')} rule in robots.txt does not control AI Overviews or AI Mode; ${link('https://developers.google.com/crawling/docs/google-extended', 'Google says')} to use the Search generative AI control in Search Console for that. The ChatGPT-specific steps are in ${link('https://www.nakama.in/journal/how-to-rank-in-chatgpt', 'how to rank in ChatGPT')}.</p>
<p>Structure helps too. In the ${link('https://www.sistrix.com/blog/citation-worthiness-study/', 'SISTRIX study')}, a page with a table of contents was cited 1.7 times as often as a page without one on the same domain. That is a correlation, not proof. It costs less than a file nobody fetches, and this page has one.</p>
<p>If you want a second pair of eyes on those three, that is what our ${link('https://www.nakama.in/services/ai-visibility-audit', 'AI visibility audit')} covers. Ongoing work from there sits in our ${link('https://www.nakama.in/services/geo', 'GEO services')} and ${link('https://www.nakama.in/services/aeo', 'AEO services')}.</p>
${h2('Frequently asked questions')}
${faqHtml}
${band}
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
 const cleaned = stripJournalCta(html).replace(/<figure[\s\S]*?<\/figure>/g, '').replace(/<nav[\s\S]*?<\/nav>/g, '');
 const out: string[] = [];
 for (const m of cleaned.matchAll(/<(h1|h3|p|li|pre|td)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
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

export const llmsTxtArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: H1,
 description: DESCRIPTION,
 readTime: '16 min read',
 motif: 'guide',
 metaTitle: META_TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: 'Sandeep Kumar',
 /** PREVIEW true: noindex,follow, and this note stays out of the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 /** Keep reading stays on the ChatGPT ranking guide. A noindex preview can still show that one card. */
 nextSlug: 'how-to-rank-in-chatgpt',
 coverImage: {src: `/journal/${SLUG}/${SLUG}-cover.png`, width: 1920, height: 1080},
 ogImage: {
  url: `${CANONICAL}/${SLUG}-og.png`,
  width: 1200,
  height: 630,
  alt: OG_ALT,
  type: 'image/png',
 },
 jsonLd: articleLd,
 bodyHtml,
 sections: sectionsFromBody(bodyHtml),
};
