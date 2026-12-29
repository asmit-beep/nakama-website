import type {Article} from './articles';
import {journalCta, QUOTE_URL, stripJournalCta} from './cta';

const PUBLISHED_AT = '2026-12-06T18:28:00+05:30';
/** Go-live modified time. PUBLISHED_AT stays 2026-12-06T18:28:00+05:30. */
const MODIFIED_AT = '2026-12-06T18:45:48+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const modifiedDate = shortDate(MODIFIED_AT);

const SLUG = 'review-sites-cited-by-chatgpt';
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const H1 = 'Top review sites cited by ChatGPT, Perplexity and AI Mode: what 5 studies show';
const META_TITLE = 'Top Review Sites Cited by ChatGPT: What 5 Studies Show';
const DESCRIPTION = 'Top review sites cited by ChatGPT, from 5 studies: how often G2, Capterra and Gartner Peer Insights appear, and how ChatGPT, Perplexity and AI Mode differ.';
/** Field-notes blurb for llms.txt. Applied only once PREVIEW is false and this note enters feedArticles. */
const LLMS_DESCRIPTION = "For software, the review sites ChatGPT cites most are G2, Gartner Peer Insights and Capterra, with Gartner Peer Insights ahead on Google AI Mode in Parse's data. Compares five published studies, two of them by G2, with each study's method and data window.";
const COVER_ALT = 'Top review sites cited by ChatGPT, what 5 studies show: G2, Gartner Peer Insights and Capterra.';
const OG_ALT = 'Top review sites cited by ChatGPT: what 5 studies show, from Nakama Growth, with G2, Gartner Peer Insights and Capterra.';
const ENGINE_ALT = 'Three cards comparing review sites by AI engine. ChatGPT Search: G2 leads with 23.6% of review site citations (Parse). Google AI Mode: Gartner Peer Insights leads with 23.9% (Parse). Perplexity: G2 in 4.90% of runs (AuthorityTech).';
const COVER_URL = `${CANONICAL}/${SLUG}-cover.png`;
const OG_URL = `${CANONICAL}/${SLUG}-og.png`;

const AUTHOR = {
 name: 'Asmit Choudhary',
 id: 'asmit-choudhary',
 jobTitle: 'AI & GEO Strategist',
 url: 'https://www.nakama.in/authors/asmit-choudhary',
 portrait: '/authors/asmit-choudhary-nakama-ai-geo.webp',
 portrait2x: '/authors/asmit-choudhary-nakama-ai-geo-800.webp',
 portraitAlt: 'Asmit Choudhary, AI & GEO Strategist at Nakama Growth',
 linkedin: 'https://www.linkedin.com/in/asmit-c/',
 bio: 'Asmit Choudhary is an AI and GEO Strategist at Nakama Growth, based in India. He owns brand strategy end to end, shaping how a brand looks and sounds from the core and making every piece across AEO, GEO, Reddit and SEO clear, consistent and ready for AI answers from tools like ChatGPT, Perplexity and Google AI Overviews.',
} as const;

