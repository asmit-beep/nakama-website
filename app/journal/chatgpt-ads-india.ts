import type {Article} from './articles';
import {journalCta, QUOTE_URL, stripJournalCta} from './cta';

/**
 * Journal post: ChatGPT Ads in India. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible freshness line, JSON-LD and og/article times.
 * Publish dates are set to the real ship time in the final commit before merge.
 *
 * PREVIEW is true: noindex,follow, and this note stays out of the sitemap, llms.txt,
 * llms-full.txt, RSS, resources and the author index. Set PREVIEW to false only on a merge GO.
 */
const PUBLISHED_AT = '2026-12-19T05:09:08+05:30';
const MODIFIED_AT = '2026-12-19T05:09:08+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const SLUG = 'chatgpt-ads-india';
const TITLE = "ChatGPT Ads in India: Cost, Setup & Ads vs GEO (2026)";
const H1 = "ChatGPT Ads in India: What They Cost, How They Work, and Ads vs GEO";
const DESCRIPTION = "ChatGPT Ads in India start at ₹725/day on Free and Go plans. Compare pricing, Ads Manager setup, restricted categories, and paid ads vs organic GEO.";
const FRESHNESS = `Updated ${shortDate(MODIFIED_AT)}`;
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const HERO_ALT = "ChatGPT Ads in India: Cost, setup and Ads vs GEO from ₹725/day on Free and Go plans, showing an organic ChatGPT answer across all plans above a labeled Sponsored ad unit.";
const OG_ALT = HERO_ALT;
const HERO_PNG = `${CANONICAL}/${SLUG}-hero.png`;
const OG_URL = `${CANONICAL}/${SLUG}-og.png`;
const AUTHOR_URL = 'https://www.nakama.in/authors/yash-kumar';
const CRUMB = 'ChatGPT Ads in India';

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string}[] = [
 {
  q: "When did ChatGPT Ads launch in India?",
  a: "OpenAI launched ChatGPT Ads in India on August 27, 2026, for logged-in adults on Free and Go plans with 50+ launch brands and WPP and Omnicom as initial agency partners. Self-serve Ads Manager access rolled out in late August to early September 2026 (Indian press reported September 4; CNBC reported August 31).",
 },
 {
  q: "What is the minimum spend for ChatGPT Ads in India?",
  a: "The minimum daily budget in India is ₹725 per day per campaign ($25/day in the US). Daily spend can burst up to 2x (₹1,450) on busy days, capped at 7x (₹5,075) per Sunday-to-Saturday week, or roughly ₹21,750 over 30 days at the floor.",
 },
 {
  q: "Do ChatGPT Ads improve organic citations or rankings in ChatGPT?",
  a: "No. OpenAI’s official documentation confirms ads run on separate systems from the chat model and cannot influence, rank, or alter ChatGPT’s responses. Paid ads appear below the answer, while organic citations are earned solely through GEO and authoritative third-party mentions.",
 },
 {
  q: "Which ChatGPT plans show ads in India?",
  a: "Only logged-in adults (18+) on Free and Go plans see ads. Plus, Pro, Business, Enterprise, and Education plans are ad-free. OpenAI also suppresses ads for under-18 accounts, Temporary Chats, and personal health, mental health, or political conversations.",
 },
 {
  q: "Which industries cannot run ChatGPT Ads in India?",
  a: "Under OpenAI’s Ad Policies, legal services ads outside the US are prohibited, healthcare and medicine ads outside the US are generally prohibited, and financial services ads outside the US are prohibited unless approved by OpenAI. Non-product financial software, budgeting apps, and finance courses may still be permitted.",
 },
 {
  q: "Is ChatGPT Business Hub the same as ChatGPT Ads?",
  a: "No. ChatGPT Business Hub is reported free at launch for claiming your business profile and managing business agents in ChatGPT without an Ads account. ChatGPT Ads is a separate paid auction platform (ChatGPT Ads Manager) for buying sponsored placements below responses.",
 },
 {
  q: "How should SaaS, tech, and AI brands split budget between ChatGPT Ads and GEO?",
  a: "Most B2B SaaS, tech, and AI teams should fund GEO first because enterprise buyers on Plus, Business, and Enterprise plans never see ChatGPT Ads. Consumer, D2C, or freemium PLG brands can run a small capped Ads Manager test from ₹725/day while putting most budget into compounding GEO.",
 }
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
   "isPartOf": {"@id": "https://www.nakama.in/#website"},
   "about": [{"@type": "Thing", "name": "ChatGPT Ads"}]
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
 {label: "What ChatGPT Ads in India are, and launch dates", heading: "What are ChatGPT Ads in India, and when did they launch?"},
 {label: "Who sees ChatGPT Ads: the B2B reach gap", heading: "Who actually sees ChatGPT Ads (and the B2B reach gap)?"},
 {label: "ChatGPT Ads cost in India", heading: "How much do ChatGPT Ads cost in India?"},
 {label: "Industries that cannot run ChatGPT Ads", heading: "Which Indian industries cannot run ChatGPT Ads?"},
 {label: "How to run ads on ChatGPT Ads Manager", heading: "How to run ads on ChatGPT Ads Manager in India"},
 {label: "Early 2026 performance benchmarks", heading: "Early ChatGPT Ads conversion and performance benchmarks (2026)"},
 {label: "ChatGPT Ads vs GEO and AEO", heading: "ChatGPT Ads vs GEO and AEO in India"},
 {label: "ChatGPT Ads vs Google Search Ads", heading: "ChatGPT Ads vs Google Search Ads for Indian brands"},
 {label: "Run ChatGPT Ads, invest in GEO, or both", heading: "Should your brand run ChatGPT Ads, invest in GEO, or do both?"},
 {label: "FAQ", heading: "Frequently asked questions about ChatGPT Ads in India"},
];

