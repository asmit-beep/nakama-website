import type {Article} from './articles';
import {stripJournalCta} from './cta';

/**
 * Journal post: White-Label GEO Partner Guide. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible freshness line, JSON-LD,
 * og/article times and the sitemap lastmod via date.
 * Publish dates are set to the real ship time in the final commit before merge.
 * PREVIEW false (as on the Reddit post): indexable once merged, and listed in the sitemap, llms files, RSS, resources and the author index.
 * Hero/OG and the 2 inline diagrams are wired in.
 */
const HERO_ALT = "Nakama Growth Journal cover for the 2026 agency guide White-Label GEO Partner Guide: How agencies vet, price, and deliver GEO under their brand, beside a panel titled The Agency Boundary listing 01 Agency owns: client relationship, pricing, and brand; 02 Partner delivers: audits, answer-first pages, off-site mentions; 03 Unbranded report: per-engine mentions, citations, and answer logs; 04 Vetting bar: 10-point partner scorecard before signing.";
const OG_ALT = HERO_ALT;
const SEO_VS_GEO_ALT = "Comparison table from Nakama Growth titled White-Label SEO vs White-Label GEO across seven dimensions. Goal: rank pages in organic search results versus get the brand named and pages cited in AI answers. Research unit: keywords and search volume versus buyer prompts and engine follow-up queries. Surfaces tracked: Google and Bing results pages versus ChatGPT, Perplexity, Gemini, AI Overviews, AI Mode, Claude, Copilot. On-page and technical: titles, links, indexing, speed, schema versus the same foundation, plus answer-first passages, initial HTML, AI crawlers. Off-page work: link building and citations versus earned mentions on YouTube, Reddit, communities, reviews, press. Main metrics: rankings, organic clicks, backlinks versus per-engine mention and citation rate, cited domains, AI referrals. Common weak version: link volume with no relevance versus keyword rankings relabeled as AI visibility. Footer note: shared foundation, crawlability, indexing, and page quality still apply to both.";
const WORKFLOW_ALT = "Six-stage workflow diagram from Nakama Growth titled How White-Label GEO Works: 6-Stage Delivery Workflow. 01 Agreement and NDA (Agency + Partner): confidentiality, non-solicitation, and IP ownership signed before client details are shared. 02 Discovery (Agency hands off): market, competitors, target queries, existing SEO, and topic limits shared with partner. 03 Baseline and Prompt Set (Partner runs, Agency approves): dated multi-engine baseline saved, fixed buyer prompt set approved in writing. 04 Execution (Partner delivers): technical and crawler checks, answer-first pages, and logged off-site mentions. 05 Agency Review (Agency owns): fact and voice check, revisions, then delivered to the client under the agency's brand. 06 Monthly Report (Unbranded handoff): fixed prompts rerun, per-engine mentions and citations compared to baseline, next priorities set. Client boundary: the partner never contacts the client directly unless the agency asks, and all files, dashboards, and metadata stay unbranded.";
const PUBLISHED_AT = '2026-12-28T02:47:57+05:30';
const MODIFIED_AT = '2026-12-28T02:47:57+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;

const SLUG = 'white-label-geo-partner-guide';
const TITLE = "White-Label GEO Partner Guide for Marketing Agencies (2026)";
const H1 = "White-Label GEO Partner Guide: How Agencies Vet, Price, and Deliver GEO Under Their Brand";
const DESCRIPTION = "How marketing agencies add GEO and AEO with a white-label GEO partner: deliverables, models, pricing and margins, reporting checks, and a vetting scorecard.";
const FRESHNESS = `Updated ${shortDate(MODIFIED_AT)}`;
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const AUTHOR_URL = 'https://www.nakama.in/authors/snehil-srivastava';
const HERO_PNG = `${CANONICAL}/hero.png`;
const OG_URL = `${CANONICAL}/og.png`;
const CRUMB = "White-Label GEO Partner Guide";

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string; aHtml?: string}[] = [
 {
  q: "What is a white-label GEO partner?",
  a: "A white-label GEO partner is a specialist that delivers generative engine optimization and answer engine optimization for a marketing agency's clients under the agency's brand. The partner handles audits, prompt research, page improvements, off-site mentions, and reporting, while the agency keeps the client, sets the price, and presents results as its own work.",
 },
 {
  q: "How is white-label GEO different from white-label SEO?",
  a: "White-label SEO aims to rank client pages in search results and reports rankings, clicks, and links. White-label GEO aims to get the client's brand named and pages cited in AI answers from ChatGPT, Perplexity, Gemini, Google AI Overviews, and Google AI Mode, using buyer prompts instead of keywords and reporting mentions and citations per engine.",
 },
 {
  q: "What tools and pricing models are agencies using to add GEO to their service menu?",
  a: "Agencies commonly use prompt tracking tools to measure AI visibility and sell GEO as an add-on to an existing retainer, a standalone retainer, or a one-time audit. On the wholesale side, partners usually charge a retainer per client, per deliverable, or by tiered bundle, and the agency sets its own client price.",
 },
 {
  q: "Can an agency resell GEO without hiring specialists?",
  a: "Yes. An agency can resell GEO through a white-label partner that does the specialist work behind the agency's brand. The agency still needs someone to brief the partner, review drafts, manage the client, and present reports, and can test client demand before deciding whether to hire.",
 },
 {
  q: "Is there a white-label GEO partner in India for marketing agencies?",
  a: "Yes. India-based providers offer white-label GEO to Indian agencies and to global agencies looking for an offshore partner. Compare them on GEO-specific evidence: dated AI answer logs, repeat runs per engine, separate mention and citation counts, unbranded delivery, and written confidentiality and ownership terms.",
 },
 {
  q: "Can a white-label GEO partner guarantee ChatGPT or Google AI Overview citations?",
  a: "No. No partner controls which brands or pages an AI engine names or cites, and answers vary between runs. A trustworthy partner says so, explains how it will improve the chances of being mentioned and cited, and measures progress with repeated runs of a fixed prompt set. Treat a citation guarantee as a reason to rule a partner out.",
 },
 {
  q: "Will my clients know a white-label GEO partner is doing the work?",
  a: "Not if the setup is truly white-label. Deliverables and reports carry the agency's brand or no brand, including file metadata, and the partner does not contact the client unless the agency agrees. Confirm this with an NDA, and check report files and dashboard links for partner branding before sending them.",
 },
 {
  q: "Who owns the prompt list and reports if the partnership ends?",
  a: "Ownership depends on the contract, so settle it before work starts. Ask for written terms stating that the agency or its client owns the prompt set, content, tracking data, and answer logs, and can export all of them. Without export rights, changing partners can mean losing the client's measurement history.",
 },
];