const faqId = (q: string) => q.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const escAttr = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const visibleText = (html: string) => html
 .replace(/<[^>]+>/g, '')
 .replace(/&quot;/g, '"')
 .replace(/&#39;/g, "'")
 .replace(/&amp;/g, '&')
 .replace(/&lt;/g, '<')
 .replace(/&gt;/g, '>')
 .replace(/\s+/g, ' ')
 .trim();

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string}[] = [
 {
  q: 'What are the top review sites cited by ChatGPT?',
  a: 'Among software review sites, G2 comes first on ChatGPT Search, then Gartner Peer Insights and Capterra. Across all questions in its index, Parse counted 7,914 ChatGPT Search citations for G2, 3,487 for Gartner Peer Insights and 2,215 for Capterra (8 Jul to 5 Oct 2026). Its later window kept g2.com ahead of gartner.com and capterra.com (23 Aug to 20 Nov 2026), so for software, the top review sites cited by chat gpt are those three.',
 },
 {
  q: 'Can you connect G2 reviews to ChatGPT?',
  a: `Only inside ChatGPT sessions where a user adds the G2 ChatGPT plugin. The ${link('https://openai.com/business/plugins/g2/', 'G2 MCP plugin for ChatGPT')}, ${link('https://www.prnewswire.com/news-releases/g2-introduces-innovations-to-help-go-to-market-teams-activate-and-execute-on-trusted-buyer-signals-302803311.html', 'announced in June 2026')}, lets those users pull G2 product information and verified reviews into a conversation, and availability depends on their ChatGPT plan and workspace settings. Everyday ChatGPT answers cite public G2 pages found through web search, so an accurate public G2 page is what a vendor can control.`,
 },
 {
  q: 'Does ChatGPT use G2?',
  a: "Yes, as a cited source when it searches the web. G2 led ChatGPT Search's review-site citations in Parse's study (23.6%, 8 Jul to 5 Oct 2026). Review sites are still a small share of AI search citations: 1.2% of ChatGPT Search and Google AI Mode citations combined in Parse's study (8 Jul to 5 Oct 2026).",
 },
 {
  q: 'Which review site does Google AI Mode cite most?',
  a: "Gartner Peer Insights leads on Google AI Mode, with 23.9% of its review-site citations in Parse's study, ahead of G2 at 20.2% (8 Jul to 5 Oct 2026).",
 },
 {
  q: 'Is G2 or Capterra better for AI visibility?',
  a: 'G2 is cited far more often. Parse counted 4.6 G2 citations for every Capterra citation across ChatGPT Search and Google AI Mode (8 Jul to 5 Oct 2026). Capterra now belongs to G2, so keep both profiles consistent.',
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
   image: [OG_URL, COVER_URL],
   datePublished: PUBLISHED_AT,
   dateModified: MODIFIED_AT,
   inLanguage: 'en',
   articleSection: 'Guide',
   author: {'@id': `${AUTHOR.url}#person`},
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
   primaryImageOfPage: {'@id': `${CANONICAL}#primaryimage`},
   breadcrumb: {'@id': `${CANONICAL}#breadcrumb`},
   datePublished: PUBLISHED_AT,
   dateModified: MODIFIED_AT,
  },
  {
   '@type': 'ImageObject',
   '@id': `${CANONICAL}#primaryimage`,
   url: COVER_URL,
   contentUrl: COVER_URL,
   width: 1920,
   height: 1080,
   caption: COVER_ALT,
  },
  {
   '@type': 'ImageObject',
   '@id': `${CANONICAL}#ogimage`,
   url: OG_URL,
   contentUrl: OG_URL,
   width: 1200,
   height: 630,
   caption: OG_ALT,
  },
  {
   '@type': 'Person',
   '@id': `${AUTHOR.url}#person`,
   name: AUTHOR.name,
   jobTitle: AUTHOR.jobTitle,
   url: AUTHOR.url,
   image: {
    '@type': 'ImageObject',
    url: `https://www.nakama.in${AUTHOR.portrait2x}`,
    contentUrl: `https://www.nakama.in${AUTHOR.portrait2x}`,
    width: 800,
    height: 800,
    caption: AUTHOR.portraitAlt,
   },
   worksFor: {'@id': 'https://www.nakama.in/#organization'},
   sameAs: [AUTHOR.linkedin],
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
    acceptedAnswer: {'@type': 'Answer', text: visibleText(a)},
   })),
  },
 ],
};