const faqHtml = (i: number) => `<h3 id="${faqId(FAQS[i].q)}">${FAQS[i].q}</h3>\n<p>${FAQS[i].a}</p>`;

/** End band. Get a quote, the free AI visibility check, and Book a call. Book a call is a button.nkf-btn so the site-wide booking dialog opens. */
const ctaBand = journalCta({
 variant: 'band',
 id: 'chatgpt-ads-india-2',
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
<p><a href="${AUTHOR_URL}" rel="author">Yash Kumar</a> is Co-founder and CEO of Nakama Growth, an AEO and GEO agency in India that helps B2B and SaaS brands get named when buyers ask ChatGPT, Perplexity, Gemini and Google AI Overviews what to choose. He leads Nakama Growth’s work on earning mentions on the sources those tools read.</p>
</div>
</div>`;

/** Hero sits once, right after the byline. Eager, fetchpriority high. Nothing else gets fetchpriority high. */
const coverHtml = `<figure><picture><source srcset="/journal/${SLUG}/${SLUG}-hero.webp" type="image/webp"><img src="/journal/${SLUG}/${SLUG}-hero.png" alt="${HERO_ALT}" width="1600" height="900" loading="eager" fetchpriority="high" decoding="async"></picture></figure>`;

const figure = (name: string, alt: string, width: number, height: number) =>
 `<figure><picture><source srcset="/journal/${SLUG}/${name}.webp" type="image/webp"><img src="/journal/${SLUG}/${name}.png" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></picture></figure>`;

const timelineFig = figure(
 'chatgpt-ads-india-rollout-timeline',
 "2026 ChatGPT Ads rollout timeline: Feb 9 US test, May 5 self-serve beta, Aug 27 India launch with 50+ brands and WPP and Omnicom, late Aug to Sept 4 India self-serve from ₹725/day, and Oct 21 expansion to 89 countries and 100,000+ advertisers.",
 1600,
 820,
);
const reachFig = figure(
 'chatgpt-ads-india-b2b-reach-gap',
 "Diagram of who sees ChatGPT Ads showing the B2B reach gap: ads appear only to logged-in adults on Free and Go plans, while Plus, Pro, Business, Enterprise, and Education plans stay ad-free with organic citations only.",
 1600,
 900,
);
const budgetFig = figure(
 'chatgpt-ads-india-budget-pacing',
 "ChatGPT Ads India budget and pacing math showing the ₹725/day floor, ₹1,450 max 1-day burst (2x), ₹5,075 Sunday to Saturday weekly cap (7x), and ~₹21,750 30-day media floor with an illustrative 7-day pacing chart and US $25/day comparison.",
 1600,
 900,
);
const specsFig = figure(
 'chatgpt-ads-india-ad-specs',
 "ChatGPT Ads placement and creative specs diagram showing a labeled Sponsored unit below an organic ChatGPT response with headline (up to 50 chars), description (up to 100 chars), and 1:1 square, 16:9 hero landscape, and 4 to 6 image carousel formats.",
 1600,
 960,
);

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${faqId(item.heading)}">${item.label}</a></li>`).join('')}</ol></nav>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="${faqId(H1)}" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Yash Kumar</a>, Co-founder and CEO, Nakama Growth</p>
${coverHtml}
<p><strong>ChatGPT Ads in India</strong> launched August 27, 2026, starting at <strong>₹725/day</strong> ($25/day US) on Free and Go plans only, and never influence ChatGPT’s organic answers. Self-serve access through ChatGPT Ads Manager rolled out from late August to early September 2026 (Indian press reported September 4), and ads appear only to logged-in adults.</p>
<blockquote><p><strong>Key takeaways</strong></p><ul><li><strong>India minimum spend:</strong> ₹725/day per campaign (~₹21,750 per 30 days at the floor), or $25/day in the US, billed via postpay auction with no upfront contract.</li><li><strong>B2B reach gap:</strong> Only Free and Go users see ads. Plus, Pro, Business, Enterprise, and Education plans stay ad-free, so enterprise buyers on work plans only see organic citations.</li><li><strong>India category limits:</strong> OpenAI prohibits legal services, most healthcare and medicine, and unapproved financial services ads outside the US.</li><li><strong>Answer independence:</strong> Ads sit below responses as labeled sponsored units and cannot buy or alter ChatGPT’s recommendations.</li><li><strong>No official benchmarks yet:</strong> OpenAI states it has no platform-wide benchmarks; early third-party data varies widely, making organic GEO and AEO the stronger foundation for SaaS, tech, and AI companies.</li></ul></blockquote>
${toc}
<blockquote><p><strong>How we checked</strong></p><p>Nakama Growth verified all platform rules, minimum spends, creative specs, and category restrictions against OpenAI’s Ads Help Center documentation, OpenAI Ad Policies, and official rollout posts as of December 19, 2026. India rollout details and performance figures come from primary press reports and published 2026 agency and academic studies, each labeled by sample and method.</p></blockquote>
${h2("What are ChatGPT Ads in India, and when did they launch?")}
<p><strong>ChatGPT Ads</strong> are sponsored placements shown below ChatGPT responses to logged-in adults on Free and Go plans. OpenAI launched ads in India on August 27, 2026, with over 50 launch brands and agency partners WPP and Omnicom, before opening self-serve <strong>ChatGPT Ads Manager</strong> access in late August to early September 2026.</p>
<p>The ChatGPT Ads India rollout scaled quickly. <a href="https://www.indiatoday.in/technology/news/story/openai-brings-chatgpt-ads-to-india-daily-budgets-start-at-rs-725-2980894-2026-08-27" target="_blank" rel="noopener">India Today</a> and <a href="https://www.thehindubusinessline.com/info-tech/openai-launches-chatgpt-ads-in-india-for-free-and-go-users/article71395054.ece" target="_blank" rel="noopener">The Hindu BusinessLine</a> reported September 4, 2026, for India self-serve access at ₹725/day, while <a href="https://www.cnbc.com/2026/08/31/open-ai-chatgpt-ads-revenue.html" target="_blank" rel="noopener">CNBC reported on August 31</a> that self-serve was already rolling out across India and EMEA as the ads business hit a $1 billion annualized run rate. On October 21, 2026, <a href="https://openai.com/index/chatgpt-ads-expands-26-new-countries/" target="_blank" rel="noopener">OpenAI expanded to 26 new countries</a>, reaching 89 markets and 100,000+ advertisers.</p>
<div class="article-table"><table><thead><tr><th scope="col">Date (2026)</th><th scope="col">Milestone</th><th scope="col">Key Details</th></tr></thead><tbody>
<tr><td>Feb 9</td><td>Global ads test</td><td>OpenAI starts <a href="https://openai.com/index/testing-ads-in-chatgpt/" target="_blank" rel="noopener">testing ads in ChatGPT</a> in the US on Free and Go tiers.</td></tr>
<tr><td>Mar 26 &amp; Aug 11</td><td>Global expansion</td><td>Pilots planned for CA, AU, NZ; launched in UK, MX, BR, JP, and KR.</td></tr>
<tr><td>May 5</td><td>Self-serve beta</td><td><a href="https://openai.com/index/new-ways-to-buy-chatgpt-ads/" target="_blank" rel="noopener">Beta Ads Manager</a> adds CPC bidding alongside CPM, OpenAI Pixel, and Conversions API.</td></tr>
<tr><td>Aug 27</td><td>India launch</td><td><a href="https://techcrunch.com/2026/08/27/openai-to-start-showing-ads-on-chatgpts-free-and-go-tiers-in-india/" target="_blank" rel="noopener">India launch</a> on Free and Go with 50+ brands; WPP and Omnicom named first non-exclusive agency partners.</td></tr>
<tr><td>Late Aug to Sept 4</td><td>India self-serve</td><td>Self-serve Ads Manager rolls out in India (CNBC: Aug 31; Indian press: Sept 4) from ₹725/day.</td></tr>
<tr><td>Sept 16</td><td>Sponsored Agents</td><td>US test of <a href="https://openai.com/index/reimagining-advertising-with-ai/" target="_blank" rel="noopener">Sponsored Agents</a> with HubSpot and Shopify integrations.</td></tr>
<tr><td>Oct 21</td><td>89-country scale</td><td><a href="https://openai.com/index/chatgpt-ads-expands-26-new-countries/" target="_blank" rel="noopener">26-country expansion</a> brings total reach to 89 countries and 100,000+ advertisers.</td></tr>
</tbody></table></div>
${timelineFig}
<p>Do not confuse <strong>OpenAI ChatGPT Ads</strong> with <strong>ChatGPT Business Hub</strong>. Claiming a company profile or publishing a business agent in <a href="https://www.nakama.in/journal/chatgpt-business-hub">ChatGPT Business Hub</a> is reported free at launch and requires no Ads account; ChatGPT Ads is a separate paid auction for buying sponsored units below answers.</p>
${h2("Who actually sees ChatGPT Ads (and the B2B reach gap)?")}
<p><strong>Ads in ChatGPT</strong> appear only to logged-in adults (18+) on <strong>Free</strong> and <strong>Go</strong> plans. ChatGPT Plus, Pro, Business, Enterprise, and Education tiers remain completely ad-free, and OpenAI also excludes under-18 accounts, Temporary Chats, and conversations about personal health, mental health, or politics.</p>
<p>Per <a href="https://help.openai.com/en/articles/20001047" target="_blank" rel="noopener">OpenAI’s ads help documentation</a>, one clearly labeled ad unit appears below a response at a time (a multi-image visual ad during image generation is also in testing). Free users can switch to an Ads-Free mode with lower usage limits.</p>
<p>For Indian D2C brands and consumer apps, the Free and Go base is huge. For <strong>SaaS, tech, and AI companies</strong>, however, this creates a sharp <strong>B2B reach gap</strong>: founders, engineers, and enterprise buyers researching tools at work typically use Plus, Pro, Business, or Enterprise seats. They see zero paid ads in ChatGPT, meaning organic citations inside the answer are the only way to reach them.</p>
${reachFig}
${h3("Do ChatGPT Ads influence what ChatGPT recommends?")}
<p>No. OpenAI states unequivocally in its <a href="https://help.openai.com/en/articles/20001047" target="_blank" rel="noopener">Ads in ChatGPT documentation</a>:</p>
<blockquote><p>"No. Ads do not influence ChatGPT’s answers. Ads run on separate systems from our chat model, and advertisers have no ability to shape, rank, or alter ChatGPT’s responses. Ads are paid placements, and seeing an ad doesn’t mean OpenAI endorses or recommends the advertiser."</p></blockquote>
<p>To earn recommendations inside the response across every plan tier, follow our playbook on <a href="https://www.nakama.in/journal/how-to-rank-in-chatgpt">how to rank in ChatGPT and get cited</a>.</p>
${h2("How much do ChatGPT Ads cost in India?")}
<p><strong>ChatGPT Ads pricing</strong> uses a postpay auction with no fixed rate card or contract. The <strong>ChatGPT Ads minimum spend</strong> in India is <strong>₹725 per day per campaign</strong> ($25/day in the US), equal to roughly ₹21,750 over a 30-day month at the media floor.</p>
<p>Per OpenAI’s <a href="https://help.openai.com/en/articles/20001210-create-campaigns-for-chatgpt-ads" target="_blank" rel="noopener">campaign setup guide</a>, <a href="https://help.openai.com/en/articles/20001207-chatgpt-ads-overview-for-advertisers" target="_blank" rel="noopener">advertiser overview</a>, and <a href="https://help.openai.com/en/articles/20001216-billing-payment" target="_blank" rel="noopener">billing documentation</a>, campaigns use card-billed postpay across three objectives:</p>
<div class="article-table"><table><thead><tr><th scope="col">Objective</th><th scope="col">Billing Basis</th><th scope="col">How You Pay</th></tr></thead><tbody>
<tr><td><strong>Views</strong></td><td>CPM</td><td>Per 1,000 impressions.</td></tr>
<tr><td><strong>Clicks</strong></td><td>CPC</td><td>Per valid click.</td></tr>
<tr><td><strong>Conversions</strong></td><td>oCPC or oCPM</td><td>Per valid click or per 1,000 impressions ("You do not pay per conversion").</td></tr>
</tbody></table></div>
<p>OpenAI supports intelligent bidding, Target CPC/CPA for eligible accounts, and manual max bids where available, recommending a starter manual max bid of <strong>$3-$5 USD per click</strong> (actual India auction clearing prices vary by vertical, and OpenAI publishes no national average). Under <a href="https://help.openai.com/en/articles/20001413-daily-budgets" target="_blank" rel="noopener">OpenAI’s daily budget rules</a>, single-day spend can burst up to <strong>2x</strong> your daily budget while staying capped at <strong>7x</strong> across any Sunday-to-Saturday week.</p>
<div class="article-table"><table><thead><tr><th scope="col">Market / Currency</th><th scope="col">Minimum Daily Budget</th><th scope="col">Max 1-Day Burst (2x)</th><th scope="col">Weekly Cap (7x, Sun-Sat)</th><th scope="col">30-Day Media Floor</th></tr></thead><tbody>
<tr><td><strong>India (INR)</strong></td><td><strong>₹725/day</strong></td><td>₹1,450/day</td><td>₹5,075/week</td><td>~₹21,750/month</td></tr>
<tr><td><strong>United States (USD)</strong></td><td><strong>$25/day</strong></td><td>$50/day</td><td>$175/week</td><td>~$750/month</td></tr>
<tr><td><strong>Eurozone (EUR)</strong></td><td><strong>€15/day</strong></td><td>€30/day</td><td>€105/week</td><td>~€450/month</td></tr>
<tr><td><strong>UK (GBP)</strong></td><td><strong>£15/day</strong></td><td>£30/day</td><td>£105/week</td><td>~£450/month</td></tr>
<tr><td><strong>Singapore (SGD)</strong></td><td><strong>SGD 25/day</strong></td><td>SGD 50/day</td><td>SGD 175/week</td><td>~SGD 750/month</td></tr>
<tr><td><strong>UAE (AED)</strong></td><td><strong>AED 65/day</strong></td><td>AED 130/day</td><td>AED 455/week</td><td>~AED 1,950/month</td></tr>
</tbody></table></div>
${budgetFig}
<p><em>At launch, TechCrunch noted ₹725 converted to roughly $7.60 USD, less than one-third of the US entry floor.</em></p>
${h3("Do ChatGPT Ads still require a $200,000 minimum or $60 CPM?")}
<p>No. Those figures came from the early invite-only US managed pilot, when <a href="https://www.adweek.com/media/exclusive-openai-confirms-200000-minimum-commitment-for-chatgpt-ads/" target="_blank" rel="noopener">Adweek reported on January 31, 2026</a> that launch partners were asked for a $200,000 minimum commitment alongside early managed-buy CPM estimates around $60. Self-serve Ads Manager replaced those terms with open auctions starting at ₹725/day in India and $25/day in the US.</p>
${h2("Which Indian industries cannot run ChatGPT Ads?")}
<p>Under <a href="https://openai.com/policies/ad-policies/" target="_blank" rel="noopener">OpenAI’s Ad Policies</a>, <strong>financial services</strong> (unless approved), <strong>legal services</strong>, and most <strong>healthcare and medicine</strong> ads are prohibited outside the United States. In India, this locks large parts of FinTech, HealthTech, and LegalTech out of paid ChatGPT Ads, making organic GEO their primary AI search channel.</p>
<ul>
<li><strong>Financial services:</strong> Prohibited outside the US unless explicitly approved by OpenAI. Non-product financial tools (budgeting apps, financial software, finance courses) may be permitted, but lending, banking, wealth, and insurance products face restrictions.</li>
<li><strong>Legal services:</strong> Prohibited outside the US.</li>
<li><strong>Healthcare and medicine:</strong> Generally prohibited outside the US, and OpenAI suppresses ads near personal health and mental health chats altogether.</li>
</ul>
<p>Regulated Indian startups cannot rely on Ads Manager for ChatGPT acquisition. Instead, earning authoritative organic citations is the compliant path (see our <a href="https://www.nakama.in/industries/fintech">GEO for fintech</a> approach for regulated categories).</p>
${h2("How to run ads on ChatGPT Ads Manager in India")}
<p>To <strong>run ads on ChatGPT</strong> in India or <strong>advertise on ChatGPT in India</strong> through self-serve Ads Manager, your billed legal entity must be based in a country listed as "Available" on <a href="https://help.openai.com/en/articles/20001245-ads-manager-availability" target="_blank" rel="noopener">OpenAI’s Ads Manager availability list</a> (India is Available). Campaigns launch in five steps using conversational context hints instead of exact-match keywords.</p>
${h3("Step-by-step setup")}
<ol>
<li><strong>Register your account:</strong> Verify your India-based (or supported country) legal entity and add a postpay card. Some new self-serve accounts can initially advertise only in their home country.</li>
<li><strong>Set objective and budget:</strong> Choose Views, Clicks, or Conversions, set at least ₹725/day (or a stricter campaign-total budget), and select intelligent or manual bidding.</li>
<li><strong>Configure targeting and context hints:</strong> Choose country and platform (Android app/web, Desktop web, iOS app/web). Add ad-group <strong>context hints</strong>, which OpenAI notes are "not exact-match keywords and do not guarantee delivery." Ranking blends conversation intent, landing page, ad copy, context hints, targeting, user personalization (if enabled), and bids. Custom audience inclusion requires <strong>25,000+ matched users</strong>.</li>
<li><strong>Upload creative to spec:</strong> Include advertiser name, favicon, landing URL, <strong>headline up to 50 characters</strong> (recommended 16-24), <strong>description up to 100 characters</strong> (recommended 32-48), and either a <strong>1:1 square image (1200x1200 px)</strong>, a <strong>16:9 hero landscape image (1200x675 px, rolling out)</strong>, or a <strong>4-6 square image carousel</strong>. Product-feed ads are supported separately.</li>
<li><strong>Install conversion tracking:</strong> Set up the <strong>OpenAI Pixel</strong> and/or <strong>Conversions API</strong> per <a href="https://help.openai.com/en/articles/20001409-measuring-conversions-for-chatgpt-ads" target="_blank" rel="noopener">OpenAI’s conversion guide</a>. Standard UTMs persist on clicks, and OpenAI appends an <code>oppref</code> click reference parameter.</li>
</ol>
${specsFig}
${h3("Measurement and privacy")}
<p>Ads Manager Beta reports impressions, clicks, spend, CTR, average CPC, average CPM, and conversions. Impressions, clicks, and CTR refresh roughly every 15 minutes, while spend can lag 7 to 8 hours; ad-review crawler (<code>OAI-AdsBot</code>) visits are non-billable. Attribution and incrementality partners include AppsFlyer, Triple Whale, Northbeam, Haus, Measured, and WorkMagic (<a href="https://openai.com/ads/blog/more-ways-to-measure/" target="_blank" rel="noopener">OpenAI, October 5, 2026</a>).</p>
<p>On privacy, <a href="https://help.openai.com/en/articles/20001047" target="_blank" rel="noopener">OpenAI confirms</a> advertisers never see user chats, history, memories, names, emails, precise location, or IP addresses, receiving only aggregated reporting. To separate paid clicks from organic AI visits, pair your UTMs with our guide to <a href="https://www.nakama.in/journal/track-ai-referral-traffic-ga4">track AI referral traffic in GA4</a>.</p>
${h2("Early ChatGPT Ads conversion and performance benchmarks (2026)")}
<p>OpenAI states in its ads FAQ (quoted by <a href="https://www.searchenginejournal.com/google-search-chatgpt-ad-revenue-per-visit/595596/" target="_blank" rel="noopener">Search Engine Journal, November 2, 2026</a>) that ChatGPT Ads <strong>"does not yet have performance benchmarks across advertisers, industries, or campaign types."</strong> Every figure published in 2026 should be read alongside its exact sample and method:</p>
<div class="article-table"><table><thead><tr><th scope="col">Source &amp; Date</th><th scope="col">Data Label</th><th scope="col">Reported Metrics</th><th scope="col">Caveats</th></tr></thead><tbody>
<tr><td><strong>OpenAI Ads FAQ</strong> (Nov 2, 2026)</td><td>Official platform statement</td><td>No platform-wide benchmarks exist yet.</td><td>Auction costs vary sharply by market and vertical.</td></tr>
<tr><td><strong><a href="https://firstpagesage.com/seo-blog/chatgpt-ads-conversion-rate/" target="_blank" rel="noopener">First Page Sage</a></strong> (Dec 4, 2026)</td><td>Agency projections (not measured platform data)</td><td>B2B SaaS projected CVR: <strong>1.8%</strong> ChatGPT Ads vs <strong>3.3%</strong> organic ChatGPT vs <strong>2.3%</strong> SEO vs <strong>1.1%</strong> Google Ads. 17-industry medians: 1.8% Ads, 3.3% organic ChatGPT, 1.2% Google Ads (0.3% finance to 6.0% higher ed).</td><td>Modeled US-centric projections combining client data and prior reports.</td></tr>
<tr><td><strong><a href="https://www.searchenginejournal.com/google-search-chatgpt-ad-revenue-per-visit/595596/" target="_blank" rel="noopener">Kaiser &amp; Schulze</a></strong> (via SEJ, Nov 2, 2026)</td><td>Early US working-paper data</td><td><strong>0.37%</strong> CVR vs <strong>1.17%</strong> paid Google search; <strong>$0.89</strong> vs <strong>$2.45</strong> revenue per visit; parity CPC ~$0.26.</td><td>87 US advertisers buying both (73 had zero ChatGPT ad sales); mostly retail/ecommerce.</td></tr>
<tr><td><strong><a href="https://www.adthena.com/resources/blog/chatgpt-ads-vs-google-search/" target="_blank" rel="noopener">Adthena</a></strong> (Nov 11, 2026)</td><td>Enterprise survey of 30 brands</td><td><strong>52%</strong> said spend outran return; <strong>22%</strong> cheap reach, weak conversion; <strong>26%</strong> matched or beat Google.</td><td>Small 30-brand sample (Jul-Sep 2026); UK check showed ~90% of ads on or near topic.</td></tr>
<tr><td><strong><a href="https://openai.com/ads/blog/more-ways-to-measure/" target="_blank" rel="noopener">OpenAI</a></strong> (Oct 5, 2026)</td><td>OpenAI-selected partner case results</td><td>WeightWatchers CPA <strong>15.3% below</strong> blended paid search; Dose <strong>67%</strong> incremental orders from new buyers; Portland Leather Goods <strong>93%</strong> new visitors; <strong>83%</strong> higher revenue per 1K impressions vs paid social average.</td><td>Platform-selected US consumer brands.</td></tr>
<tr><td><strong><a href="https://upgrowth.in/chatgpt-ads-guide-india/" target="_blank" rel="noopener">upGrowth</a></strong> (since Sep 2, 2026)</td><td>Single India campaign (not an industry benchmark)</td><td>CPM <strong>₹581.22</strong>, CPC <strong>₹13.67</strong>, CTR <strong>4.25%</strong>.</td><td>One Clicks campaign in Indian metros over single-digit days; upGrowth notes it is not a benchmark.</td></tr>
</tbody></table></div>
${h2("ChatGPT Ads vs GEO and AEO in India")}
<p>Weighing <strong>ChatGPT Ads vs GEO</strong> and AEO comes down to renting bottom-of-answer space on Free and Go tiers versus earning citations inside the answer across all plans and AI engines. For SaaS, tech, and AI companies, paid ads cannot replace organic visibility.</p>
<div class="article-table"><table><thead><tr><th scope="col">Dimension</th><th scope="col">ChatGPT Ads (Paid)</th><th scope="col">Organic GEO &amp; AEO (Earned)</th></tr></thead><tbody>
<tr><td><strong>Monthly cost in India</strong></td><td>From <strong>₹725/day</strong> (~₹21,750/30d) <strong>media spend only</strong> (excludes agency/creative fees); $25/day US.</td><td><strong>₹18,000 to ₹2,75,000/month</strong> Indian GEO/AEO agency retainers (see <a href="https://www.nakama.in/journal/geo-aeo-pricing">what GEO costs in 2026</a>).</td></tr>
<tr><td><strong>Who sees you</strong></td><td>Logged-in adults (18+) on <strong>Free and Go</strong> plans only.</td><td><strong>All plans</strong>, including Plus, Pro, Business, Enterprise, and Edu.</td></tr>
<tr><td><strong>Placement</strong></td><td>Below the answer, labeled Sponsored. Cannot alter the answer.</td><td><strong>Inside the answer itself</strong> as a cited or recommended brand.</td></tr>
<tr><td><strong>Category restrictions</strong></td><td>FinTech (unapproved), HealthTech, and LegalTech <strong>restricted in India</strong>.</td><td>Open to <strong>all compliant brands</strong>.</td></tr>
<tr><td><strong>When spend stops</strong></td><td>Visibility drops to <strong>zero immediately</strong>.</td><td>Citations and authority <strong>compound over time</strong>.</td></tr>
<tr><td><strong>Engines covered</strong></td><td>ChatGPT only.</td><td><strong>ChatGPT, Perplexity, Google AI Overviews/AI Mode, Gemini, and Claude.</strong></td></tr>
</tbody></table></div>
<p>Comparing <strong>ChatGPT Ads vs SEO</strong> and GEO shows why <a href="https://www.nakama.in/services/geo">generative engine optimization services</a> remain the core B2B growth lever, and why Nakama Growth builds GEO programs for SaaS, tech, and AI companies around earned citations rather than paid placements. For break-even pipeline math before committing budget, read <a href="https://www.nakama.in/journal/is-geo-worth-it">whether GEO is worth it for a B2B SaaS company</a>.</p>
${h2("ChatGPT Ads vs Google Search Ads for Indian brands")}
<p>In a <strong>ChatGPT Ads vs Google Ads</strong> comparison, Google Search Ads reach all searchers through keyword targeting at the top of results, while ChatGPT Ads reach only logged-in adults on Free and Go plans through conversational context hints below the answer. Google therefore covers paid-plan B2B buyers that ChatGPT Ads cannot reach.</p>
<div class="article-table"><table><thead><tr><th scope="col">Factor</th><th scope="col">ChatGPT Ads</th><th scope="col">Google Search Ads</th></tr></thead><tbody>
<tr><td><strong>Targeting</strong></td><td>Context hints and conversation intent (no exact-match keywords).</td><td>Exact, phrase, and broad-match keywords plus negative keywords.</td></tr>
<tr><td><strong>Placement</strong></td><td>Single sponsored unit <strong>below</strong> the AI response.</td><td><strong>Top of SERP</strong> above organic results.</td></tr>
<tr><td><strong>Audience reach</strong></td><td><strong>Free and Go</strong> logged-in adults only.</td><td><strong>All Google Search users</strong> (consumer and B2B).</td></tr>
<tr><td><strong>Measurement</strong></td><td>Early beta (7-8 hr spend lag, no official benchmarks).</td><td>Mature conversion tracking and decades of benchmarks.</td></tr>
<tr><td><strong>Category rules in India</strong></td><td>FinTech (unapproved), HealthTech, and LegalTech prohibited outside the US.</td><td>Permitted in India with standard verification/certification.</td></tr>
</tbody></table></div>
${h2("Should your brand run ChatGPT Ads, invest in GEO, or do both?")}
<p>Most Indian B2B SaaS, tech, and AI companies should invest in organic GEO first, because enterprise buyers on paid plans never see ChatGPT Ads. Consumer, D2C, and freemium PLG brands in permitted categories can test ChatGPT Ads from ₹725/day, and hybrid motions can do both with most budget on GEO.</p>
<ul>
<li><strong>Test ChatGPT Ads at ₹725/day ($25/day US) if:</strong> You sell a consumer app, D2C brand, edtech product, or freemium PLG tool whose users are on Free or Go tiers, your category is allowed outside the US, and you want fast discovery traffic. Cap your first test at 14 days using a <strong>₹10,150 campaign-total budget</strong> (at the ₹725/day floor) with Pixel and UTMs active.</li>
<li><strong>Prioritize GEO and AEO first if:</strong> You are a SaaS, tech, or AI company selling to teams on Plus, Business, or Enterprise plans; you operate in Indian FinTech, HealthTech, or LegalTech; or you need multi-engine coverage across ChatGPT, Perplexity, Google AI Overviews, Gemini, and Claude.</li>
<li><strong>Do both (a suggested starting split of about 70/30 or 80/20 toward GEO) if:</strong> You run a hybrid self-serve and enterprise motion and want Free/Go ad traffic alongside compounding organic citations.</li>
</ul>
${h3("Run a 2-minute check before spending ₹1 on ads")}
<p>Open a <strong>logged-out or Temporary Chat</strong> in ChatGPT and run five buyer prompts two or three times for your category (for example, <em>"best [category] software in India"</em> or <em>"[competitor] alternatives"</em>). Check whether ChatGPT cites your brand inside the answer. Paying for a sponsored card underneath a competitor’s organic recommendation rarely fixes a visibility gap.</p>
<p>To benchmark where your brand stands across ChatGPT, Perplexity, Google AI Overviews, and Gemini before setting your budget, book a <a href="https://www.nakama.in/services/ai-visibility-audit">Nakama Growth AI visibility audit</a> or request a custom GEO plan on our <a href="https://www.nakama.in/pricing#quote">pricing and quote page</a>.</p>
${h2("Frequently asked questions about ChatGPT Ads in India")}
${faqHtml(0)}
${faqHtml(1)}
${faqHtml(2)}
${faqHtml(3)}
${faqHtml(4)}
${faqHtml(5)}
${faqHtml(6)}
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

export const chatgptAdsIndiaArticle: Article = {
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
 /** PREVIEW true sets noindex,follow and keeps this note out of the sitemap, llms.txt, llms-full.txt, RSS, resources and the author index. */
 noindex: PREVIEW,
 nofollow: PREVIEW,
 nextSlug: 'chatgpt-business-hub',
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
