import type {Article} from './articles';
import {journalCta, QUOTE_URL, stripJournalCta} from './cta';

/**
 * Journal post: Does YouTube help AI visibility. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible freshness line, JSON-LD,
 * og/article times and, because PREVIEW is false, the sitemap lastmod via `date`.
 * PREVIEW is false on this branch, so the page is indexable and is included in
 * the sitemap, llms files, RSS, resources and the author index.
 * Publish dates are set to the real ship time in the final commit before merge.
 */
const PUBLISHED_AT = '2026-12-14T23:28:00+05:30';
const MODIFIED_AT = '2026-12-14T23:28:00+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const SLUG = 'does-youtube-help-ai-visibility';
const TITLE = 'Does YouTube Help AI Visibility? What the 2026 Data Shows';
const H1 = 'Does YouTube Help AI Visibility? Which AI Engines Cite Video, and When';
const DESCRIPTION = 'YouTube helps AI visibility mostly in Google AI Overviews and AI Mode, barely in ChatGPT. See which questions get videos cited and what a SaaS video needs.';
const FRESHNESS = `Updated ${shortDate(MODIFIED_AT)}`;
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const HERO_ALT = 'Nakama Growth journal cover: Does YouTube help AI visibility? A YouTube video card feeds into a Google AI answer card, while a ChatGPT answer card beside it stays empty.';
const OG_ALT = HERO_ALT;
const HERO_PNG = `${CANONICAL}/${SLUG}-hero.png`;
const OG_URL = `${CANONICAL}/${SLUG}-og.png`;
const AUTHOR_URL = 'https://www.nakama.in/authors/yash-kumar';
const CRUMB = 'Does YouTube help AI visibility?';

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string}[] = [
 {
  q: 'Do ChatGPT and Google AI Overviews cite YouTube videos?',
  a: "Google AI Overviews often do, and ChatGPT rarely does. In AskWatch's December 2026 study, AI Overviews cited a YouTube video in 25.9% of answers and ChatGPT in 0.1%. In BrightEdge's August 2026 analysis, timestamped links were 50% of AI Overviews' YouTube citations and 0.6% of ChatGPT's, so Google points to a moment while ChatGPT cites the whole video.",
 },
 {
  q: 'How do I get my YouTube videos cited in AI answers?',
  a: "Make the text around the video match the question: a title in the buyer's words, the answer spoken in the first minute, chapters named after questions, checked captions and a clear description. Then embed the video on an indexable page and earn coverage in other people's videos. Studies show what cited videos have in common, not what guarantees a citation.",
 },
 {
  q: 'Should a B2B SaaS brand make YouTube videos for AI search?',
  a: "Yes, if your buyers use Google's AI features, which cite YouTube far more than ChatGPT in every study we checked that measured both. Plan it alongside pages, reviews and third-party coverage, and skip it if you cannot publish steadily or would judge it by views. Start with comparison and how-to questions your buyers already ask.",
 },
 {
  q: 'How often do Google AI Overviews cite YouTube?',
  a: 'It depends on the questions. AskWatch found a YouTube video in 25.9% of AI Overviews answers to tracked brand prompts. Foundation\'s analysis of AirOps data found 55.3% of B2B answers. GeoGen found 71.0% of answers for 400 non-branded, high-intent queries. All three are shares of answers, but each study used a different prompt set, so do not average them.',
 },
 {
  q: 'Is YouTube SEO different for AI search?',
  a: 'Mostly no. The basics of YouTube SEO for AI still apply: clear titles, accurate captions, descriptions and chapters. In the studies we checked, most cited videos were small, and cited moments often sat early in the video or at a chapter start. So put the answer early, name chapters after questions and match the title to the question.',
 },
 {
  q: 'Do YouTube Shorts get cited in AI answers?',
  a: "Sometimes, and mostly by Google. In AskWatch's December 2026 study, Shorts took 7.9% of YouTube citations across the engines it tracked. BrightEdge, measuring separately from May to August 2026, found Shorts were 17.5% of AI Overviews' YouTube citations and 1.1% of ChatGPT's. Neither study shows that video length causes a citation.",
 },
 {
  q: 'Is video structured data required for AI answers?',
  a: 'No. Google says structured data is not required for its generative AI features, and there is no special markup to add. Structured data still helps your web pages qualify for video rich results in regular search. Focus on the title, captions, description and chapters instead.',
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
   "image": [OG_URL, HERO_PNG],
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

const TOC = [
 'Does YouTube help AI visibility?',
 'Which AI engines cite YouTube videos?',
 'Does YouTube show up in Google AI Overviews?',
 'Which questions get a YouTube video cited?',
 'Do you need a big YouTube channel to get cited?',
 'What does a SaaS video need to get cited?',
 'When is YouTube not worth it for AI visibility?',
 'How can you tell if YouTube is earning AI citations?',
 'What does YouTube for AI visibility look like in practice?',
 'FAQ',
];

const faqHtml = FAQS.map(({q, a}) => {
 const html = q.startsWith('Do ChatGPT')
  ? a.replace("BrightEdge's August 2026 analysis", '<a href="https://www.brightedge.com/resources/weekly-ai-search-insights/google-ai-overviews-chatgpt-youtube-citations">BrightEdge\'s August 2026 analysis</a>')
  : a;
 return `<h3 id="${faqId(q)}">${q}</h3>\n<p>${html}</p>`;
}).join('\n');

/** End band. Same component as the query fan-out note: Get a quote, the free AI visibility check, and Book a call. */
const ctaBand = journalCta({
 variant: 'band',
 id: 'does-youtube-help-ai-visibility-1',
 eyebrow: 'Next step',
 headline: "Find out where AI answers cite video in your category, and where you're missing",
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

const chartFig = figure(
 'youtube-ai-citations-by-engine-chart',
 'Chart: share of AI answers citing at least one YouTube video. AskWatch, tracked brand prompts, 7 Oct to 2 Dec 2026: AI Overviews 25.9%, AI Mode 6.9%, ChatGPT 0.1%. Foundation with AirOps data, B2B answers, 31 Oct to 9 Nov 2026: AI Overviews 55.3%, AI Mode 33.2%, ChatGPT under 0.5%. Separate prompt sets, not comparable across panels.',
 1600,
 900,
 "Share of AI answers citing at least one YouTube video, by engine, in AskWatch's study (7 Oct to 2 Dec 2026) and Foundation's analysis of AirOps B2B data (31 Oct to 9 Nov 2026). Two prompt sets: compare engines within a panel, not across panels.",
);
const checklistFig = figure(
 'citable-youtube-video-checklist',
 "Checklist of what cited SaaS videos tend to have: a title in the buyer's words, the answer in the first minute, chapters named after questions, a clear description with checked captions, and segments that stand alone.",
 1600,
 900,
 'Five things cited SaaS videos tend to have: a question-matching title, the answer in the first minute, question-named chapters, a clear description with checked captions, and segments that stand alone. Patterns from observational studies, not a guarantee.',
);
const shot1 = figure(
 'inventive-ai-youtube-ai-overview-rfp',
 "Google search for 'Best AI rfp software' with the AI Overview open. The answer lists AutoRFP.ai, Inventive AI, AutogenAI, Loopio and Responsive, and the Inventive AI entry is outlined in red. In the source panel on the right, a YouTube video from the Inventive AI channel, 'What Is AI RFP Software? How It Works and How to Choose', dated 5 Oct 2026, is outlined in red.",
 1600,
 895,
 "Google AI Overview for 'Best AI rfp software', captured December 2026: the answer names Inventive AI, and the source panel includes 'What Is AI RFP Software? How It Works and How to Choose' (5 Oct 2026), a video Nakama Growth produced for the Inventive AI channel.",
);
const shot2 = figure(
 'youtube-ai-overview-partoo-alternatives',
 "Google search for 'Partoo Alternatives' with the AI Overview open. The answer lists Uberall, Birdeye, Synup, Yext and Reviewflowz, and the Synup entry is outlined in red. In the source panel on the right, a YouTube video titled 'Partoo Alternatives (2026): Synup, Yext, Uberall &amp; More', dated December 9, 2026, is outlined in red.",
 1600,
 995,
 "Google AI Overview for 'Partoo Alternatives', captured December 2026: the source panel includes a YouTube video titled 'Partoo Alternatives (2026): Synup, Yext, Uberall &amp; More' (9 Dec 2026), and the answer names Synup.",
);

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>${TOC.length} sections</span></p><ol>${TOC.map(heading => `<li><a href="#${faqId(heading)}">${heading}</a></li>`).join('')}</ol></nav>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="${faqId(H1)}" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Yash Kumar</a>, Co-founder and CEO, Nakama Growth</p>
${coverHtml}
<p><strong>Does YouTube help AI visibility?</strong> Yes. YouTube videos can help a brand get cited in AI answers, mostly in Google's AI Overviews and AI Mode. In AskWatch's December 2026 study of 144,473 AI answers, Google AI Overviews cited a YouTube video in 25.9% of answers and Google AI Mode in 6.9%. ChatGPT did so in 0.1%.</p>
<p>For <a href="https://www.nakama.in/journal/ai-search-optimization">GEO and AEO work</a>, we treat YouTube as a Google-first channel, not a shortcut into every AI answer. If your buyers ask Google about your category, a focused video on one buyer question can earn a citation even from a small channel. If your buyers live in ChatGPT, put the effort into pages and <a href="https://www.nakama.in/journal/does-digital-pr-help-ai-visibility">third-party coverage</a> first. LinkedIn is the other third-party platform buyers check, and our guide answers <a href="https://www.nakama.in/journal/does-linkedin-help-ai-visibility">Does LinkedIn help AI visibility?</a></p>
<blockquote><p><strong>Key takeaways</strong></p><ul><li><strong>Where it works:</strong> Google AI Overviews and AI Mode. Standalone assistants list YouTube as a source far less often in most datasets.</li><li><strong>What gets cited:</strong> ranking, how-to and comparison videos that answer one question early and clearly.</li><li><strong>Who gets cited:</strong> mostly small videos. In AskWatch's data, the median cited video had 702 views and came from a channel with 7,780 subscribers.</li></ul></blockquote>
${toc}
<blockquote><p><strong>How we checked</strong></p><p>Outside research first: AskWatch's December 2026 study of 144,473 AI answers, Foundation's analysis of AirOps data on 20.1 million B2B AI answers, GeoGen's 400-query Google study, Google's own Search Central documentation, and the guides ranking for this question. AskWatch and GeoGen sell AI visibility tools. Foundation is a B2B content agency working with AirOps data. Each study used its own prompt set, so we report each one separately and never combine their numbers. Nakama Growth client work appears only as a labeled example.</p><p>Every figure was checked on 11 Dec 2026 and is linked where it was published.</p></blockquote>
${h2('Does YouTube help AI visibility?')}
<p>Yes. YouTube videos can help a brand get cited in AI answers, mostly in Google's AI Overviews and AI Mode. In AskWatch's study of <a href="https://askwatch.ai/research/studies/youtube-in-ai-search-2026-12">YouTube in AI search answers</a>, Google AI Overviews cited a YouTube video in 25.9% of answers and ChatGPT in 0.1%. Other datasets count differently, so confirm it for the engine your buyers actually use.</p>
<p>The effect is stronger for software. In the same study, which covered 160 tracked brands between 7 October and 2 December 2026, 37.5% of AI Overviews answers about B2B SaaS brands cited YouTube, against 0.3% for local businesses.</p>
<p>Google's guide to <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">optimizing for generative AI features</a> says a page must be indexed and eligible to show with a snippet to appear in those features, and that no special schema.org markup is needed. It does not describe a separate video route, so the evidence on what gets a video cited comes from the third-party studies below.</p>
${h2('Which AI engines cite YouTube videos?')}
<p>In AskWatch's December 2026 study, Google's two AI surfaces cited YouTube far more than any assistant: 25.9% of AI Overviews answers and 6.9% of AI Mode answers cited a YouTube video, against 1.1% for Gemini, 0.6% for Copilot, 0.3% for Perplexity and 0.1% for ChatGPT. The table shows the full split.</p>
<div class="article-table"><table><thead><tr><th scope="col">Engine</th><th scope="col">Answers citing at least one YouTube video (AskWatch, 7 Oct to 2 Dec 2026)</th></tr></thead><tbody>
<tr><td>Google AI Overviews</td><td>25.9%</td></tr>
<tr><td>Google AI Mode</td><td>6.9%</td></tr>
<tr><td>Gemini</td><td>1.1%</td></tr>
<tr><td>Microsoft Copilot</td><td>0.6%</td></tr>
<tr><td>Perplexity</td><td>0.3% (AskWatch notes it may be undercounted, because Perplexity can show videos in a separate block)</td></tr>
<tr><td>ChatGPT</td><td>0.1%</td></tr>
</tbody></table></div>
<p>A B2B-only dataset points the same way at a higher level. Foundation's analysis of <a href="https://foundationinc.co/lab/youtube-ai-search/">20.1 million B2B AI answers</a> tracked by AirOps between 31 October and 9 November 2026 found YouTube in 55.3% of B2B answers in AI Overviews and 33.2% in AI Mode (share of answers citing at least one YouTube video). Measured as share of all citations instead, videos were 15.6% of B2B citations in AI Overviews and 13.3% in AI Mode. Gemini, Perplexity, Copilot, ChatGPT and Claude were all under 0.5%. For B2B software and SaaS brands, the AI Overviews share of answers was 57.5%.</p>
${chartFig}
<p>A third study, GeoGen's <a href="https://geogen.io/reports/how-ai-answers-are-built-2026">400-query Google study</a> run on 7 December 2026, found at least one YouTube video in 71.0% of AI Overviews and 18.0% of AI Mode answers. It covered Google only, on non-branded, high-intent questions.</p>
<p>The data outside Google is less settled. <a href="https://enterprise.semrush.com/resources/article/linkedin-youtube-ai-search/">Semrush's enterprise research</a> says its AI Visibility Index places YouTube among the top five sources across ChatGPT, Gemini, AI Overviews and AI Mode. Foundation's earlier study of 5,000 bottom-of-funnel software prompts found ChatGPT citing YouTube in 2.1% of answers. The studies count different things: share of answers, share of citations or rank among sources. So test the engines your buyers use.</p>
${h2('Does YouTube show up in Google AI Overviews?')}
<p>Yes, often. YouTube was the most cited site in AI Overviews in AskWatch's data, with 10,082 citations against 5,162 for Reddit. For the engine-by-engine picture, see our guide on <a href="https://www.nakama.in/journal/does-reddit-help-ai-visibility">whether Reddit helps AI visibility</a>. YouTube in AI Overviews also tends to point at a specific moment: Foundation found a timestamp on 53.6% of B2B YouTube citations there, so the link drops the buyer at a specific second.</p>
<p>These rates move. In the same AirOps data, the share of B2B AI Overviews answers citing YouTube rose from 37.3% in mid-September to 56.7% on 29 October 2026, while AI Mode fell from 40.6% over 1 to 28 October to 33.2% in the study window. Treat any single number as a snapshot. For how Google picks sources more broadly, read <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews">how to rank in Google AI Overviews</a>.</p>
${h2('Which questions get a YouTube video cited?')}
<p>Videos titled as rankings, how-tos and comparisons take the largest share of citations. AskWatch sorted cited videos by the format their title signals: listicle titles took 27.8% of YouTube citations, how-to videos 20.5% and comparisons 14.2%. Commercial prompts also cited YouTube more often than informational ones, 19.2% of answers against 12.1%.</p>
<div class="article-table"><table><thead><tr><th scope="col">Video format (read from the title, AskWatch)</th><th scope="col">Share of YouTube citations</th></tr></thead><tbody>
<tr><td>Listicles ("best X", top N)</td><td>27.8%</td></tr>
<tr><td>How-to and tutorials</td><td>20.5%</td></tr>
<tr><td>Comparisons</td><td>14.2%</td></tr>
<tr><td>Reviews</td><td>4.5%</td></tr>
<tr><td>Buying advice and pricing</td><td>2.8%</td></tr>
<tr><td>Explainers ("what is")</td><td>1.9%</td></tr>
<tr><td>Product demos</td><td>1.5%</td></tr>
<tr><td>Webinars, podcasts, interviews</td><td>1.4%</td></tr>
<tr><td>Case studies</td><td>0.4%</td></tr>
</tbody></table></div>
<p>About a quarter of citations (25.1%) went to titles that matched no format. The commercial versus informational split above is for AI Overviews and AI Mode together.</p>
<p>In Foundation's dataset, review and best-of videos were 7.5% of cited B2B videos but earned 24.3% of citations.</p>
<p>Video also stayed cited deep into the buying journey. In Foundation's B2B data, 63.8% of AI Overviews answers at the awareness stage cited YouTube, and 46.5% at the purchase stage.</p>
<p>The two studies disagree on explainers. AskWatch counted 1.9% of citations for "what is" titles. Foundation, which classified B2B videos differently, counted 22.5%. A definition works well as a labeled chapter inside a longer video, and is a weaker reason to make a video of its own.</p>
<p>For a SaaS, tech or AI company, that maps to a short list of question types worth filming:</p>
<ul>
<li><strong>"Best [category] tool for [use case]"</strong> questions, where your product appears in an honest comparison.</li>
<li><strong>"[Tool A] vs [Tool B]"</strong> questions your sales team hears every week.</li>
<li><strong>"How do I [job] in [your product or category]"</strong> walkthroughs that show the steps.</li>
<li><strong>Evaluation questions</strong> such as pricing, setup time or integrations, answered on screen.</li>
</ul>
<p>Google's AI features can also run several related searches behind one question, a process Google calls <a href="https://www.nakama.in/journal/query-fan-out">query fan-out</a>. Covering the likely follow-up questions as chapters gives one video more ways to match.</p>
${h2('Do you need a big YouTube channel to get cited?')}
<p>No. In AskWatch's data, the median cited video had 702 views, and 44.8% of YouTube citations went to videos under 500 views. Foundation's B2B data points the same way: 50.5% of B2B YouTube citations went to videos under 1,000 views. A focused video on one buyer question can earn a citation from a small channel.</p>
<p>Small videos also hold their place. AskWatch found cited videos under 500 views earned 2.74 citations each, against 2.55 for videos with 10,000 views or more, and they were much newer: a median of 118 days old against 470.</p>
<p>Your own channel is only part of it. In Foundation's B2B data, brand-owned channels earned 37.7% of YouTube citations, so most citations went to videos from other people, such as reviewers, creators and educators. You control what your own channel says. You do not control what a reviewer says about you, and engines cite both. So a YouTube plan for AI visibility has two parts: videos on your own channel, and accurate, honest coverage in other people's videos. That second part is the same off-site citation work our <a href="https://www.nakama.in/services/geo">GEO services</a> cover for pages, reviews and communities.</p>
${h2('What does a SaaS video need to get cited?')}
<p>A citable video states the answer out loud, early, in the buyer's words. Foundation found half of the timestamped AI Overviews citations landed in the first 10% of the video, at a median of 60 seconds. So match the title to the question, name chapters after questions, and check captions so product names are spelled right.</p>
<p>Google says its generative AI features "can bring in relevant images and video," and its guide to <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">optimizing for generative AI features</a> says that following its video SEO documentation already optimizes for them. On the transcript, the evidence is mixed: <a href="https://www.superlines.io/articles/does-youtube-help-ai-search-visibility">Superlines reports</a> that the transcript was not present in the ChatGPT retrieval data it analyzed, while the description, timecodes and channel details were. The patterns below come from observational studies. They show what cited videos have in common, not what guarantees a citation:</p>
<ol>
<li><strong>A title that matches the question.</strong> Ranking, how-to and comparison titles lead AskWatch's format table. Use the buyer's words, such as "Best expense tool for a 50-person startup", not a campaign slogan.</li>
<li><strong>The answer in the first minute.</strong> Intro chapters were cited at 2.3 times their share of all chapters in Foundation's data, definitions at 1.6 times and summaries at 0.3 times.</li>
<li><strong>Chapters named after questions.</strong> Chaptered videos were 26% of the cited videos Foundation matched, but took 39% of citations. In AI Mode, the cited moment landed within 5 seconds of a chapter start 48.8% of the time, against 15.4% for a random moment in the same videos.</li>
<li><strong>A clean description and captions.</strong> Write a description that explains the video and lists the chapters, and check captions by hand so product names, numbers and terms are spelled right. If the captions get your product name wrong, the engine has a wrong version to quote.</li>
<li><strong>Segments that stand alone.</strong> Foundation found 67.4% of cited moments made sense without the rest of the video. Write each chapter so it answers its own question.</li>
</ol>
${checklistFig}
<p>Length matters less than focus. Foundation found videos of 5 to 15 minutes took 47.5% of B2B citations, and AskWatch's typical cited video ran about 8 minutes.</p>
${h2('When is YouTube not worth it for AI visibility?')}
<p>YouTube is not worth it as an AI visibility play when your buyers do not ask Google's AI. Skip it, or deprioritize it, if your buyers live in ChatGPT, if their questions are local, if you cannot publish steadily, or if your team will judge the work by views alone. Each case is below.</p>
<ul>
<li><strong>Your buyers ask ChatGPT, not Google.</strong> ChatGPT cited YouTube in about 0.1% of answers in AskWatch's study. Pages, reviews and third-party coverage matter more there. Read <a href="https://www.nakama.in/journal/how-to-rank-in-chatgpt">how to rank in ChatGPT</a> for that side.</li>
<li><strong>Your questions are local.</strong> In AskWatch's niche split, 0.3% of AI Overviews answers about local businesses cited YouTube.</li>
<li><strong>You can't publish regularly.</strong> In AskWatch's data, 61.1% of citations went to videos less than a year old. Foundation's B2B data is more forgiving: its median cited video was 333 days old and 17.8% of citations went to videos over two years old. Older videos can still be cited, but a steady cadence keeps your coverage broad.</li>
<li><strong>You would judge it by views.</strong> Most cited videos are small. If your team measures video only by views or by ChatGPT mentions, it will look like failure even when Google is citing it.</li>
</ul>
${h2('How can you tell if YouTube is earning AI citations?')}
<p>Measure YouTube per engine, on a fixed set of buyer questions, and use Google's own reports for the Google side. Search Console can track a YouTube channel as a property, and a weekly prompt run shows which videos each engine cites. Report each engine separately instead of one blended AI number.</p>
<ul>
<li><strong>Search Console for your channel.</strong> Google added <a href="https://developers.google.com/search/blog/2026/12/search-generative-ai-insights">generative AI reporting for platform properties</a>, YouTube included, on 1 December 2026, so you can see how your channel's content performs in generative AI features on Search and Discover. The query groups card is rolling out gradually, so availability can vary by property.</li>
<li><strong>A fixed prompt set, run weekly.</strong> Ask the same buyer questions in AI Overviews, AI Mode and ChatGPT each week. Run each question more than once per engine, because one run is a snapshot. Log which videos are cited and who owns them, the same way you would <a href="https://www.nakama.in/journal/track-brand-mentions-in-ai-search">track brand mentions in AI search</a>.</li>
<li><strong>Your website analytics.</strong> Clicks from a cited video land on YouTube first, so pair channel data with referral and assisted conversion data.</li>
</ul>
${h2('What does YouTube for AI visibility look like in practice?')}
<p>In practice, a YouTube program for AI visibility means filming the questions buyers ask, publishing each as a chaptered video, and checking which videos Google's AI cites. The examples below are shown as illustrations, not as a benchmark, with the engine, question and capture month in each caption.</p>
<blockquote><p><strong>Nakama Growth one-day observation.</strong> We asked eight AI search questions, four of them about YouTube and four about query fan-out, once each in Google AI Overviews, Google AI Mode and ChatGPT. youtube.com was cited in AI Overviews for 8 of 8 questions, in AI Mode for 7 of 8 and in ChatGPT for 0 of 8. On the four YouTube questions, the cited videos came from creators and agencies, and no software vendor's own channel appeared. This is one run per question on each engine, a snapshot and not a trend.</p></blockquote>
<blockquote><p>"For YouTube, the AI channel is Google. A video will not get you into ChatGPT's answer, but in AI Overviews it may be the fastest way in." Jamie D. Bartelt, GTM Engineer at <a href="https://askwatch.ai/research/studies/youtube-in-ai-search-2026-12">AskWatch.ai</a></p></blockquote>
<blockquote><p><strong>Brand videos in Google AI Overview source panels, December 2026.</strong></p><p><strong>Nakama Growth example (SaaS, tech and AI channels).</strong> Nakama Growth scripts, shoots, edits and publishes YouTube videos for channels such as Inventive AI. In the first screenshot, Google's AI Overview for "Best AI rfp software" names Inventive AI in its list of AI RFP platforms, and its source panel includes the Inventive AI channel's video "What Is AI RFP Software? How It Works and How to Choose". The second screenshot shows the same pattern on a comparison search: the AI Overview for "Partoo Alternatives" names Synup, and its source panel includes a YouTube video on the same comparison. In both, the video is one source among several, so we track the video in the source panel and the brand named in the answer as separate results.</p>
${shot1}
${shot2}
</blockquote>
<p>If you want this run end to end, see how we handle <a href="https://www.nakama.in/services/youtube">YouTube for SaaS, tech and AI companies</a>.</p>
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

export const doesYoutubeHelpAiVisibilityArticle: Article = {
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
 nextSlug: 'answer-engine-optimization',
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
