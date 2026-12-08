import type {Article} from './articles';
import {journalCta, QUOTE_URL, stripJournalCta} from './cta';

/**
 * Preview. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible freshness line, JSON-LD,
 * og/article times and, once PREVIEW is false, the sitemap lastmod via `date`.
 * Re-stamp both to the real ship time on go-live. They stay equal at launch.
 *
 * PREVIEW true: robots noindex,nofollow, and this note stays out of the sitemap,
 * llms.txt, llms-full.txt, RSS, /resources, the author page and other listings.
 * Set PREVIEW to false only on a merge GO.
 */
const PUBLISHED_AT = '2026-12-08T19:00:00+05:30';
const MODIFIED_AT = '2026-12-08T19:00:00+05:30';
const PREVIEW = true;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const SLUG = 'how-to-get-cited-by-gemini';
const TITLE = "How to Get Cited by Gemini: Gemini SEO Guide (2026)";
const H1 = "How to get cited by Gemini";
const DESCRIPTION = "Gemini SEO guide: how to get cited by Gemini, what Google documents about the Gemini app's sources, and the page fixes SaaS, tech and AI teams can make.";
/** Field-notes blurb for llms.txt. Applied only once PREVIEW is false and this note enters feedArticles. */
const LLMS_DESCRIPTION = "How to get cited by Gemini, based on Google's documentation: let Googlebot crawl and index the page, set Google-Extended on purpose, and publish short current facts the Gemini app can link.";
const FRESHNESS = `Updated ${shortDate(MODIFIED_AT)}`;
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const HERO_ALT = "Nakama Growth journal cover: How to get cited by Gemini, what Google documents, with an answer card citing your page.";
const OG_ALT = "How to get cited by Gemini, a Gemini SEO guide from Nakama Growth, shown as an answer card citing your page from search.";
const HERO_PNG = `${CANONICAL}/${SLUG}-hero.png`;
const HERO_4X3_URL = `${CANONICAL}/${SLUG}-hero-4x3.png`;
const HERO_1X1_URL = `${CANONICAL}/${SLUG}-hero-1x1.png`;
const OG_URL = `${CANONICAL}/${SLUG}-og.png`;
const AUTHOR_URL = 'https://www.nakama.in/authors/sandeep-kumar';

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string}[] = [
 {
  q: "How do I get my content cited by Gemini?",
  a: "To get your content cited by Gemini, let Googlebot crawl and index the page, keep noindex off it, leave Google-Extended allowed, and write short, dated facts that answer buyer questions. Google says the Gemini app grounds some answers in the Search index, but it does not publish how the app picks sources.",
 },
 {
  q: "If I block Google-Extended, will Gemini stop citing my site?",
  a: "Not necessarily. Google does not say that blocking Google-Extended removes you from Gemini app answers. It limits how Google uses your content for training and for grounding in non-Search products such as the Gemini app. Google also says models may still mention or link to your domain if other sites that allow Google-Extended mention or link to you.",
 },
 {
  q: "Does the Search Console generative AI setting control the Gemini app?",
  a: "Google's help page for the Search generative AI control lists AI Overviews, AI Mode and generative AI features in Google Discover. It does not mention the Gemini app, and Google says the control does not affect AI training. For the Gemini app, the control Google names is Google-Extended.",
 },
 {
  q: "How is the Gemini app different from AI Overviews and AI Mode?",
  a: "They are separate surfaces with separate controls. AI Overviews and AI Mode are Google Search features covered by the Search Console generative AI setting, along with Discover, and that setting's help page does not list the Gemini app. The Gemini app grounds some answers in Google Search results, and Google-Extended is the control Google names for it.",
 },
 {
  q: "Does Gemini read llms.txt?",
  a: "Google has not documented that the Gemini app reads llms.txt. For Google Search, including its generative AI features, Google says you don't need AI text files or special markup, because Google Search doesn't use them. See whether other engines have documented the file.",
 }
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
   "image": [
    HERO_PNG,
    HERO_4X3_URL,
    HERO_1X1_URL
   ],
   "datePublished": PUBLISHED_AT,
   "dateModified": MODIFIED_AT,
   "inLanguage": "en",
   "articleSection": "Guide",
   "author": {
    "@id": `${AUTHOR_URL}#person`
   },
   "publisher": {
    "@id": "https://www.nakama.in/#organization"
   },
   "mainEntityOfPage": {
    "@id": `${CANONICAL}#webpage`
   },
   "url": CANONICAL,
   "isPartOf": {
    "@id": "https://www.nakama.in/#website"
   }
  },
  {
   "@type": "WebPage",
   "@id": `${CANONICAL}#webpage`,
   "url": CANONICAL,
   "name": TITLE,
   "description": DESCRIPTION,
   "inLanguage": "en",
   "isPartOf": {
    "@id": "https://www.nakama.in/#website"
   },
   "publisher": {
    "@id": "https://www.nakama.in/#organization"
   },
   "mainEntity": {
    "@id": `${CANONICAL}#article`
   },
   "primaryImageOfPage": {
    "@id": `${CANONICAL}#primaryimage`
   },
   "breadcrumb": {
    "@id": `${CANONICAL}#breadcrumb`
   },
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
   "name": "Sandeep Kumar",
   "jobTitle": "SEO and GEO Specialist",
   "url": AUTHOR_URL,
   "image": {
    "@type": "ImageObject",
    "url": "https://www.nakama.in/authors/sandeep-kumar-nakama-seo-geo-800.webp",
    "contentUrl": "https://www.nakama.in/authors/sandeep-kumar-nakama-seo-geo-800.webp",
    "width": 800,
    "height": 800,
    "caption": "Sandeep, SEO and GEO Specialist at Nakama Growth"
   },
   "worksFor": {
    "@id": "https://www.nakama.in/#organization"
   },
   "sameAs": [
    "https://www.linkedin.com/in/marketingbysandeep/"
   ]
  },
  {
   "@type": "BreadcrumbList",
   "@id": `${CANONICAL}#breadcrumb`,
   "itemListElement": [
    {
     "@type": "ListItem",
     "position": 1,
     "name": "Home",
     "item": "https://www.nakama.in/"
    },
    {
     "@type": "ListItem",
     "position": 2,
     "name": "Resources",
     "item": "https://www.nakama.in/resources"
    },
    {
     "@type": "ListItem",
     "position": 3,
     "name": TITLE,
     "item": CANONICAL
    }
   ]
  },
  {
   "@type": "FAQPage",
   "@id": `${CANONICAL}#faq`,
   "isPartOf": {
    "@id": `${CANONICAL}#webpage`
   },
   "mainEntity": FAQS.map(({q, a}) => ({
    "@type": "Question",
    "name": q,
    "acceptedAnswer": {
     "@type": "Answer",
     "text": a
    }
   }))
  }
 ]
};

