import type {Article} from './articles';
import {journalCta, QUOTE_URL, stripJournalCta} from './cta';

/**
 * Journal post: How to Rank in Google AI Mode. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible freshness line, JSON-LD,
 * og/article times and, because PREVIEW is false, the sitemap lastmod via `date`.
 * Publish dates are set to the real ship time in the final commit before merge.
 */
const PUBLISHED_AT = '2026-12-22T00:33:56+05:30';
const MODIFIED_AT = '2026-12-22T00:33:56+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const SLUG = 'how-to-rank-in-google-ai-mode';
const TITLE = 'How to Rank in Google AI Mode: A Practical Guide for 2026';
const H1 = 'How to Rank in Google AI Mode: A Practical Guide for 2026';
const DESCRIPTION = 'How to rank in Google AI Mode: what Google confirms, how follow-ups pick cited pages, six steps, and how to track AI Mode visibility in Search Console.';
const FRESHNESS = `Updated ${shortDate(MODIFIED_AT)}`;
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const HERO_ALT = "Nakama Growth journal cover: How to rank in Google AI Mode, showing a long AI Mode question with three follow-up turns pointing to cited passages on a page.";
const OG_ALT = HERO_ALT;
const HERO_PNG = `${CANONICAL}/${SLUG}-hero.png`;
const OG_URL = `${CANONICAL}/${SLUG}-og.png`;
const AUTHOR_URL = 'https://www.nakama.in/authors/yash-kumar';
const CRUMB = 'How to Rank in Google AI Mode';

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string; aHtml?: string}[] = [
 {
  q: "Is traditional SEO still important after AI Mode?",
  a: "Yes. Google says its generative AI features, including AI Mode, are rooted in its core Search ranking and quality systems, and that optimizing for generative AI search is still SEO. Crawlability, indexing, snippet eligibility and helpful content remain the foundation, while AI Mode adds emphasis on follow-ups, self-contained passages and corroboration.",
 },
 {
  q: "Is Google AI Mode the same as Gemini?",
  a: "No. Google AI Mode is a search experience inside Google Search, while Gemini is Google's AI model family and the name of its Gemini app. Google has said AI Mode uses a custom version of Gemini, and its attribution documentation says Search generative AI features use Gemini models integrated with its core ranking systems. For the Gemini app itself, see our guide on how to get cited by Gemini.",
  aHtml: "No. Google AI Mode is a search experience inside Google Search, while Gemini is Google's AI model family and the name of its Gemini app. Google has said AI Mode uses a custom version of Gemini, and its attribution documentation says Search generative AI features use Gemini models integrated with its core ranking systems. For the Gemini app itself, see our guide on <a href=\"https://www.nakama.in/journal/how-to-get-cited-by-gemini\">how to get cited by Gemini</a>.",
 },
 {
  q: "Do I need llms.txt or special schema to rank in Google AI Mode?",
  a: "No. Google lists llms.txt and other special markup among things you can ignore for Google Search, and says structured data is not required for generative AI search, with no special schema.org markup needed. Focus on eligibility, clear passages and accurate facts.",
 },
 {
  q: "How to track AI Mode in Google Search Console?",
  a: "Open the generative AI performance report to see impressions and, since 1 Dec 2026, clicks and average CTR for pages shown in AI Overviews and AI Mode. Use the Insights report for generative AI query groups and impression share where available. Neither report breaks out individual queries.",
 },
 {
  q: "How does Google AI Mode work in India?",
  a: "Google AI Mode works in India as it does elsewhere: it answers long questions with query fan-out, supports follow-ups, and accepts text, voice and images. Google introduced it in India as a Labs experiment in English on 24 Jun 2025, rolled it out to everyone in India in English on 8 Jul 2025, and began rolling it out in Hindi on 8 Sep 2025.",
 },
 {
  q: "How does Nakama Growth audit Google AI Mode visibility?",
  a: "Nakama Growth checks eligibility, runs buyer prompts and follow-ups several times in logged-out India and US views, and records whether your brand is named and your pages linked. We compare this with Search Console's generative AI report and off-site sources AI Mode cites, then build a prioritized fix list.",
 },
 {
  q: "Does ranking #1 guarantee an AI Mode citation?",
  a: "No. Eligibility and strong rankings help a page be retrieved, but AI Mode links pages that support the specific answer, and follow-ups can change which pages are useful. A page that ranks first for the head term can still miss a citation if it does not answer the follow-up clearly.",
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
 {label: "How Google AI Mode works", heading: "How Google AI Mode works and how it differs from AI Overviews and classic search"},
 {label: "What Google officially confirms", heading: "What Google officially confirms about Google AI Mode SEO"},
 {label: "Why multi-turn follow-ups decide citations", heading: "Why multi-turn follow-ups decide who stays cited in AI Mode"},
 {label: "6 practical steps to optimize for AI Mode", heading: "How to optimize websites for Google AI Mode (6 practical steps)"},
 {label: "Track AI Mode in Search Console", heading: "How to track Google AI Mode traffic and visibility in Search Console (Dec 2026)"},
 {label: "30-day AI Mode action plan", heading: "30-day Google AI Mode action plan for India and global B2B teams"},
 {label: "FAQ", heading: "Frequently asked questions about ranking in Google AI Mode"},
];

const faqHtml = (i: number) => `<h3 id="${faqId(FAQS[i].q)}">${FAQS[i].q}</h3>\n<p>${FAQS[i].aHtml ?? FAQS[i].a}</p>`;

/** End band. Get a quote, the free AI visibility check, and Book a call. Book a call is a button.nkf-btn so the site-wide booking dialog opens. */
const ctaBand = journalCta({
 variant: 'band',
 id: 'how-to-rank-in-google-ai-mode-2',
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

const diagram1 = figure(
 'google-ai-mode-vs-ai-overviews-classic-search',
 "Comparison diagram of Classic Google Search, Google AI Overviews, and Google AI Mode across query length, follow-up questions, input types including 1 in 5 global AI Mode searches using voice, images or documents, and how sources are linked.",
 1600,
 900,
);
const diagram2 = figure(
 'google-ai-mode-three-turn-buyer-passage-map',
 "Three-turn B2B buyer conversation diagram mapping an expense management buyer's head question, India pricing and GST integration follow-up, and alternatives and migration risk follow-up to the page sections that win each AI Mode citation.",
 1600,
 900,
);

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${faqId(item.heading)}">${item.label}</a></li>`).join('')}</ol></nav>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="${faqId(H1)}" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Yash Kumar</a>, Co-founder and CEO, Nakama Growth</p>
${coverHtml}
<p>How to rank in Google AI Mode starts with eligibility: your page must be indexed, snippet-eligible, and included in Search generative AI features in Search Console. No llms.txt or special schema is required. Citations go to pages answering main and follow-up questions in verifiable passages, backed by visuals and off-site corroboration, the framework Nakama Growth uses for B2B clients.</p>
${toc}
${h2("How Google AI Mode works and how it differs from AI Overviews and classic search")}
<p>What is Google AI Mode? It is a conversational search experience inside Google Search that answers complex questions with an AI-generated response, links to supporting pages, and lets people ask follow-ups. How does Google AI Mode work? Three mechanics explain it.</p>
<p><strong>Longer questions.</strong> In its <a href="https://developers.google.com/search/blog/2026/12/the-ai-search-conversation">1 Dec 2026 Search Central post</a>, Google wrote: "The average AI Mode search is triple the length of a traditional Search query!" Longer questions carry more constraints, such as budget, integrations or region, and each one is a chance for a specific passage to be useful.</p>
<p><strong>Query fan-out.</strong> Google's <a href="https://blog.google/intl/en-in/products/google-search-introducing-ai-mode-in-india/">June 2025 India announcement</a> says AI Mode "breaks your question into subtopics and issues a multitude of queries simultaneously on your behalf." Our <a href="https://www.nakama.in/journal/query-fan-out">guide to query fan-out for SaaS pages</a> covers how to map those sub-queries.</p>
<p><strong>Follow-ups and multimodal input.</strong> The same post says AI Mode lets people "go deeper through follow-up questions" with text, voice or images. On 1 Dec 2026, Google added that "one in five AI Mode searches globally use voice, images, or documents," and suggested high-quality images and videos alongside text may help pages reach those searches.</p>
<p><strong>AI Mode in India.</strong> Google brought AI Mode to India as <a href="https://blog.google/intl/en-in/products/google-search-introducing-ai-mode-in-india/">an experiment in Labs in English on 24 Jun 2025</a>, began <a href="https://blog.google/intl/en-in/feed/ai-mode-in-google-search-rolling-out-in-india/">rolling it out to everyone in India in English on 8 Jul 2025</a>, and started <a href="https://blog.google/intl/en-in/products/google-search-ai-mode-now-available-in-hindi/">rolling out AI Mode in Hindi on 8 Sep 2025</a>. Indian B2B buyers can research vendors in long English or Hindi questions.</p>
${h3("Google AI Mode vs AI Overviews and classic search")}
<p>The main difference is the conversation: classic search returns a ranked list, AI Overviews summarize one results page, and Google AI Mode keeps answering follow-up questions and accepts text, voice, images and documents.</p>
${diagram1}
<div class="article-table"><table><thead><tr><th scope="col"></th><th scope="col">Classic Google Search</th><th scope="col">Google AI Overviews</th><th scope="col">Google AI Mode</th></tr></thead><tbody>
<tr><td>How people ask</td><td>Short keyword queries</td><td>Queries that trigger a summary above results</td><td>Full sentences; average AI Mode search is triple the length of a traditional query</td></tr>
<tr><td>Follow-up questions</td><td>New search each time</td><td>Not the focus</td><td>Built in: people go deeper through follow-up questions</td></tr>
<tr><td>Input types</td><td>Mostly text</td><td>Mostly text</td><td>Text, voice, images and documents; 1 in 5 AI Mode searches globally use voice, images or documents</td></tr>
<tr><td>How sources are linked</td><td>Ranked list of links</td><td>Summary with supporting links</td><td>Inline link icons, grouped source cards and expandable link carousels</td></tr>
<tr><td>Eligibility</td><td>Indexed and allowed to show</td><td>Indexed, snippet-eligible, site included in Search generative AI features</td><td>Same</td></tr>
<tr><td>India availability</td><td>Long established</td><td>Widely available</td><td>Labs in English 24 Jun 2025; rollout to everyone 8 Jul 2025; Hindi 8 Sep 2025</td></tr>
</tbody></table></div>
<p>An AI Overview summarizes one results page, while AI Mode is built for a conversation, so the Google AI Overviews vs AI Mode question comes down to how many follow-ups your page can keep answering. For the AI Overviews side, see our guide on <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews">how to rank in Google AI Overviews</a>.</p>
${h2("What Google officially confirms about Google AI Mode SEO")}
<p>Google confirms that its generative AI features, including AI Mode, are rooted in its core Search ranking and quality systems, and that the same SEO best practices still apply. Separating confirmed facts from observed patterns keeps a Google AI Mode and SEO strategy grounded.</p>
<p><strong>Confirmed by Google</strong></p>
<ul><li><strong>Core systems do the work.</strong> Google's <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">guide to optimizing for generative AI features</a>, last updated 2 Dec 2026, says these features "are rooted in our core Search ranking and quality systems," and that optimizing for generative AI search "is optimizing for the search experience, and thus still SEO."</li><li><strong>Eligibility has three parts.</strong> A page must be indexed and snippet-eligible, and the site must be included in Search generative AI features in Search Console.</li><li><strong>Links come from grounding and corroboration.</strong> Google's <a href="https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality">attribution and factuality documentation</a>, last updated 10 Dec 2026, says the model "cites and links to the pages that support the information in the response." Links appear as inline link icons, grouped source cards and expandable link carousels.</li><li><strong>Key facts must be in text.</strong> The same page asks sites to "make sure important information is available in text" and to add trust signals such as author or About pages.</li><li><strong>No fake date bumps.</strong> It also says: "Avoid changing a page's date unless the content has substantially changed."</li><li><strong>Fan-out doorway pages are spam.</strong> Creating separate content for every fan-out query "primarily to manipulate rankings or generative AI responses" violates Google's scaled content abuse spam policy.</li><li><strong>Favorites.</strong> On 1 Dec 2026, Google said that within AI Mode and AI Overviews, a favorited site's content "is more likely to appear as a supporting link and be highlighted with a 'Favorite' badge."</li></ul>
<p><strong>What Google says does not help</strong></p>
<p>Google lists things to ignore for Google Search: llms.txt and other special markup, "chunking" content ("no ideal page length"), rewriting content just for AI, inauthentic mentions, and overfocusing on structured data. Structured data "isn't required for generative AI search, and there's no special schema.org markup you need to add."</p>
<p><strong>Observed citation patterns</strong></p>
<p>These are practitioner observations, not Google statements. In AI Mode answers we review for B2B buyers, pages that stay linked across follow-ups tend to open sections with a direct answer, name the product instead of "it," and attach a source or date to claims. Review sites, videos and forum threads also appear as supporting links.</p>
<div class="article-table"><table><thead><tr><th scope="col">Tactic</th><th scope="col">What Google officially confirms</th><th scope="col">What actually moves AI Mode citations (observed)</th></tr></thead><tbody>
<tr><td>Indexing and snippets</td><td>Page must be indexed and snippet-eligible; nosnippet, data-nosnippet and max-snippet limit what can appear</td><td>Fix blocked pages and restrictive snippet tags first</td></tr>
<tr><td>Search Console setting</td><td>Site must be included in Search generative AI features</td><td>Check once per property</td></tr>
<tr><td>llms.txt or special AI files</td><td>Google Search ignores them</td><td>Spend the time on passages and proof</td></tr>
<tr><td>Artificial chunking</td><td>No ideal page length</td><td>Use clear sections so each answer stands alone</td></tr>
<tr><td>Structured data</td><td>Not required; no special schema</td><td>Keep accurate schema for normal rich results only</td></tr>
<tr><td>Separate pages per fan-out query</td><td>Can violate the scaled content abuse policy</td><td>Answer follow-ups on the page or in genuinely distinct guides</td></tr>
<tr><td>Dates</td><td>Change a date only after substantial changes</td><td>Update facts when pricing, features or rules change</td></tr>
<tr><td>Images and video</td><td>May help with multimodal searches</td><td>Add original visuals, with key facts repeated in text</td></tr>
</tbody></table></div>
${h2("Why multi-turn follow-ups decide who stays cited in AI Mode")}
<p>A page can be linked for the first answer and disappear by the third, because each follow-up sends AI Mode looking for pages that answer the new, narrower question. Ranking well for the head term helps you enter the conversation; covering follow-ups helps you stay.</p>
<p>Here is a worked three-turn thread for a buyer of an expense management tool (Ledgerly) sold to finance teams in India and the US.</p>
<div class="article-table"><table><thead><tr><th scope="col">Turn</th><th scope="col">What the buyer asks in AI Mode</th><th scope="col">What the answer needs</th><th scope="col">Page section that can win the turn</th></tr></thead><tbody>
<tr><td>1: Head question</td><td>"What is the best expense management software for a 200-person company with teams in Bengaluru and Austin?"</td><td>A shortlist naming who each tool fits</td><td>Opening answer block and a comparison table with a "best for" column</td></tr>
<tr><td>2: Pricing, compliance and integration follow-up</td><td>"How much does it cost per user in India, does it support GST invoices, and does it integrate with Zoho Books and NetSuite?"</td><td>Pricing model, supported tax documents, named integrations, with a date</td><td>Pricing, compliance and integrations sections, each opening with a one-sentence answer</td></tr>
<tr><td>3: Alternatives and risk follow-up</td><td>"What are the alternatives if we need faster implementation, and how long does migration take?"</td><td>Named alternatives, migration steps, stated implementation time</td><td>Alternatives section and implementation FAQ</td></tr>
</tbody></table></div>
${diagram2}
<p>Follow-ups are where commercial decisions happen: price, compliance, integrations and risk. One strong page with question-shaped sections can serve all three turns and stays clear of the scaled content abuse warning. For Indian SaaS brands selling globally, turn 2 often splits by market: an India buyer may ask about GST invoices and INR pricing, a US buyer about sales tax and USD plans. Answer both in text, not inside an image.</p>
${h2("How to optimize websites for Google AI Mode (6 practical steps)")}
<p>Google AI Mode optimization is practical once you break it into steps. Here is how to optimize websites for Google AI Mode: confirm eligibility, map buyer follow-ups, write self-contained passages, add visual proof, build off-site corroboration, and keep facts current.</p>
${h3("Step 1: Run a technical and Search Console eligibility check")}
<p>Use URL Inspection to confirm the page is indexed and fetchable. Check robots.txt, CDN or firewall bot rules, and meta robots tags so Googlebot is not blocked. Googlebot (not Google-Extended) controls crawling for Search, AI Overviews and AI Mode. Look for nosnippet, data-nosnippet or max-snippet:0, which Google says limit what can appear in Search, including AI features. Then confirm the site is included in the Search generative AI setting in Search Console. If any check fails, content changes will not help.</p>
${h3("Step 2: Map the three-turn buyer conversation without creating doorway pages")}
<p>Write the two follow-ups a real buyer asks after your main question: one about price, fit, compliance or integrations, and one about alternatives, risk or implementation. Put closely related follow-ups as sections on the same page, and give a follow-up its own page only when it deserves a genuinely distinct guide.</p>
${h3("Step 3: Write self-contained, linkable passages")}
<p>Open with a one or two sentence answer, name the product, and put the fact, source and date in the same sentence where possible.</p>
<p><strong>Before:</strong></p>
<blockquote><p><strong>Pricing</strong></p><p>Our flexible plans are designed to grow with your team. We offer options for businesses of every size, with transparent pricing and powerful features included. Contact us to learn more.</p></blockquote>
<p><strong>After:</strong></p>
<blockquote><p><strong>How much does Ledgerly cost for a finance team in India?</strong></p><p>Ledgerly, an expense management platform, offers three plans: Starter (billed per active user per month with no seat minimum), Growth (adds GST invoice capture, Zoho Books and NetSuite integrations, and multi-entity approval workflows for teams in India and the US on annual billing), and Enterprise (custom per-company pricing), as listed on Ledgerly's pricing page (checked December 2026).</p></blockquote>
<p>The second version answers a real follow-up, names the product, lists verifiable details and dates the check.</p>
${h3("Step 4: Pair text with multimodal proof")}
<p>Because 1 in 5 AI Mode searches globally use voice, images or documents, pair key sections with original screenshots, workflow diagrams, comparison charts or short YouTube explainers. Repeat each visual's key facts in the surrounding text and add descriptive alt text. See our guide on <a href="https://www.nakama.in/journal/does-youtube-help-ai-visibility">whether YouTube helps AI visibility</a>.</p>
${h3("Step 5: Build off-site corroboration")}
<p>Google's 1 Dec 2026 post notes that discussions in forums, reviews and similar places can inform AI responses, and asks brands to participate "in an appropriate and authentic way." For B2B brands, that means useful answers and accurate profiles on Reddit, Quora, YouTube, review sites such as G2, and the niche communities AI engines cite. Our guide to the <a href="https://www.nakama.in/journal/review-sites-cited-by-chatgpt">review sites cited by ChatGPT, Perplexity and AI Mode</a> shows which review sites each engine leans on. Keep your name, product description and facts consistent across them.</p>
${h3("Step 6: Refresh facts on real changes, never fake date bumps")}
<p>Review pricing, features, integrations and compliance claims on a schedule and whenever something changes. Update the date only when the content has substantially changed.</p>
<p>For the broader playbook across ChatGPT, Perplexity and Google, see our <a href="https://www.nakama.in/journal/answer-engine-optimization">answer engine optimization playbook for SaaS</a>.</p>
${h2("How to track Google AI Mode traffic and visibility in Search Console (Dec 2026)")}
<p>Google AI Mode tracking in Search Console runs through the generative AI performance report and the Insights report, with repeated manual checks to confirm citations. Several ranking guides still call the generative AI report impressions only.</p>
<p><strong>Generative AI performance report.</strong> Google launched these reports for a subset of sites on <a href="https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports">3 Jun 2026</a> and rolled them out to all websites worldwide as of 31 Aug 2026. On <a href="https://developers.google.com/search/blog/2026/12/the-ai-search-conversation">1 Dec 2026</a>, Google added clicks and average CTR, "so that you can see exactly which pages are attracting visitors from conversations within AI Overviews and AI Mode." On <a href="https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms">9 Dec 2026</a>, the Search Analytics API gained a generativeAi scope returning clicks, impressions and CTR, with historical data going back to 18 May 2026, but no average position or query-level breakdowns.</p>
<p><strong>Insights query groups.</strong> The 1 Dec 2026 update also added generative AI impressions and impression share to Insights, with impression share shown as a five-segment range for query groups above 100 impressions. These are rolling out gradually, and individual queries are not shown.</p>
<p><strong>Google AI Mode traffic in GA4.</strong> GA4 groups Google visits under Organic Search, so AI Mode sessions are not split out by default. Our guide on <a href="https://www.nakama.in/journal/track-ai-referral-traffic-ga4">how to track AI referral traffic in GA4</a> covers where these clicks show up and how to connect them to pipeline.</p>
<p><strong>Multi-run manual sampling.</strong> Reports show impressions and clicks, not which answers named your brand. Run each buyer prompt and follow-up at least three times in logged-out India and US sessions. Record whether your brand is named, whether your page is linked, and which third-party pages appear.</p>
${h2("30-day Google AI Mode action plan for India and global B2B teams")}
<p>A 30-day Google AI Mode plan for India and global B2B teams runs in four weeks: check eligibility and set a baseline, fix buyer follow-ups and passages, add visual and off-site proof, then measure and re-sample in Search Console.</p>
<div class="article-table"><table><thead><tr><th scope="col">Week</th><th scope="col">Focus</th><th scope="col">Concrete actions</th><th scope="col">Output or metric</th></tr></thead><tbody>
<tr><td>Week 1</td><td>Eligibility and baseline</td><td>URL Inspection, robots.txt, CDN rules, snippet tags, Search generative AI setting; record generative AI impressions, clicks and CTR</td><td>Eligibility checklist, baseline, first manual sample in India and US views</td></tr>
<tr><td>Week 2</td><td>Conversation and passage fixes</td><td>Map three-turn follow-ups; rewrite sections as self-contained answers with names, facts and dates</td><td>Rewritten pages; follow-ups now answered in text</td></tr>
<tr><td>Week 3</td><td>Multimodal and off-site proof</td><td>Add screenshots, diagrams or a short video; update profiles and answer real questions on Reddit, Quora, review sites and YouTube</td><td>Visuals with matching text; consistent brand facts</td></tr>
<tr><td>Week 4</td><td>Measure and re-sample</td><td>Compare generative AI clicks and CTR with Week 1, review Insights query groups, repeat the sample</td><td>Change log; next month's priorities</td></tr>
</tbody></table></div>
<p>Nakama Growth's <a href="https://www.nakama.in/services/ai-visibility-audit#free-ai-visibility-check">AI visibility audit</a> shows which pages Google's AI features cite today and where follow-ups go to competitors. For ongoing work, our <a href="https://www.nakama.in/services/geo">GEO services</a> cover rewrites, off-site corroboration and tracking for B2B brands in India and worldwide.</p>
${h2("Frequently asked questions about ranking in Google AI Mode")}
${faqHtml(0)}
${faqHtml(1)}
${faqHtml(2)}
${faqHtml(3)}
${faqHtml(4)}
${faqHtml(5)}
${faqHtml(6)}
${h2("Next step")}
<p>Want to know how to rank in Google AI Mode for your own pages, starting with where you show up today? <a href="https://www.nakama.in/services/ai-visibility-audit#free-ai-visibility-check">Start with a free AI visibility check</a>, and we will show you which pages are cited and which follow-ups you miss.</p>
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

export const howToRankInGoogleAiModeArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: H1,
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