const h2 = (text: string) => `<h2 id="${faqId(text)}">${text}</h2>`;
const ul = (items: string[]) => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
const table = (headers: string[], rows: string[][]) =>
 `<div class="article-table"><table><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const figure = (name: string, alt: string, width: number, height: number, eager = false) =>
 `<figure><picture><source srcset="/journal/${SLUG}/${name}.webp" type="image/webp"><img src="/journal/${SLUG}/${name}.png" alt="${escAttr(alt)}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async"></picture></figure>`;

/** TOC labels are the draft's short labels. hrefs are the H2 ids, so each one resolves. */
const TOC: {label: string; id: string}[] = [
 {label: 'Which review sites ChatGPT cites', id: 'what-are-the-top-review-sites-cited-by-chatgpt'},
 {label: 'What each study counted', id: 'what-did-each-study-count-and-what-did-it-find-for-g2'},
 {label: 'Do more reviews raise citations?', id: 'does-adding-g2-reviews-raise-ai-citations'},
 {label: 'Does G2 help AI visibility?', id: 'does-g2-help-ai-visibility'},
 {label: 'Where review sites rank', id: 'top-chatgpt-citation-domains-where-do-review-sites-rank'},
 {label: 'Which engine cites which site', id: 'g2-vs-capterra-vs-gartner-peer-insights-which-engine-cites-which'},
 {label: 'Why the studies disagree', id: 'why-do-the-review-site-studies-disagree'},
 {label: 'What to do with your review profiles', id: 'what-should-a-saas-team-do-with-its-review-profiles'},
 {label: 'FAQ', id: 'faq'},
];

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${item.id}">${item.label}</a></li>`).join('')}</ol></nav>`;

const cta1 = journalCta({
 variant: 'inline',
 id: `${SLUG}-1`,
 headline: 'Want to know which review sites AI engines cite for your category?',
 sub: 'Tell us your category and the questions your buyers ask. We confirm scope on a 15-minute pricing call, then send a written proposal.',
 buttonHref: QUOTE_URL,
});
const cta2 = journalCta({
 variant: 'inline',
 id: `${SLUG}-2`,
 headline: 'Not sure which review sites matter for your buyers?',
 sub: 'Share your category and a few buyer questions. On a 15-minute pricing call we confirm scope, then send a written proposal.',
 buttonHref: QUOTE_URL,
});
const ctaBand = journalCta({
 variant: 'band',
 id: `${SLUG}-3`,
 eyebrow: 'Next step',
 headline: 'Find out which review sites AI engines cite for your category',
 sub: "Tell us where you stand and we'll come back with a plan and a price.",
 buttonHref: QUOTE_URL,
 secondaryLabel: null,
}).replace(
 '</a></div></aside>',
 '</a><button type="button" class="nkf-btn" aria-haspopup="dialog">Book a call</button></div></aside>',
);

/** FAQ h3 ids are prefixed so the first question does not reuse the matching H2 id. */
const faqHtml = FAQS.map(({q, a}) => `<h3 id="faq-${faqId(q)}">${q}</h3><p>${a}</p>`).join('');

const authorBox = `<div class="author-box" id="${AUTHOR.id}"><img src="${AUTHOR.portrait}" srcset="${AUTHOR.portrait} 400w, ${AUTHOR.portrait2x} 800w" sizes="96px" alt="${escAttr(AUTHOR.portraitAlt)}" width="96" height="96" loading="lazy" decoding="async"><div class="author-box-text"><p><a href="${AUTHOR.url}" rel="author">${AUTHOR.name}</a>${AUTHOR.bio.slice(AUTHOR.name.length)}</p></div></div>`;

const studyTable = table(
 ['Study', 'Who published it (and their interest)', 'Engines', 'Data window', 'Prompt set', 'What is counted', 'G2 figure'],
 [
  [
   'G2\'s own study, "Insights from 30k citations" (23 Oct 2025)',
   'G2 with Kevin Indig. G2 sells review profiles.',
   'Not split by engine (Profound citation data)',
   'Citations from a 4-week window; reviews from the prior 12 months',
   '500 random G2 software categories',
   'Link between a category\'s review count and its AI citations',
   'G2 reports that 10% more reviews went with about 2% more citations; reviews explain under 2% of the variance',
  ],
  [
   'G2\'s own funnel study (13 Feb 2026)',
   'G2 with Kevin Indig. G2 sells review profiles.',
   'ChatGPT only, US only',
   'December 2025',
   'Software prompts tagged by buyer stage, about 35,000 citations',
   'Share of cited domains by site type and stage, each domain counted once per answer; share within review-platform citations',
   'Review platforms 8.6% of cited domains; G2 and its owned sites 84% of review-platform citations',
  ],
  [
   'Parse, "G2 vs Capterra: which does AI cite?" (6 Oct 2026, updated 12 Oct 2026)',
   'Parse. Sells an AI citation index and tools.',
   'ChatGPT Search, Google AI Mode',
   '8 Jul to 5 Oct 2026',
   '47,576 organic prompts in public markets, 7,013,388 citations',
   'Share of review-site citations',
   'G2 21.6% of review-site citations across both engines',
  ],
  [
   'AuthorityTech, Machine Relations Index (3 Nov 2026)',
   'Machine Relations Research, created by AuthorityTech\'s founder. AuthorityTech is an earned media agency.',
   'ChatGPT, Perplexity, Claude, Gemini, Google AI Mode, AI Overviews (API runs for the first four)',
   '10 May to 3 Nov 2026',
   'Monitored question libraries across all categories, 35,433 runs',
   'Share of runs that cite the domain at least once',
   'G2 in 2.20% of runs across six engines; 0.77% on ChatGPT',
  ],
  [
   'Overthink Group with Amadora (14 Jul 2026)',
   'Overthink Group, a B2B SEO agency, with Amadora, an AI visibility tracking tool',
   'ChatGPT, Gemini, Perplexity, Google AI Overviews',
   'One business week in June 2026',
   '1,263 solution-aware B2B SaaS prompts',
   'Share of all citations',
   'g2.com 5.8% of all citations; G2 network 8.0%',
  ],
 ],
);

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${H1}</li></ol></nav>
<h1 id="${faqId(H1)}" class="article-h1-wide">${H1}</h1>
<p>Updated ${modifiedDate}</p>
<p>By <a href="${AUTHOR.url}" rel="author">${AUTHOR.name}</a>, ${escAttr(AUTHOR.jobTitle)}, Nakama Growth</p>
${figure(`${SLUG}-cover`, COVER_ALT, 1920, 1080, true)}
<p>For software, the top review sites cited by ChatGPT are G2, Gartner Peer Insights and Capterra, with G2 ahead. In Parse's data, Google AI Mode leans on Gartner Peer Insights. Review sites are a small slice: 1.2% of ChatGPT Search and Google AI Mode citations (Parse, Jul to Oct 2026). G2's own study (Oct 2025) found reviews explain under 2% of citation variance.</p>
<p>This page compares five published studies on review sites in AI answers. Two of the five were published by G2 itself, which sells review profiles, so we say "G2's own study" each time we cite one. The other three come from Parse, AuthorityTech and Overthink Group, which sell AI measurement or agency work.</p>
<p>The studies count different things, so their numbers cannot be lined up against each other. The table below shows what each one counted before you compare anything.</p>
${cta1}
${toc}
<blockquote><p>Every figure here comes from outside published research: two studies by G2 with Kevin Indig, and one each from Parse, AuthorityTech's Machine Relations Index and Overthink Group, plus a Citlyze study and Parse's companion page, used for context. We opened each source page on 6 December 2026 and quote figures as published, with the data window next to each one. Every publisher of the five studies has a commercial interest in the topic, and we name it in the table.</p></blockquote>
${h2('What are the top review sites cited by ChatGPT?')}
<p>G2 is the review site ChatGPT cites most in Parse's data and among the ten review sites AuthorityTech looked up, and G2's own study puts G2 and its owned sites far ahead. For software, Gartner Peer Insights and Capterra follow. Across all ChatGPT Search questions Parse tracked, product-testing sites like RTINGS came next, because consumer products are included.</p>
<p>In ${link('https://parse.gl/research/g2-vs-capterra-ai-citations-by-market', "Parse's G2 vs Capterra study")}, G2 held 23.6% of ChatGPT Search's review-site citations (8 Jul to 5 Oct 2026). RTINGS had 17.3% and Consumer Reports 17.2% in the same window. Gartner Peer Insights had 10.4%.</p>
<p>G2's own funnel study looked at about 35,000 ChatGPT citations in the US (December 2025). It counted each cited domain once per answer and buyer stage, and review platforms made up 8.6% of those cited domains.</p>
<p>Within those review-platform citations, G2 and the sites it now owns (Capterra, Software Advice and GetApp) held 84%, Gartner 13%, TrustRadius 1% and Trustpilot about 0%, in the same December 2025 data. G2 ${link('https://company.g2.com/news/g2-acquires-capterra-software-advice-getapp', 'agreed to buy Capterra, Software Advice and GetApp from Gartner')} in January 2026.</p>
<p>AuthorityTech's index points the same way on ranking but shows how small the share is. ${link('https://authoritytech.io/blog/review-sites-chatgpt-cites-g2-trustpilot-machine-relations-index-2026', 'G2 appeared in 0.77% of ChatGPT runs')} (64 of 8,343, 10 May to 3 Nov 2026), the highest of the ten review sites it looked up. Trustpilot appeared in 8 of those runs (0.10%) in the same window.</p>
<p>So G2 leads on ChatGPT in every study here that ranks review sites for that engine, while the size of the share swings with the questions asked. For the wider picture of ${link('https://www.nakama.in/journal/how-to-rank-in-chatgpt', 'how to rank in ChatGPT')}, review sites are one input among many.</p>
${h2('What did each study count, and what did it find for G2?')}
<p>Each study divides by something different: all citations, cited domains counted once per answer, review-site citations only, or runs that cite a site at least once. They also count different sites as review sites: Parse tracks 33, including product testers like RTINGS; AuthorityTech looked up ten it chose, without Gartner; G2's funnel study counts Gartner as a review platform. That is why G2's figure swings so widely from one row to the next. Read every G2 figure against its own row in this table, never against another row.</p>
${studyTable}
<p>If you want this mapped for your own category, our ${link('https://www.nakama.in/services/ai-visibility-audit', 'AI visibility audit')} includes a citation source map that shows which review and list sites each engine cites for your buyer prompts.</p>
${h2('Does adding G2 reviews raise AI citations?')}
<p>More G2 reviews went with only slightly more AI citations in G2's own study (published Oct 2025), and the study does not show cause. G2's study reports that categories with 10% more reviews had about 2% more citations. Review volume explained under 2% of the variation in citations. G2 sells review profiles, so a small effect in its own data is hard to dismiss.</p>
<p>${link('https://learn.g2.com/do-more-g2-reviews-mean-more-ai-visibility', "G2's own study of 30,000 AI citations")} covered 500 G2 software categories, using Profound citation data from a 4-week window and G2 reviews from the prior 12 months (published 23 Oct 2025). The relationship it found was small but positive, with an R-squared of 0.009.</p>
<p>The study is plain about its limits. It measures categories, not individual products, and it cannot say whether reviews drive citations, citations drive reviews, or both follow brand strength. By its own account, the rest of the variation comes from factors such as brand authority, content quality, training data and organic search visibility.</p>
<p>For a SaaS team, G2's data means a G2 profile can help, but review count alone explains little of the difference in citations, even by G2's own measure.</p>
${h2('Does G2 help AI visibility?')}
<p>A G2 profile puts your brand on the review site that is cited most in these studies, but no study here shows that it causes more citations. G2 is the most-cited review site for software in the studies here that rank review sites, except on Google AI Mode, where Gartner Peer Insights leads in Parse's data. G2's own study found review volume explains under 2% of citation variance (published Oct 2025).</p>
<p>${link('https://learn.g2.com/do-software-review-platforms-show-up-more-in-the-bottom-of-the-funnel', "G2's own funnel study")} found review platforms made up 7.4% of cited domains at the discovery stage and 13.2% at the evaluation stage (ChatGPT, US, December 2025). That is about 1.8 times the discovery share, as the study itself notes. When the prompts added constraints such as segment or use case, the share fell back to 8.4%.</p>
<p>Parse found a pattern that fits, though it is a correlation. In Parse's study, a brand was named first more often when its own G2 page was cited: in 37.4% of 880 mentions (ChatGPT Search and Google AI Mode, 8 Jul to 5 Oct 2026). When the answer cited no review site, the same brands in the same markets were named first 20.3% of the time.</p>
<p>The 37.4% against 20.3% gap does not show that a G2 page caused the higher placement. Brands that buyers already favor may also have stronger G2 pages. Review sites also shape shortlists outside AI answers, as our ${link('https://www.nakama.in/journal/is-geo-worth-it#what-does-the-evidence-say-about-ai-search-and-saas-pipeline', "summary of G2's own 2026 buyer survey")} shows.</p>
${h2('Top ChatGPT citation domains: where do review sites rank?')}
<p>Review sites are a small share of ChatGPT's citations overall. In Parse's data, all 33 review sites together took 1.2% of ChatGPT Search and Google AI Mode citations (8 Jul to 5 Oct 2026). Reddit received 2.7 times as many across both engines, but 1.6 times as many on ChatGPT Search alone. In Parse's later window (23 Aug to 20 Nov 2026), g2.com, gartner.com and capterra.com each drew more ChatGPT Search citations than reddit.com, so treat the Reddit gap as a snapshot.</p>
<p>Parse counted 81,256 review-site citations out of 7,013,388 on ChatGPT Search and Google AI Mode in that window. At least one review-site page appeared in 7.0% of cited answers in the same window.</p>
<p>Review sites rarely top general lists of the most cited sources in ChatGPT. In AuthorityTech's index, ${link('https://authoritytech.io/blog/review-sites-chatgpt-cites-g2-trustpilot-machine-relations-index-2026', "G2 was tied for 25th on ChatGPT's source list")} (10 May to 3 Nov 2026).</p>
<p>Lists of the most cited domains by LLMs change once other engines are counted. Across all six engines in the same index, G2 ranked eighth of 35,666 observed domains (10 May to 3 Nov 2026).</p>
<p>Software-only prompt sets can show a larger review share. In ${link('https://overthinkgroup.com/b2b-ai-citation-stats-2026-q2/', "Overthink Group's study")} of 1,263 niche B2B SaaS prompts on four engines (one week in June 2026), review aggregators such as Gartner, G2, Capterra and TrustRadius together took 8.6% of all citations. In the same June 2026 test week, 70.8% of citations went to "best" or "top" style listicles. For the wider picture across engines and page types, see ${link('https://www.nakama.in/journal/which-pages-do-ai-engines-cite', 'which sites and pages AI engines cite')}.</p>
${h2('G2 vs Capterra vs Gartner Peer Insights: which engine cites which?')}
<p>In Parse's data, ChatGPT Search leans on G2 and Google AI Mode leans on Gartner Peer Insights. In AuthorityTech's index, G2 is the most-cited of its ten review sites on all six engines, and its rate is highest on Perplexity. Parse did not measure Perplexity and AuthorityTech did not look up Gartner, so the two cannot be merged into a single ranking of the review domain cited by AI platforms most often. Which review site matters depends on the engine, the study and where your buyers ask.</p>
<p>Review-site figures differ across studies because they measure different things. A share of all citations, a share of cited domains, a share of runs that cite G2, and a share of one engine's review-site citations are four separate measures, so read each number against its own study and window.</p>
${figure(`${SLUG}-engine-split`, ENGINE_ALT, 1200, 675)}
<p><strong>ChatGPT.</strong> ${link('https://parse.gl/research/g2-vs-capterra-ai-citations-by-market', 'Parse found G2 led ChatGPT Search')} with 23.6% of its review-site citations, against 10.4% for Gartner Peer Insights (8 Jul to 5 Oct 2026). On ChatGPT Search alone, G2 drew 3.6 times as many citations as Capterra in that window (7,914 vs 2,215).</p>
<p><strong>Google AI Mode.</strong> In the same Parse study, Gartner Peer Insights had 23.9% of AI Mode's review-site citations and G2 had 20.2% (8 Jul to 5 Oct 2026). Parse counts only Gartner's review pages here, not its research articles.</p>
<p><strong>Perplexity.</strong> In ${link('https://authoritytech.io/blog/review-sites-chatgpt-cites-g2-trustpilot-machine-relations-index-2026', "AuthorityTech's index")}, G2 appeared in 4.90% of Perplexity runs across all categories (10 May to 3 Nov 2026). On ChatGPT, the same index found G2 in 0.77% of runs, its weakest engine.</p>
<p>Overthink Group saw the same tilt by a different measure. ${link('https://overthinkgroup.com/b2b-ai-citation-stats-2026-q2/', "Perplexity produced more than 71% of G2's citations")} in its June 2026 test week.</p>
<p>For B2B software prompts only, a ${link('https://www.citlyze.com/blog/ai-citation-sources-study-q3-2026', 'Citlyze study')} found g2.com in 41.8% of Perplexity answers across 110 prompts, one API run each on 26 Sep 2026. Perplexity also cited more sources per answer across all 200 prompts in that run (a median of 10, up from 6 in August), so most domains' answer shares rose with it. That is a share of answers on a software-only prompt set, which is one reason it sits far above an all-category run rate. Our guide to ${link('https://www.nakama.in/journal/perplexity-seo#which-sites-does-perplexity-cite-most', 'which sites Perplexity cites for B2B software prompts')} covers it in context.</p>
${h2('Why do the review-site studies disagree?')}
<p>The review-site studies disagree because each one picks a different denominator, engine set, prompt set and window, and each publisher has a stake. G2 sells review profiles. Parse and Amadora sell measurement. AuthorityTech and Overthink Group sell agency work. Knowing who measured what helps you read each figure.</p>
<p>Prompt sets and engines both matter. Studies built on software prompts, like G2's own funnel study and Overthink Group's, find review sites at several percent of what they count. Parse's all-market index includes consumer questions, where product-testing sites take much of the review share, yet none of the software markets among its 40 largest passed 3% review-site share on ChatGPT Search and Google AI Mode. Overthink Group's test included Perplexity, which produced more than 71% of G2's citations there.</p>
<p>Collection methods matter too. AuthorityTech's ChatGPT, Claude, Gemini and Perplexity runs go through each engine's API with web search, not the signed-in apps, which can cite differently.</p>
<p>G2's share can move sharply between months. In AuthorityTech's index, G2's share of all monitored runs fell from 5.48% in June 2026 to 1.47% in July 2026, and the index does not say why.</p>
<p>${link('https://parse.gl/blog/which-review-site-does-chatgpt-trust-most', "Parse's companion page")} counts raw citations by root domain over a later, overlapping window (23 Aug to 20 Nov 2026), and G2 stays first: ChatGPT Search cited g2.com 5,995 times, gartner.com 4,408 times and capterra.com 2,274 times. Here gartner.com counts all Gartner pages, including research and glossary pages, not only Peer Insights.</p>
<p>On Google AI Mode in that same later window, Parse counted 6,617 citations for gartner.com, again across all Gartner pages, and 1,523 for g2.com. Treat every figure here as a dated snapshot, not a fixed ranking.</p>
<p>Review sites are also one of several off-site sources. Listicles, communities and trade publications compete for the same citations, which our playbook on ${link('https://www.nakama.in/journal/answer-engine-optimization#step-4-how-do-you-win-comparison-and-best-prompts-off-site', 'winning comparison prompts off-site')} covers.</p>
${cta2}
${h2('What should a SaaS team do with its review profiles?')}
<p>Keep your review profiles accurate and complete on the review sites your buyers' engines actually cite. The evidence supports profile hygiene on G2 and, for Google AI Mode, Gartner Peer Insights. It does not support chasing review volume as a citation strategy.</p>
${ul([
 'Find which review sites AI answers cite for your own buyer prompts, engine by engine, before you invest in any of them.',
 'Keep your category, pricing and product description the same on each profile as on your own site.',
 'Focus on the profiles that show up for "best" list prompts at the evaluation stage, where review sites took their largest share in G2\'s own funnel study.',
 'Treat reviews as one source among several, alongside listicles, communities and your own pages.',
])}
<p>Our GEO audit sets out how to ${link('https://www.nakama.in/journal/geo-audit#step-5-which-sources-do-ai-engines-cite-for-my-category', 'check which sources AI engines cite for your category')} in Step 5. To keep checking over time, see how to ${link('https://www.nakama.in/journal/track-brand-mentions-in-ai-search', 'track which sources cite your brand')}. If you want the work done for you, source strategy across review sites, communities and editorial is part of our ${link('https://www.nakama.in/services/geo', 'GEO services')}.</p>
${h2('FAQ')}
${faqHtml}
${ctaBand}
${h2('About the author')}
${authorBox}`;