const h2 = (text: string) => `<h2 id="${faqId(text)}">${text}</h2>`;
const h3 = (text: string) => `<h3 id="${faqId(text)}">${text}</h3>`;

const faqHtml = FAQS.map(({q, a}) => `<h3 id="${faqId(q)}">${q}</h3>\n<p>${a
 .replace('Search generative AI control', '<a href="https://support.google.com/webmasters/answer/16908024">Search generative AI control</a>')
 .replace("you don't need AI text files or special markup", '<a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">you don\'t need AI text files or special markup</a>')
 .replace('whether other engines have documented the file', '<a href="https://www.nakama.in/journal/llms-txt">whether other engines have documented the file</a>')
}</p>`).join('\n');

const cta1 = journalCta({
 variant: 'inline',
 id: 'how-to-get-cited-by-gemini-1',
 headline: 'Want these pages ready before your buyers ask Gemini?',
 sub: 'Share your site, goals, budget and timeline. We confirm scope on a 15-minute pricing call, then send a written proposal.',
 buttonHref: QUOTE_URL,
});
const cta2 = journalCta({
 variant: 'inline',
 id: 'how-to-get-cited-by-gemini-2',
 headline: 'Missing an owner for part of this?',
 sub: 'Robots rules across subdomains, page rewrites or re-running buyer prompts in Gemini and other AI engines. Tell us which parts your team cannot staff.',
 buttonHref: QUOTE_URL,
});
/** End band. Get a quote, the free AI visibility check, and Book a call. Book a call is a button.nkf-btn so the site-wide booking dialog opens. */
const ctaBand = journalCta({
 variant: 'band',
 id: 'how-to-get-cited-by-gemini-3',
 eyebrow: 'Next step',
 headline: 'See where Gemini and other AI engines cite you, and what to fix first',
 sub: "Nakama Growth tracks and improves Gemini visibility for SaaS, tech and AI brands, alongside ChatGPT, Perplexity and Google AI Overviews. Tell us where you stand and we'll come back with a plan and a price.",
 buttonHref: QUOTE_URL,
}).replace(
 '</a></div></aside>',
 '</a><button type="button" class="nkf-btn" aria-haspopup="dialog">Book a call</button></div></aside>',
);