const faqId = (q: string) => q.toLowerCase().replace(/['\u2019]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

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
   "name": "Snehil Srivastava",
   "jobTitle": "CEO & Creative Director",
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
const h3 = (text: string) => `<h3 id="${faqId(text)}">${text}</h3>`;

const TOC: {label: string; heading: string}[] = [
 {label: "What is a white-label GEO partner?", heading: "What is a white-label GEO partner?"},
 {label: "How is white-label GEO different from white-label SEO?", heading: "How is white-label GEO different from white-label SEO?"},
 {label: "Why are agencies adding GEO to their service menu?", heading: "Why are agencies adding GEO to their service menu?"},
 {label: "Which fulfillment model fits your agency: white-label partner, referral, in-house team, or freelancer?", heading: "Which fulfillment model fits your agency: white-label partner, referral, in-house team, or freelancer?"},
 {label: "What deliverables should a white-label GEO engagement include?", heading: "What deliverables should a white-label GEO engagement include?"},
 {label: "How does white-label GEO work from onboarding to monthly reporting?", heading: "How does white-label GEO work from onboarding to monthly reporting?"},
 {label: "How do agencies price white-label GEO and protect their margin?", heading: "How do agencies price white-label GEO and protect their margin?"},
 {label: "White-label GEO tools or a full delivery partner: what does your agency need?", heading: "White-label GEO tools or a full delivery partner: what does your agency need?"},
 {label: "Which terms should be in writing before the first client?", heading: "Which terms should be in writing before the first client?"},
 {label: "How do you vet a white-label GEO partner? The 10-point scorecard", heading: "How do you vet a white-label GEO partner? The 10-point scorecard"},
 {label: "How can an agency verify a partner's AI visibility report?", heading: "How can an agency verify a partner's AI visibility report?"},
 {label: "What should an unbranded AI visibility report show your client?", heading: "What should an unbranded AI visibility report show your client?"},
 {label: "How does an India-based white-label GEO partner work for Indian and global agencies?", heading: "How does an India-based white-label GEO partner work for Indian and global agencies?"},
 {label: "How does Nakama Growth work with agency partners?", heading: "How does Nakama Growth work with agency partners?"},
 {label: "Frequently asked questions about white-label GEO partners", heading: "Frequently asked questions about white-label GEO partners"},
];

const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${faqId(item.heading)}">${item.label}</a></li>`).join('')}</ol></nav>`;

/** Hero sits once, right after the byline. Eager, fetchpriority high. Nothing else gets fetchpriority high. */
const coverHtml = `<figure><picture><source srcset="/journal/${SLUG}/hero.webp" type="image/webp"><img src="/journal/${SLUG}/hero.png" alt="${HERO_ALT}" width="1600" height="900" loading="eager" fetchpriority="high" decoding="async"></picture></figure>`;

const figure = (name: string, alt: string, width: number, height: number) =>
 `<figure><picture><source srcset="/journal/${SLUG}/${name}.webp" type="image/webp"><img src="/journal/${SLUG}/${name}.png" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async"></picture></figure>`;

const diagramSeoVsGeo = figure('white-label-seo-vs-geo', SEO_VS_GEO_ALT, 1600, 900);
const diagramWorkflow = figure('white-label-geo-delivery-workflow', WORKFLOW_ALT, 1600, 900);

const authorBox = `<div class="author-box" id="snehil-srivastava">
<img src="/authors/snehil-srivastava-nakama-ceo.webp" srcset="/authors/snehil-srivastava-nakama-ceo.webp 400w, /authors/snehil-srivastava-nakama-ceo-800.webp 800w" sizes="96px" alt="Snehil Srivastava, CEO &amp; Creative Director of Nakama Growth" width="96" height="96" loading="lazy" decoding="async">
<div class="author-box-text">
<p><a href="${AUTHOR_URL}" rel="author">Snehil Srivastava</a> is CEO and Creative Director of Nakama Growth, an AEO and GEO agency in India that helps B2B and SaaS brands get named when buyers ask AI tools what to choose. He is a creative strategist and content lead who has spent multiple years building brands.</p>
</div>
</div>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="${faqId(H1)}" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Snehil Srivastava</a>, CEO &amp; Creative Director, Nakama Growth</p>
${coverHtml}
<p>A white-label GEO partner delivers generative engine optimization (GEO) and answer engine optimization (AEO) for a marketing agency's clients under the agency's own brand. The agency keeps the client, sets the price, and owns reporting, while the partner runs audits, content, off-site mentions, and measurement. This guide covers models, pricing, and a 10-point vetting scorecard.</p>
<blockquote><p><strong>How we checked:</strong> This guide draws on Google Search Central and OpenAI crawler documentation, the GEO research paper by Aggarwal and colleagues, Pew Research Center and Semrush studies, and a teardown of white-label GEO pages that rank in web search or were cited by ChatGPT, Gemini, Google AI Overviews, and Google AI Mode. All sources and links checked 28 Dec 2026.</p></blockquote>
${toc}
${h2("What is a white-label GEO partner?")}
<p>A white-label GEO partner is a specialist team that carries out GEO and AEO work for another agency's clients, with every deliverable carrying the agency's brand or no brand at all. The partner researches buyer prompts, improves client pages, earns third-party mentions, and measures AI answers, while the agency manages the client.</p>
<p>The same arrangement is sold as white-label AEO, white-label AI SEO, GEO reseller programs, white-label AI visibility, or simply GEO and AEO for agencies. Whatever the label, ask whether the work changes how AI engines find, read, and cite the client, and whether the client ever sees the partner's name.</p>
${h2("How is white-label GEO different from white-label SEO?")}
<p>White-label GEO differs from white-label SEO in its goal, research unit, and reporting. White-label SEO aims to rank client pages in search results and reports positions, clicks, and links. White-label GEO aims to get the client's brand named and pages cited in AI answers, and reports mentions and citations per engine across repeated runs of a fixed prompt set.</p>
<p>The two share a foundation: Google says its generative AI features are rooted in its core Search ranking and quality systems, and that <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">a page must be indexed and eligible to be shown in Google Search with a snippet</a> to be eligible for those features. So a partner that ignores crawlability, indexing, and page quality is not doing GEO properly either.</p>
<div class="article-table"><table><thead><tr><th scope="col">Dimension</th><th scope="col">White-label SEO</th><th scope="col">White-label GEO</th></tr></thead><tbody>
<tr><td>Goal</td><td>Rank client pages in organic search results</td><td>Get the client's brand named and pages cited in AI answers</td></tr>
<tr><td>Research unit</td><td>Keywords and search volume</td><td>Buyer prompts, including follow-up questions engines generate</td></tr>
<tr><td>Surfaces tracked</td><td>Google and Bing results pages</td><td>ChatGPT, Perplexity, Gemini, Google AI Overviews, Google AI Mode, Claude, Microsoft Copilot</td></tr>
<tr><td>On-page work</td><td>Titles, headings, internal links, technical fixes</td><td>The same, plus answer-first passages, comparison tables, and facts in the initial HTML</td></tr>
<tr><td>Technical checks</td><td>Crawl errors, indexing, site speed, structured data</td><td>The same, plus access for AI search crawlers such as OAI-SearchBot, and content that loads without JavaScript</td></tr>
<tr><td>Off-page work</td><td>Link building and citations</td><td>Earned mentions on sources AI engines cite: YouTube, Reddit, Quora, niche communities, review sites, press</td></tr>
<tr><td>Main report metrics</td><td>Rankings, organic clicks, impressions, backlinks</td><td>Mention and citation rate per engine, cited source domains, AI referral visits</td></tr>
<tr><td>Common weak version</td><td>Link volume with no relevance</td><td>Keyword reports or rankings relabeled as AI visibility</td></tr>
</tbody></table></div>
${diagramSeoVsGeo}
${h2("Why are agencies adding GEO to their service menu?")}
<p>Agencies add GEO to their service menu because clients ask why competitors appear in ChatGPT or Google AI answers when they do not. They usually respond by adding GEO to existing SEO retainers, selling a standalone GEO retainer, or referring the client elsewhere. A white-label partner lets an agency offer the first two without hiring specialists first.</p>
<p><a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" target="_blank" rel="noopener">Pew Research Center</a> found that Google users clicked a traditional search result in 8% of visits when an AI summary appeared, compared with 15% of visits without one (900 US adults, March 2025 browsing data).</p>
<p><a href="https://www.semrush.com/blog/ai-search-seo-traffic-study/" target="_blank" rel="noopener">Semrush's AI search traffic study</a> reported that the average AI search visitor was 4.4 times as valuable as the average visit from traditional organic search, measured by conversion rate.</p>
<p>When an agency decides to add GEO to its service menu, the same practical questions come up right away: what tools other agencies use, which pricing models protect margin, and who will actually deliver the work.</p>
<p>Four questions decide the setup:</p>
<ol><li><strong>Which clients will ask first?</strong> Often SaaS, B2B, and tech clients whose buyers compare vendors in AI tools.</li><li><strong>Which tools will you use to measure?</strong> A prompt tracker, or the partner's own measurement, if the method is documented.</li><li><strong>Which pricing model fits your retainers?</strong> An add-on, a standalone retainer, or an audit.</li><li><strong>Who will do the work?</strong> Your team, a freelancer, a referral partner, or a white-label partner.</li></ol>
${h2("Which fulfillment model fits your agency: white-label partner, referral, in-house team, or freelancer?")}
<p>Agencies can fulfill GEO in four ways: a white-label GEO partner, a referral partner, an in-house GEO team, or freelancers. A white-label partner keeps the client and brand with the agency while specialists do the work. A referral passes the client to a specialist, an in-house team takes time to hire, and freelancers depend on one person.</p>
<p>This compares how an agency delivers GEO to its own clients. For a brand choosing between its own team and an agency, see our <a href="https://www.nakama.in/journal/geo-agency-vs-in-house">in-house team or agency comparison</a>.</p>
<div class="article-table"><table><thead><tr><th scope="col">Factor</th><th scope="col">White-label GEO partner</th><th scope="col">Referral partner</th><th scope="col">In-house GEO team</th><th scope="col">Freelancer</th></tr></thead><tbody>
<tr><td>Who owns the client and brand</td><td>The agency</td><td>The specialist, or shared by agreement</td><td>The agency</td><td>The agency</td></tr>
<tr><td>Cost shape</td><td>Partner fee per client, deliverable, or bundle</td><td>Referral fee paid to the agency</td><td>Salaries, tools, and training</td><td>Hourly or per-project fees</td></tr>
<tr><td>Main risk</td><td>Quality or confidentiality failures reflect on the agency</td><td>The client relationship moves to the specialist</td><td>Fixed cost before demand is proven</td><td>Capacity limits, absence, or departure</td></tr>
<tr><td>Fits when</td><td>You want to sell GEO under your brand without a new team</td><td>You do not want to deliver GEO</td><td>GEO demand is steady across many clients</td><td>You need a narrow skill for a few clients</td></tr>
</tbody></table></div>
${h2("What deliverables should a white-label GEO engagement include?")}
<p>A white-label GEO engagement should include a baseline AI visibility audit, a documented prompt set, technical and crawler access checks, answer-first page improvements, off-site mention work, and a monthly unbranded report. Each deliverable should name the prompts it targets, so the agency can see what was done and why.</p>
<p><strong>Baseline AI visibility audit.</strong> The audit records where the client appears today by running a fixed set of buyer prompts across the engines the client's buyers use, saving the answers with dates, and noting which competitors and sources appear instead. See our <a href="https://www.nakama.in/services/ai-visibility-audit">AI visibility audit</a> and the <a href="https://www.nakama.in/journal/geo-audit">GEO audit guide</a>.</p>
<p><strong>Prompt set design.</strong> The prompt set is the list of buyer questions the engagement is measured against. It should come from real buyer language in sales calls, support tickets, and Search Console queries, and cover category, comparison, and problem questions. Agree on it in writing before work starts, so results stay comparable over time.</p>
<p><strong>Technical and crawler access checks.</strong> OpenAI documents its crawlers separately: <a href="https://developers.openai.com/api/docs/bots" target="_blank" rel="noopener">OAI-SearchBot</a> surfaces websites in ChatGPT's search features, and sites opted out of it will not be shown in ChatGPT search answers, while GPTBot crawls content that may be used for training. A partner should check robots.txt, CDN or firewall rules, and whether key text appears in the initial HTML.</p>
<p><strong>Answer-first page improvements.</strong> On-page GEO work reshapes client pages so each target question gets a clear answer near the top of its section, supported by names, numbers, comparisons, and tables. The GEO research paper by <a href="https://arxiv.org/abs/2311.09735" target="_blank" rel="noopener">Aggarwal and colleagues (2023)</a> reported that changes such as adding citations, quotations, and statistics could raise a source's visibility in generative engine responses by up to 40%. That is a research finding under test conditions, not a promise. <a href="https://www.nakama.in/services/geo">Generative engine optimization services</a> and <a href="https://www.nakama.in/services/aeo">answer engine optimization</a> both shape pages this way.</p>
<p><strong>Off-site mention work.</strong> AI answers often cite third-party sources, so a partner should also work outside the client's site:</p>
<ul><li><strong>YouTube:</strong> videos built around one buyer question. See <a href="https://www.nakama.in/journal/does-youtube-help-ai-visibility">whether YouTube helps AI visibility</a> and our <a href="https://www.nakama.in/services/youtube">YouTube service</a>.</li><li><strong>Communities:</strong> Reddit, Quora, and the niche communities AI engines cite. See <a href="https://www.nakama.in/journal/does-reddit-help-ai-visibility">whether Reddit helps AI visibility</a> and our <a href="https://www.nakama.in/services/reddit">Reddit and community service</a>.</li><li><strong>Digital PR and editorial links:</strong> coverage and mentions on publications buyers and AI engines read. See our <a href="https://www.nakama.in/services/digital-pr">digital PR services</a>.</li><li><strong>Review sites and publishing platforms:</strong> profiles and articles on sites AI answers cite for the client's category.</li></ul>
<p>Ask the partner to log every off-site placement with its URL and date.</p>
<p><strong>Monthly unbranded report.</strong> The partner sends it to the agency, which passes it to the client under its own brand.</p>
${h2("How does white-label GEO work from onboarding to monthly reporting?")}
<p>White-label GEO runs in six stages: agreement and confidentiality, discovery, baseline audit and prompt set, delivery, agency review, and monthly unbranded reporting. The agency stays the client's only point of contact and reviews each stage's output before it reaches the client.</p>
<ol><li><strong>Agreement and confidentiality.</strong> Before the agency shares client names or data, both sides agree on confidentiality, non-solicitation, and ownership.</li><li><strong>Discovery.</strong> The agency shares the client's market, competitors, target queries, existing SEO work, and any limits on topics or communities.</li><li><strong>Baseline audit and prompt set.</strong> The partner runs the baseline across the agreed engines, saves dated answers, and proposes the prompt set. The agency approves it.</li><li><strong>Delivery.</strong> The partner fixes technical and crawler access issues, improves priority pages, and starts off-site work.</li><li><strong>Agency review and client delivery.</strong> The agency checks drafts against the client's voice and facts, requests revisions, and delivers approved work under its own brand.</li><li><strong>Monthly reporting and planning.</strong> The partner reruns the prompt set, compares results with the baseline, lists completed work, and proposes next month's priorities.</li></ol>
${diagramWorkflow}
<p><strong>Ownership and intellectual property.</strong> Agree in writing who owns drafts and published content, video files and scripts, the prompt set, tracking data, answer logs, and dashboards. The agency should be able to export all of them if the partnership ends.</p>
<p><strong>Client communication.</strong> The partner does not contact the client directly unless the agency asks. If a specialist joins a client call, agree beforehand how they are introduced.</p>
${h2("How do agencies price white-label GEO and protect their margin?")}
<p>White-label GEO pricing has two layers: the wholesale price the partner charges the agency, and the retail price the agency charges its client. Common wholesale structures are a retainer per client, per-deliverable pricing, and tiered bundles. The agency protects its margin by setting its own client price and subtracting the partner fee and the cost of its own hours.</p>
<p>For what brands pay agencies directly, see our guide to <a href="https://www.nakama.in/journal/geo-aeo-pricing">what GEO costs for brands</a>.</p>
<div class="article-table"><table><thead><tr><th scope="col">Pricing structure</th><th scope="col">How the partner charges the agency</th><th scope="col">Margin for the agency</th><th scope="col">Watch-out</th></tr></thead><tbody>
<tr><td>Wholesale retainer</td><td>A recurring monthly fee per client</td><td>Client monthly fee minus partner monthly fee minus agency hours</td><td>Scope creep without a price change</td></tr>
<tr><td>Per-deliverable</td><td>A fee per unit, such as an audit, page rewrite, video, or placement</td><td>Client project fee minus partner deliverable fees minus agency hours</td><td>Uneven monthly revenue and activity</td></tr>
<tr><td>Tiered bundle</td><td>A fixed fee for a defined package, such as content plus YouTube and community work</td><td>Client bundle fee minus partner bundle fee minus agency hours</td><td>Paying for bundle items a client does not need</td></tr>
<tr><td>Add-on to an existing retainer</td><td>GEO priced on top of the client's current SEO or content retainer</td><td>GEO add-on fee minus partner fee for the add-on minus agency hours</td><td>GEO absorbed into the old retainer with no added fee</td></tr>
</tbody></table></div>
<p>In plain terms:</p>
<p><strong>Agency margin = client fee minus partner fee minus cost of the agency's own hours.</strong></p>
<p><strong>Agency margin percentage = agency margin divided by client fee.</strong></p>
<p>Put your own numbers in for each client, including hours spent on briefs, reviews, and client calls.</p>
<p><strong>Deliverable-based or hour-based billing.</strong> Deliverable-based pricing is usually easier to resell than hour-based billing. With deliverables, the agency can describe exactly what the client gets each month: prompts tracked, pages improved, videos published, placements earned, and a report. With hours, the agency has to explain time spent, and AI answers change on the engines' schedule, not the partner's. Hour-based billing can still work for open-ended technical fixes if hours are capped.</p>
<p><strong>Pricing in INR and USD.</strong> Indian agencies billing Indian clients usually price in rupees, while agencies billing overseas clients usually price in dollars, pounds, or euros. If the partner invoices in a different currency, include conversion and payment fees in the margin formula.</p>
${h2("White-label GEO tools or a full delivery partner: what does your agency need?")}
<p>White-label GEO tools and full delivery partners solve different problems. A tool tracks prompts and produces reports, sometimes with the agency's logo, but the agency still does the audits, page work, and outreach. A full delivery partner does that work and supplies the reporting. Many agencies use a tool for measurement and a partner for execution.</p>
<p>A branded dashboard does not improve client pages or earn third-party mentions.</p>
<ul><li><strong>White-label reporting tool:</strong> prompt tracking, dashboards, and branded exports. The agency's own specialists still do the GEO work.</li><li><strong>Full delivery partner:</strong> audits, technical fixes, page improvements, off-site mentions, and reporting. The agency mainly briefs, reviews, and presents.</li></ul>
<p>When evaluating a tool, check which engines it tracks, runs per prompt, whether it saves full answer text, and whether exports carry only your branding.</p>
${h2("Which terms should be in writing before the first client?")}
<p>Before the first client, an agency should have written terms with its white-label GEO partner covering confidentiality, non-solicitation, unbranded delivery, client contact, ownership and export of data, approvals, revisions, replacements, turnaround times, and exit. Verbal assurances are hard to enforce when a client asks who did the work.</p>
<ol><li><strong>Confidentiality (NDA).</strong> Covers client names, data, and the partnership itself. Sign it before sharing client details.</li><li><strong>Non-solicitation.</strong> The partner will not approach or pitch the agency's clients during or after the engagement.</li><li><strong>Unbranded delivery.</strong> Deliverables, reports, and file metadata carry the agency's brand or no brand. Check document properties and dashboard domains, not only the visible header.</li><li><strong>Client contact boundary.</strong> The partner does not contact the client directly unless the agency agrees.</li><li><strong>Ownership and export.</strong> The agency or client owns content, scripts, videos, the prompt set, and tracking data, and can export them at any time.</li><li><strong>Approval before publishing.</strong> Nothing goes live on the client's site, channel, or community accounts without the agency's approval.</li><li><strong>Revisions and replacements.</strong> How many revision rounds are included, and what happens if a community post is removed or an earned link drops.</li><li><strong>Turnaround times.</strong> Expected timing for audits, drafts, videos, and reports, and response times for questions.</li><li><strong>Exit and notice.</strong> Notice period, handover of files and data, and any minimum commitment, which varies by provider.</li></ol>
${h2("How do you vet a white-label GEO partner? The 10-point scorecard")}
<p>To vet a white-label GEO partner, score how it measures AI visibility, what it delivers, who does the work, how it handles confidentiality, and what it will and will not promise. Ask each partner the same ten questions, request evidence rather than descriptions, and compare answers side by side.</p>
<div class="article-table"><table><thead><tr><th scope="col">#</th><th scope="col">Question to ask</th><th scope="col">Strong answer</th><th scope="col">Red flag</th></tr></thead><tbody>
<tr><td>1</td><td>Can you show a dated before and after on named prompts?</td><td>Dated answer logs with prompts, engines, dates, and work done</td><td>Undated screenshots, or no prompt list</td></tr>
<tr><td>2</td><td>Which engines do you track, and how many runs per prompt?</td><td>Names each engine and runs each prompt several times</td><td>One run per prompt, or one blended score</td></tr>
<tr><td>3</td><td>Can we see the raw answers behind your numbers?</td><td>Full answer text and cited URLs for each run</td><td>Summary charts only</td></tr>
<tr><td>4</td><td>Do you report brand mentions and citations separately?</td><td>Mentions and citations counted separately, per engine</td><td>Mentions and citations mixed together</td></tr>
<tr><td>5</td><td>What exactly is included each month?</td><td>A written list of prompts, pages, off-site work, and reports</td><td>Vague "AI optimization" with no deliverable list</td></tr>
<tr><td>6</td><td>How do you check technical and crawler access?</td><td>Audits robots.txt, firewall rules, indexing, and initial HTML</td><td>No technical checks, or only an llms.txt file</td></tr>
<tr><td>7</td><td>How do you earn off-site mentions?</td><td>Relevant YouTube, community, PR, and review work, logged with URLs and dates</td><td>Bulk posts, fake reviews, or paid placements sold as earned</td></tr>
<tr><td>8</td><td>Who does the work, and will our clients know?</td><td>Names the team, confirms unbranded delivery, and signs an NDA</td><td>Unclear subcontracting, or branded files sent to clients</td></tr>
<tr><td>9</td><td>Who owns the prompt set, content, and data if we leave?</td><td>The agency or client owns them and can export everything</td><td>Data locked in the partner's dashboard with no export</td></tr>
<tr><td>10</td><td>Can you guarantee citations in ChatGPT or Google AI Overviews?</td><td>Says no one can, and explains how progress is measured</td><td>Promises a set number of AI citations</td></tr>
</tbody></table></div>
<p>A weak answer on questions 8, 9, or 10 puts your client relationships at risk.</p>
${h3("How do you spot white-label SEO repackaged as GEO?")}
<p>White-label SEO repackaged as GEO keeps the old SEO deliverables and changes the label. These red flags show up in proposals and reports:</p>
<ul><li><strong>The report shows only rankings, traffic, or Search Console data.</strong> There are no AI answers, prompts, or engines in it.</li><li><strong>Research is a keyword list.</strong> There is no prompt set in buyer language.</li><li><strong>The technical deliverable is an "AI file".</strong> Google says Search does not use llms.txt files, so a file alone is not GEO work.</li><li><strong>Off-page work is link volume.</strong> Placements are counted by number, with no check of whether AI engines cite those sources.</li><li><strong>Pages are mass-produced.</strong> Google's <a href="https://developers.google.com/search/docs/essentials/spam-policies" target="_blank" rel="noopener">spam policies</a> call it scaled content abuse when many pages are generated mainly to manipulate rankings without adding value, including with generative AI.</li><li><strong>Citations are guaranteed.</strong> Google's guidance on <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener">hiring an SEO</a> says no one can guarantee a number one ranking and warns against companies that will not explain what they intend to do. The same caution applies to AI citations.</li></ul>
${h2("How can an agency verify a partner's AI visibility report?")}
<p>An agency can verify a partner's AI visibility report by rerunning the same prompts itself, checking dated answer logs, confirming that brand mentions and citations are counted separately, and making sure the prompt list belongs to the agency. It needs the prompt list, the saved answers, and a few repeat runs.</p>
<ol><li><strong>Keep the prompt list agency-owned.</strong> Hold the approved prompt set, including exact wording, engines, and market settings, so it cannot change between months.</li><li><strong>Ask for dated answer logs.</strong> Each reported number should trace back to saved answers with the date, engine, prompt, and run number.</li><li><strong>Repeat the runs.</strong> AI answers vary between runs, so rerun a sample of prompts several times yourself in logged-out sessions and compare with the report.</li><li><strong>Separate mentions from citations.</strong> A mention is when the answer names the client's brand. A citation is when the answer links to a page, which may be the client's page or a third-party page about the client. Report them separately. See <a href="https://www.nakama.in/journal/track-brand-mentions-in-ai-search">tracking brand mentions in AI search</a>.</li><li><strong>Check each engine separately.</strong> Results on ChatGPT, Perplexity, Gemini, Google AI Overviews, and Google AI Mode can differ for the same prompt, and a blended score can hide a drop on one engine.</li><li><strong>Separate measured from estimated numbers.</strong> Modeled estimates, such as estimated AI traffic, should be marked as estimates.</li><li><strong>Match the work log to the results.</strong> Compare completed pages and placements with changes in mentions and citations on the prompts they targeted.</li><li><strong>Check what the client can rerun.</strong> A client may type the same prompt into ChatGPT and see a different answer. Tell clients in advance that answers vary, and show results across several runs.</li></ol>
${h2("What should an unbranded AI visibility report show your client?")}
<p>An unbranded AI visibility report should show the prompts tracked, brand mention and citation rates for each engine, the sources cited, competitors that appeared, the work completed that month, and next month's priorities, all under the agency's brand and compared with the baseline.</p>
<p>Include these parts:</p>
<ul><li><strong>Summary and method:</strong> what changed this month, the prompts tracked, engines covered, number of runs, and dates.</li><li><strong>Per-engine results:</strong> mention rate and citation rate for each engine, compared with the baseline.</li><li><strong>Cited sources and competitors:</strong> domains the engines cited, third-party pages that mention the client, and which competitors were named on which prompts.</li><li><strong>Work log:</strong> pages improved, technical fixes, videos published, and off-site placements with URLs and dates.</li><li><strong>AI referral visits:</strong> visits from AI assistants in the client's analytics, read as a floor rather than a full count. See <a href="https://www.nakama.in/journal/track-ai-referral-traffic-ga4">how to track AI referral traffic in GA4</a>.</li><li><strong>Next priorities:</strong> what comes next, tied to the prompts that need work.</li></ul>
<p>Before sending, check document properties, footers, dashboard links, and the sender address for partner branding. For the underlying reporting framework, see our <a href="https://www.nakama.in/journal/ai-visibility-report-template">AI visibility report template</a>.</p>
<p>There is no fixed period for AI visibility work to show results, so judge progress by the trend across several months of repeated runs.</p>
${h2("How does an India-based white-label GEO partner work for Indian and global agencies?")}
<p>An India-based white-label GEO partner serves two kinds of agency: Indian agencies adding GEO to SaaS, B2B, and tech retainers without hiring specialists, and agencies in the US, UK, EU, and Australia delivering GEO under their own brand. Both need clear communication routines, strong English editorial review, and prompt tracking set to the client's market.</p>
<p><strong>Indian agencies adding GEO to client retainers.</strong> For an Indian agency, the usual starting point is an existing client who asks about AI answers, and adding GEO as a defined add-on keeps scope and price clear. Check that the partner tracks prompts for the client's actual market. An Indian SaaS company selling to US buyers needs prompts run with US settings, while a brand selling in India needs India-relevant questions, sources, and competitors.</p>
<p><strong>Global agencies working with an India-based partner.</strong> For a global agency, agree on communication, quality, and confidentiality:</p>
<ul><li><strong>Overlap hours.</strong> India Standard Time is 5 hours 30 minutes ahead of UK winter time and 10 hours 30 minutes ahead of US Eastern winter time. UK and European mornings overlap with the Indian afternoon, while US hours often rely on async updates.</li><li><strong>Async handoffs.</strong> Written briefs and shared task boards keep work moving when hours do not overlap.</li><li><strong>Editorial QA.</strong> Ask for samples written for the client's market, and check tone, spelling, and local references.</li><li><strong>Confidentiality.</strong> Confirm the NDA covers the partner's staff and any subcontractors.</li></ul>
<p><strong>Market-specific citation sources.</strong> A partner should identify which third-party sources appear for the client's prompts in the client's market, not reuse one global list. For software clients, that may include review sites; for many categories, YouTube, Reddit, Quora, LinkedIn, and industry publications appear. See <a href="https://www.nakama.in/journal/review-sites-cited-by-chatgpt">which review sites ChatGPT cites</a> and <a href="https://www.nakama.in/journal/does-linkedin-help-ai-visibility">whether LinkedIn helps AI visibility</a>.</p>
<p><strong>Separating GEO specialists from white-label SEO resellers.</strong> Many India-based providers sell white-label SEO, and some have added GEO to the same offer. Use the repackaged SEO red flags above, and ask for dated AI answer logs and a documented prompt set.</p>
${h2("How does Nakama Growth work with agency partners?")}
<p>Nakama Growth works with agencies as a white-label partner for YouTube and AI visibility work. Delivery can be unbranded, the agency stays the client's point of contact, and the agency sets its own client price. Nakama Growth signs an NDA and offers a non-solicit on request, works with agencies on Slack and email, and does not guarantee AI citations.</p>
<ul><li><strong>Scope:</strong> YouTube videos from script to publish, with Shorts, Reels, TikTok, and Facebook clips, plus AEO and GEO pages, Reddit and Quora, content, digital PR, link building, and articles on publishing platforms such as Medium, LinkedIn Pulse, Substack, and DEV Community.</li><li><strong>YouTube turnaround:</strong> about 3 days from script to publish, faster when needed.</li><li><strong>Reporting:</strong> a monthly AI visibility report showing where the client appears in AI answers.</li><li><strong>Terms:</strong> pricing is custom for each client, with no minimum spend and no lock-in contract. Revision rounds are included on videos and content, and a removed Reddit post or dropped link is replaced.</li></ul>
<p>Agencies can see client work on our <a href="https://www.nakama.in/work">case studies page</a>, and the full offer is on <a href="https://www.nakama.in/white-label">Nakama Growth's white-label page</a>.</p>
${h2("Frequently asked questions about white-label GEO partners")}
${h3("What is a white-label GEO partner?")}
<p>A white-label GEO partner is a specialist that delivers generative engine optimization and answer engine optimization for a marketing agency's clients under the agency's brand. The partner handles audits, prompt research, page improvements, off-site mentions, and reporting, while the agency keeps the client, sets the price, and presents results as its own work.</p>
${h3("How is white-label GEO different from white-label SEO?")}
<p>White-label SEO aims to rank client pages in search results and reports rankings, clicks, and links. White-label GEO aims to get the client's brand named and pages cited in AI answers from ChatGPT, Perplexity, Gemini, Google AI Overviews, and Google AI Mode, using buyer prompts instead of keywords and reporting mentions and citations per engine.</p>
${h3("What tools and pricing models are agencies using to add GEO to their service menu?")}
<p>Agencies commonly use prompt tracking tools to measure AI visibility and sell GEO as an add-on to an existing retainer, a standalone retainer, or a one-time audit. On the wholesale side, partners usually charge a retainer per client, per deliverable, or by tiered bundle, and the agency sets its own client price.</p>
${h3("Can an agency resell GEO without hiring specialists?")}
<p>Yes. An agency can resell GEO through a white-label partner that does the specialist work behind the agency's brand. The agency still needs someone to brief the partner, review drafts, manage the client, and present reports, and can test client demand before deciding whether to hire.</p>
${h3("Is there a white-label GEO partner in India for marketing agencies?")}
<p>Yes. India-based providers offer white-label GEO to Indian agencies and to global agencies looking for an offshore partner. Compare them on GEO-specific evidence: dated AI answer logs, repeat runs per engine, separate mention and citation counts, unbranded delivery, and written confidentiality and ownership terms.</p>
${h3("Can a white-label GEO partner guarantee ChatGPT or Google AI Overview citations?")}
<p>No. No partner controls which brands or pages an AI engine names or cites, and answers vary between runs. A trustworthy partner says so, explains how it will improve the chances of being mentioned and cited, and measures progress with repeated runs of a fixed prompt set. Treat a citation guarantee as a reason to rule a partner out.</p>
${h3("Will my clients know a white-label GEO partner is doing the work?")}
<p>Not if the setup is truly white-label. Deliverables and reports carry the agency's brand or no brand, including file metadata, and the partner does not contact the client unless the agency agrees. Confirm this with an NDA, and check report files and dashboard links for partner branding before sending them.</p>
${h3("Who owns the prompt list and reports if the partnership ends?")}
<p>Ownership depends on the contract, so settle it before work starts. Ask for written terms stating that the agency or its client owns the prompt set, content, tracking data, and answer logs, and can export all of them. Without export rights, changing partners can mean losing the client's measurement history.</p>
<p><strong>Next step:</strong> Want to add GEO and YouTube to your agency's retainers under your own brand? Share the deliverables and target queries you have in mind, and Nakama Growth will send a tailored offer. <a href="https://www.nakama.in/contact">Book a call</a>.</p>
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

const plainWords = stripJournalCta(bodyHtml).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;

export const whiteLabelGeoPartnerGuideArticle: Article = {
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
 authorName: 'Snehil Srivastava',
 /** PREVIEW false: indexable, and this note is listed in the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 nofollow: PREVIEW,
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