for (const item of TOC) {
 if (!bodyHtml.includes(`id="${item.id}"`)) throw new Error(`review-sites TOC anchor missing: #${item.id}`);
}
if (bodyHtml.includes('Page meta') || bodyHtml.includes('Draft version') || bodyHtml.includes('\u2014') || bodyHtml.includes('\u2013')) {
 throw new Error('review-sites body includes stripped meta or a dash that should not be there');
}
if (!AUTHOR.bio.startsWith(AUTHOR.name)) throw new Error('author bio must start with the author name');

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
 const text = (s: string) => decode(s.replace(/<[^>]+>/g, ''));
 const heads = [...cleaned.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map(m => text(m[1]));
 const out: string[] = [];
 for (const m of cleaned.matchAll(/<(h1|h3|p|li|tr)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
  if (m[1] === 'tr') {
   const cells = [...m[2].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/g)].map(c => text(c[1]).replace(/\.$/, ''));
   if (cells.length) out.push(cells.map((c, i) => `${heads[i]}: ${c}`).join('; ') + '.');
   continue;
  }
  const t = text(m[2]);
  if (t) out.push(t);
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

export const reviewSitesCitedByChatgptArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: H1,
 description: DESCRIPTION,
 llmsDescription: LLMS_DESCRIPTION,
 readTime: '16 min read',
 motif: 'guide',
 metaTitle: META_TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: AUTHOR.name,
 /** PREVIEW false: index,follow, and this note is listed in the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 /** Keep reading stays on the AI visibility report template. A noindex preview can still show that one card. */
 nextSlug: 'ai-visibility-report-template',
 coverImage: {src: `/journal/${SLUG}/${SLUG}-cover.webp`, width: 1920, height: 1080, alt: COVER_ALT},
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