const authorBox = `<div class="author-box" id="sandeep-kumar">
<img src="/authors/sandeep-kumar-nakama-seo-geo.webp" srcset="/authors/sandeep-kumar-nakama-seo-geo.webp 400w, /authors/sandeep-kumar-nakama-seo-geo-800.webp 800w" sizes="96px" alt="Sandeep, SEO and GEO Specialist at Nakama Growth" width="96" height="96" loading="lazy" decoding="async">
<div class="author-box-text">
<p><a href="${AUTHOR_URL}" rel="author">Sandeep Kumar</a> is an SEO and GEO Specialist at Nakama Growth in Delhi. He writes content built for AI answers: pages that answer a buyer's question in plain words, so ChatGPT, Perplexity and Google AI Overviews can quote them. His focus is B2B software comparison content that AI tools can pick up and cite.</p>
</div>
</div>`;

/** Hero sits once, right after the byline. Eager, fetchpriority high. Nothing else gets fetchpriority high. */
const coverHtml = `<figure><picture><source srcset="/journal/${SLUG}/${SLUG}-hero.webp" type="image/webp"><img src="/journal/${SLUG}/${SLUG}-hero.png" alt="${HERO_ALT}" width="1600" height="900" loading="eager" fetchpriority="high" decoding="async"></picture></figure>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${TITLE}</li></ol></nav>
<h1 id="${faqId(H1)}" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Sandeep Kumar</a>, SEO and GEO Specialist, Nakama Growth</p>
${coverHtml}
<p>How to get cited by Gemini comes down to three things Google documents: let Googlebot crawl and index your pages, decide your Google-Extended rule on purpose, and publish short, current facts the Gemini app can link to. Google says some Gemini app responses are grounded on Search results, and when sources are available the app can show links.</p>
<p>Gemini SEO, in this sense, means getting cited by Gemini, not using Gemini to do SEO. Some teams call it Google Gemini SEO or SEO for Gemini. The goal is the same: becoming a page the Gemini app links to when buyers ask about your category.</p>
<p>This guide is for SaaS, tech and AI companies, and it covers the Gemini app. AI Overviews and AI Mode are Google Search features with their own controls, covered in our guide to <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews">ranking in Google AI Overviews</a>. Google does not publish how the app chooses which pages to link, so no one outside Google can promise a citation.</p>
<blockquote><p><strong>Quick answer</strong></p><ul><li>Keep Googlebot able to crawl and index the pages you want cited. Google says content available to Googlebot may be used by non-Search products "such as the Gemini app".</li><li>Gemini can always use public information from Google Search, even when signed out. Not every response has sources.</li><li>Google's Google-Extended page, updated 24 Nov 2026, says it limits training and non-Search grounding and does not affect Google Search. The Search Console "Search generative AI" setting covers AI Overviews, AI Mode and Discover. Its help page does not list the Gemini app.</li><li>Our reading: write facts that stand alone as a quote, in plain HTML, with true dates.</li><li>Our reading: check pricing, integration, security and changelog pages first. Google has not said which page types the Gemini app prefers.</li></ul></blockquote>
<p>Short on time? Jump to <a href="#which-gemini-checks-should-a-saas-site-run">the 7-point Gemini check for SaaS sites</a>.</p>
<blockquote><p><strong>How we checked</strong></p><p>We started with published outside research on Gemini citations: the 2026 preprint <a href="https://arxiv.org/abs/2610.15033">What Drives AI Citations?</a> by Mahe Chen and Nick Koudas, which measured Gemini through Google's public API with Search grounding. We then read each Google Search Central page and Gemini Apps Help page linked in this guide on 8 Dec 2026. Quotes are copied from those pages. Where Google is silent, we say so.</p></blockquote>
<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>8 sections</span></p><ol><li><a href="#${faqId("How do you rank in Gemini?")}">How do you rank in Gemini?</a></li><li><a href="#${faqId("Which Google crawler needs access before Gemini can cite you?")}">Which Google crawler needs access before Gemini can cite you?</a></li><li><a href="#${faqId("What does Google-Extended control for the Gemini app?")}">What does Google-Extended control for the Gemini app?</a></li><li><a href="#${faqId("What makes content citable by Gemini?")}">What makes content citable by Gemini?</a></li><li><a href="#${faqId("How do you check if Gemini cites your brand?")}">How do you check if Gemini cites your brand?</a></li><li><a href="#${faqId("How do you correct what Gemini says about your brand?")}">How do you correct what Gemini says about your brand?</a></li><li><a href="#${faqId("Which Gemini checks should a SaaS site run?")}">Which Gemini checks should a SaaS site run?</a></li><li><a href="#${faqId("FAQ")}">FAQ</a></li></ol></nav>
${h2("How do you rank in Gemini?")}
<p>You don't rank in Gemini the way you rank in Google Search. You get cited. The Gemini app writes one answer and, for some responses, links to pages from the Google Search index. Google publishes no ranking order for those links, so Gemini SEO, or how to rank in Gemini, really means becoming a page Gemini chooses to link.</p>
<p>Google's <a href="https://support.google.com/gemini/answer/13594961">Gemini Apps Privacy Hub</a>, updated 2 Dec 2026, says "some Gemini responses are grounded on Search results." Google's <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-controls">generative AI controls page</a>, updated 24 Nov 2026, defines grounding as "Looking up relevant, fresh information from the Google Search index when answering a prompt" and says it is used "in non-Search generative AI products (such as the Gemini app)."</p>
<p>Two jobs are in your control: being in the Search index Gemini draws on, and having a page worth linking once it does. The cross-engine method is in our <a href="https://www.nakama.in/journal/answer-engine-optimization">answer engine optimization playbook</a>. The other engines are in <a href="https://www.nakama.in/journal/how-to-rank-in-chatgpt">how to rank in ChatGPT</a>, <a href="https://www.nakama.in/journal/perplexity-seo">Perplexity SEO</a> and <a href="https://www.nakama.in/journal/how-to-get-cited-by-claude">how to get cited by Claude</a>.</p>
${h3("When does Gemini use Google Search?")}
<p>Gemini can use Google Search, but Google does not say when it decides to. Google's help page on <a href="https://support.google.com/gemini/answer/13695044">Connected Apps in Gemini</a> says "Gemini can always use public information from Google Search, even if History is off or you're signed out."</p>
<p>Google's page on <a href="https://support.google.com/gemini/answer/16279220">responses from Gemini Apps</a> warns that Gemini "can misrepresent how it works," including when asked how it cites sources. Gemini's own account of how it picks sources is not evidence.</p>
${h3("What does the Sources button show?")}
<p>The Sources button shows links Gemini chose to attach to an answer, when it attaches any. Google's help page on <a href="https://support.google.com/gemini/answer/14143489">viewing related sources</a> says "Gemini Apps may provide links to sources and related content for you to dig deeper," and those links can include public websites and uploaded files.</p>
<p>On the computer version, Google says the Sources button sits "at the bottom of the response or in-line throughout the response," and that "Not all responses include related links or sources."</p>
<ul><li><strong>Long quotes get a link.</strong> "If Gemini Apps directly quotes a large amount of text from a webpage, you'll see a link to that webpage in the sources list."</li><li><strong>Links are related, not proof.</strong> Google describes the links as content "related to parts of Gemini's response." It does not say every listed page is a page the answer was built from.</li></ul>
${h3("What does outside research say Gemini cites?")}
<p>In one outside study, Gemini's API answers cited 10.1 pages each, 83% of them on third-party websites, meaning sites other than the provider and its competitors. The <a href="https://arxiv.org/abs/2610.15033">Chen and Koudas preprint</a> (arXiv v1, 10 Oct 2026) describes patterns in its own sample, not Google rules. It sent 651 questions written for a US fiber internet provider to each engine's public API with web search on, from 24 June to 21 September 2026.</p>
<p>The paper adds three findings that matter for Gemini:</p>
<ul><li><strong>Reddit is a large source.</strong> Reddit alone accounted for 13.1% of Gemini's citations in that dataset.</li><li><strong>Matching titles went with more citations.</strong> Comparing pages on the same website, a one standard deviation better title match went with 16.8% more Gemini citations.</li><li><strong>Google's top 10 is not the list.</strong> In the authors' API replay, for the queries Gemini itself ran, only 5.6% of the pages it cited were in Google's top 10.</li></ul>
<p>That study ran through the Gemini API, not the Gemini app, and these figures come from one market, US home internet. Our reading: Gemini answers often lean on third-party pages, so your own pages and your listings elsewhere both need to say the same accurate things.</p>
${h3("Which Gemini claims should you check?")}
<p>Seven claims about Gemini and Google's AI controls are worth checking against Google's documentation before you act on them. Google separates the Gemini app from Search features and publishes no ranking weights for the app. Each row shows what Google documents and how far the claim goes.</p>
<div class="article-table"><table><caption style="caption-side:top;text-align:left;color:#8e8a84;font-size:13px;line-height:1.5;padding:0 0 10px">Table: Seven Gemini claims checked against Google documentation</caption><thead><tr><th scope="col">Claim you will see</th><th scope="col">What Google documents</th><th scope="col">Verdict</th></tr></thead><tbody><tr><td>"Blocking Google-Extended removes you from AI Overviews."</td><td>Google-Extended "doesn't impact a site's inclusion in Google Search." AI Overviews and AI Mode use the Search generative AI control.</td><td>Mixes up two controls</td></tr><tr><td>"Allowing Google-Extended makes Gemini cite you."</td><td>It permits training and non-Search grounding. No citation is promised.</td><td>Not documented</td></tr><tr><td>"Blocking Google-Extended keeps you out of Gemini answers."</td><td>Models "may still output references or links to domains that have disallowed Google-Extended" when other sites mention or link to you.</td><td>Only partly true</td></tr><tr><td>"The Search Console AI setting controls the Gemini app."</td><td>Its help page lists AI Overviews, AI Mode and generative AI features in Discover. The Gemini app is not listed.</td><td>Not documented</td></tr><tr><td>"Gemini shows sources on every answer."</td><td>"Not all responses include related links or sources."</td><td>False</td></tr><tr><td>"You need llms.txt or special schema for Gemini."</td><td>For Google Search, Google says <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">you don't need AI text files or special markup</a>. Nothing is published for the app.</td><td>Not documented</td></tr><tr><td>"Gemini cites whatever ranks first in Google."</td><td>Google publishes no selection rules for the app. The Chen and Koudas sample found few cited pages in Google's top 10.</td><td>Not from Google</td></tr></tbody></table></div>
${h2("Which Google crawler needs access before Gemini can cite you?")}
<p>Googlebot is the crawler to allow. Google's <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-controls">generative AI controls page</a> says that when you make content available to Googlebot, it may be used by Google Search and by "non-Search products and generative AI services at Google (such as the Gemini app)."</p>
<p>One caution from the <a href="https://arxiv.org/abs/2610.15033">Chen and Koudas preprint</a>: 19.9% of the pages Gemini cited through the API disallowed Googlebot in robots.txt when the authors downloaded them, which may not match what Google saw when it fetched the page. Our reading: a Googlebot block is not a reliable way to keep a page out of Gemini answers. The control Google names for grounding in non-Search products such as the Gemini app is <a href="#what-does-google-extended-control-for-the-gemini-app">Google-Extended</a>, and allowing Googlebot is still the documented route in.</p>
<p>Google's pages do not name a separate crawler for the Gemini app's Search grounding. Our reading: a page also has to be indexed to be a grounding candidate, because Google defines grounding as looking up information "from the Google Search index."</p>
<p>Google's list of <a href="https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers">user-triggered fetchers</a> names Google-GeminiNotebook, which fetches individual URLs that Gemini Notebook users add as sources for their projects. That is a user-requested feature, not the Gemini app's Search grounding, and Google says user-triggered fetchers generally ignore robots.txt.</p>
<p>Set robots rules on every host you want Gemini to use, not just www, because docs, help and trust subdomains each serve their own robots.txt. For the full allow list across AI engines, use Step 3 of our <a href="https://www.nakama.in/journal/geo-audit#step-3-which-ai-crawlers-should-i-allow">GEO audit</a>.</p>
${h3("Does noindex or nosnippet keep a page out of Gemini?")}
<p>Google documents noindex and nosnippet for Search features, not for the Gemini app by name. Its controls page says noindex "Tells Google not to index a page or let it appear in Google Search results, including Search generative AI features." Because the app grounds on the Search index, our reading is that noindexed pages also leave Gemini's pool.</p>
<p>The snippet rules are less clear. Google's <a href="https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag">robots meta tag doc</a> says nosnippet will "prevent the content from being used as a direct input for AI Overviews and AI Mode," and that max-snippet limits how much of it may be used. Google does not say they apply in the Gemini app.</p>
${h2("What does Google-Extended control for the Gemini app?")}
<p>Google-Extended controls whether Google can use your content for training and for grounding in its non-Search generative AI products, and the Gemini app is the example Google names. It does not affect Google Search, and it does not control AI Overviews or AI Mode, which have a separate Search Console setting.</p>
<p>Google's <a href="https://developers.google.com/crawling/docs/google-extended">Google-Extended page</a> calls it "a standalone product token" for training and "grounding (providing content from the Google Search index to the model at prompt time to improve factuality and relevancy) in those Google products, aside from Search and other Search services." It adds "Google-Extended doesn't impact a site's inclusion in Google Search nor is it used as a ranking signal in Google Search."</p>
<p>The Gemini app is named on the <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-controls">generative AI controls page</a>, which says Google-Extended "Limits how your content is used to train and ground certain commercially available generative AI products and services." Google does not say in one sentence that blocking Google-Extended removes you from Gemini app answers.</p>
<p>Google states one limit plainly: "Even if your website disallows Google-Extended, if other websites (that haven't disallowed Google-Extended) mention or link to your site, then your site might be mentioned or linked to in generative AI responses as a result."</p>
<p>Google's Google-Extended page adds three details:</p>
<ul><li><strong>No separate crawler.</strong> Google says it "doesn't run a separate 'Google-Extended web crawler'". Googlebot and other crawlers "record the page's Google-Extended status," and Google's systems then apply it "to restrict downstream training and non-Search grounding."</li><li><strong>Paths work.</strong> The token "can be applied to your entire site or specific paths."</li><li><strong>A training signal is coming.</strong> Google "intends to support the shared machine-readable training preference signal (with user-agent: __usage_ai-training) in early 2027." Google calls it a training preference and does not say it changes grounding.</li></ul>
<p>Google's "Which control should I use?" table on the controls page maps goals to settings. This table arranges Google's statements by surface (our arrangement):</p>
<div class="article-table"><table><caption style="caption-side:top;text-align:left;color:#8e8a84;font-size:13px;line-height:1.5;padding:0 0 10px">Table: Which Google control applies to which surface</caption><thead><tr><th scope="col">Surface</th><th scope="col">What Google calls it</th><th scope="col">Control Google names</th><th scope="col">Where to set it</th></tr></thead><tbody><tr><td>Gemini app</td><td>Non-Search generative AI product</td><td>Google-Extended</td><td>robots.txt</td></tr><tr><td>AI Overviews, AI Mode, generative AI in Discover</td><td>Search generative AI features</td><td>Search generative AI control</td><td>Search Console settings</td></tr><tr><td>Google Search results</td><td>Google Search</td><td>Googlebot access, noindex</td><td>robots.txt, page HTML or X-Robots-Tag</td></tr></tbody></table></div>
<p>For most SaaS brands that want Gemini visibility, Google's first example goal is the one to match: keep the site "accessible to Googlebot, without disallowing Google-Extended in robots.txt or excluding your site with the Search generative AI control."</p>
${h3("Does the Search Console generative AI setting cover Gemini?")}
<p>The Search Console generative AI setting is documented for three features, and Google's help page does not list the Gemini app. The <a href="https://support.google.com/webmasters/answer/16908024">Search generative AI control</a> page names AI Overviews, AI Mode and "Generative AI features in Google Discover." Google adds "We expect to update this list over time." It rolled out to all websites worldwide as of 31 August 2026.</p>
<p>The options are Include (the default), Exclude and Inherit from parent. Google says "This control doesn't affect AI training; to limit training of the models used to generate responses in Search generative AI features, use Google-Extended." For non-Search products such as the Gemini app, the control Google names is Google-Extended.</p>
${h2("What makes content citable by Gemini?")}
<p>In our reading, Gemini can cite a page most easily when one passage answers one buyer question without the rest of the page, shows an honest date and sits in HTML that Googlebot can index. Google has not published citation guidance for the Gemini app.</p>
<p>Google's <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">guide to optimizing for generative AI features on Google Search</a>, updated 2 Dec 2026, is written for AI Overviews and AI Mode, which our <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews">AI Overviews guide</a> covers in full. Its advice to create "non-commodity content" and keep "important information accurate and up to date" is the closest first-party guidance for the Gemini app.</p>
<p>For a SaaS page, that comes down to five habits:</p>
<ul><li><strong>One fact per sentence.</strong> "[Product] Pro costs [price] per user per month" works as a quote. "Our flexible plans scale with you" gives Gemini nothing to quote.</li><li><strong>Say the product name.</strong> A sentence that opens with "It" or "This plan" makes no sense once it is lifted out of the page.</li><li><strong>Match the title to the question.</strong> In the Chen and Koudas sample, title match went with more Gemini citations within the same website.</li><li><strong>Keep dates true.</strong> Google's <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality">attribution and factuality page</a> says "Avoid changing a page's date unless the content has substantially changed."</li><li><strong>Keep key facts in the text.</strong> The same page says to "Make sure important information is available in text." In the preprint, pages whose main text needed JavaScript got 10.6% fewer Gemini citations within the same website. Our GEO audit shows how to <a href="https://www.nakama.in/journal/geo-audit#step-4-is-your-key-saas-content-visible-without-javascript">check whether key SaaS content is visible without JavaScript</a>.</li></ul>
<p>For SaaS sites, the pages to check first are pricing, integrations, security and the changelog. The checks table below lists what to look for.</p>
${cta1}
${h2("How do you check if Gemini cites your brand?")}
<p>Check brand mentions in Gemini by running the same buyer prompts in the Gemini app on a schedule and recording whether your brand is mentioned and your pages are linked. Run each prompt several times and compare weeks, not single chats. One answer is a sample, not a measurement.</p>
<p>Log whether the Sources button appeared, and the signed-in state, for every run.</p>
<p>Gemini app visits that do reach your site arrive in analytics as gemini.google.com, which is separate from AI Overviews and AI Mode traffic on google.com, as our <a href="https://www.nakama.in/journal/track-ai-referral-traffic-ga4">GA4 AI referral guide</a> shows. For the full method, including how to build the prompt list and score mentions over time, use our guide on how to <a href="https://www.nakama.in/journal/track-brand-mentions-in-ai-search">track brand mentions in AI search</a>.</p>
${h2("How do you correct what Gemini says about your brand?")}
<p>To correct what Gemini says about your brand, fix the source page it relies on, then report the wrong answer inside Gemini. If the wrong fact comes from your own page, update that page. If it comes from a review site or directory, fix the listing there. Google documents no removal request specific to the Gemini app.</p>
<ul><li><strong>Fix your own page first.</strong> For Search features, Google's <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality">attribution and factuality page</a> says Google "picks up the change the next time it crawls the page." Our reading: the fix reaches Gemini the same way, because the app grounds on the same index.</li><li><strong>Report the answer.</strong> Google's <a href="https://support.google.com/gemini/answer/16279220">responses page</a> says "If you see a hallucination or something that isn't accurate, please click the thumbs down button and provide your feedback."</li><li><strong>Fix third-party listings.</strong> If the wrong fact sits on a review site or directory, correct it there. Our GEO audit shows how to <a href="https://www.nakama.in/journal/geo-audit#step-5-which-sources-do-ai-engines-cite-for-my-category">find which sources each engine cites for your category</a>.</li></ul>
${h2("Which Gemini checks should a SaaS site run?")}
<p>A SaaS site should run seven Gemini checks: Googlebot access, the right Google-Extended rule, indexed key pages, no stray nosnippet, a deliberate Search generative AI setting, quotable dated facts, and repeat prompt tests. Each row names the Google page behind it.</p>
<div class="article-table"><table><caption style="caption-side:top;text-align:left;color:#8e8a84;font-size:13px;line-height:1.5;padding:0 0 10px">Table: Seven Gemini checks for SaaS sites, with the source for each</caption><thead><tr><th scope="col">Check</th><th scope="col">What to look for</th><th scope="col">Google source</th></tr></thead><tbody><tr><td>1. Googlebot access on every host</td><td>www, docs, help and trust hosts are crawlable</td><td>Generative AI controls page</td></tr><tr><td>2. Google-Extended rule</td><td>Not disallowed, unless you chose to limit it</td><td>Google-Extended page</td></tr><tr><td>3. Key pages indexed</td><td>Pricing, integration, security and changelog pages indexed, no stray noindex</td><td>Generative AI controls page</td></tr><tr><td>4. Snippet rules</td><td>No nosnippet or tight max-snippet on pages you want quoted (Google documents these for Search features; the Gemini app is not named)</td><td>Robots meta tag doc</td></tr><tr><td>5. Search generative AI setting</td><td>Set on purpose; it covers AI Overviews, AI Mode and Discover</td><td>Search Console Help</td></tr><tr><td>6. Quotable facts in text, with true dates</td><td>One fact per sentence, in the HTML, true dates</td><td>Attribution and factuality page</td></tr><tr><td>7. Repeat tests</td><td>Same buyer prompts on a schedule, with setup and Sources logged</td><td>Sources help page</td></tr></tbody></table></div>
<p>Rows 1 to 6 are fixes to make once. Row 7 repeats: the same prompts, run on a schedule, with each Gemini answer read on its own.</p>
<p>If you want a team to see where AI engines cite you today and what to fix first, our <a href="https://www.nakama.in/services/ai-visibility-audit">AI visibility audit</a> covers that. To start smaller, try the <a href="https://www.nakama.in/services/ai-visibility-audit#free-ai-visibility-check">free AI visibility check</a>. For ongoing work, see our <a href="https://www.nakama.in/services/geo">GEO services</a> and <a href="https://www.nakama.in/services/aeo">AEO services</a>.</p>
${cta2}
${h2("FAQ")}
${faqHtml}
${ctaBand}
${h2("About the author")}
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

export const howToGetCitedByGeminiArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: TITLE,
 description: DESCRIPTION,
 llmsDescription: LLMS_DESCRIPTION,
 readTime: '15 min read',
 motif: 'guide',
 metaTitle: TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: 'Sandeep Kumar',
 /** PREVIEW true: noindex,nofollow, and this note stays out of the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 nofollow: PREVIEW,
 /** Keep reading goes to the GEO audit guide. A noindex preview can still show that one card. */
 nextSlug: 'geo-audit',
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
