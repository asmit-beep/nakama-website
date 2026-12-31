import type {Article} from './articles';
import {stripJournalCta} from './cta';

/**
 * Journal post: Which pages do AI engines cite. Preview build, December 29, 2026 (IST).
 * The visible freshness line uses the short-month format of the live journal posts.
 * Hero/OG are wired in. The Article schema image is the hero and OG URL, as on the recent live journal posts.
 * PREVIEW false (as on the recent journal previews): listed in the sitemap, llms files, RSS, resources and the author index.
 * Preview deployments send X-Robots-Tag: noindex, nofollow, noarchive and sit behind Vercel Authentication.
 */
const PUBLISHED_AT = '2026-12-29T19:28:54+05:30';
const MODIFIED_AT = '2026-12-29T19:28:54+05:30';
const PREVIEW = false;

const SLUG = 'which-pages-do-ai-engines-cite';
const TITLE = "Most Cited Sources in ChatGPT and AI Search, by Page Type";
const H1 = "Which pages do AI engines cite? The most cited sources in ChatGPT and AI search, by page type";
const DESCRIPTION = "The most cited sources in ChatGPT and AI search, by page type. See which formats each engine cites, how the question changes them, and why studies differ.";
const dayOf = (iso: string) => iso.slice(0, 10);
const FRESHNESS = 'Updated 29 Dec 2026';
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const AUTHOR_URL = 'https://www.nakama.in/authors/yash-kumar';
const HERO_PNG = `${CANONICAL}/hero.png`;
const OG_URL = `${CANONICAL}/og.png`;
const CRUMB = "Which Pages AI Engines Cite";
const HERO_ALT = "Nakama Growth journal cover titled Which Pages Do AI Engines Cite, with a card listing the page types each AI engine cites most: ChatGPT cites articles, product pages and official sites; Google AI Overviews cites video, forums and social posts; Google AI Mode cites articles, homepages and social posts; Perplexity cites listicles and product pages; Gemini cites company sites and listicles; and Microsoft Copilot cites retail and reference sites.";
const OG_ALT = HERO_ALT;

/** Hero sits once, right after the byline. Eager, fetchpriority high. Nothing else gets fetchpriority high. */
const coverHtml = `<figure><picture><source srcset="/journal/${SLUG}/hero.webp" type="image/webp"><img src="/journal/${SLUG}/hero.png" alt="${HERO_ALT}" width="1600" height="900" loading="eager" fetchpriority="high" decoding="async"></picture></figure>`;

const authorBox = `<div class="author-box" id="yash-kumar">
<img src="/authors/yash-kumar-nakama-ceo.webp" srcset="/authors/yash-kumar-nakama-ceo.webp 400w, /authors/yash-kumar-nakama-ceo-800.webp 800w" sizes="96px" alt="Yash Kumar, Co-founder and CEO of Nakama Growth" width="96" height="96" loading="lazy" decoding="async">
<div class="author-box-text">
<p><a href="https://www.nakama.in/authors/yash-kumar" rel="author">Yash Kumar</a> is Co-founder and CEO of Nakama Growth, an AEO and GEO agency in India that helps B2B and SaaS brands get named when buyers ask ChatGPT, Perplexity, Gemini, Google AI Overviews, and AI Mode what to choose. He leads Nakama Growth's work on earning mentions on the sources those tools read.</p>
</div>
</div>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${CRUMB}</li></ol></nav>
<h1 id="which-pages-do-ai-engines-cite" style="max-width:none;text-wrap:balance">${H1}</h1>
<p>${FRESHNESS}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Yash Kumar</a>, Co-founder and CEO, Nakama Growth</p>
${coverHtml}
<p>The most cited sources in ChatGPT are articles, product pages and official sites. Google AI Overviews and AI Mode cite far more video and social posts. The question can matter more than the engine. In <a href="https://visible.seranking.com/blog/content-formats-in-ai-search/" target="_blank" rel="nofollow noopener">SE Visible's November 2026 data</a>, changing the type of question shifted 47% of the cited page mix, switching engines 40%.</p>
<blockquote><p><strong>Key findings</strong></p><ul><li>Listicles made up 59.1% of ChatGPT's sources and 33.5% of AI Mode's on "best X" questions in SE Visible's November 2026 data.</li><li>Product pages rose from 13.8% to 20.1% of the sources ChatGPT cited by the end of Q3 2026, according to <a href="https://www.globenewswire.com/news-release/2026/11/11/3400710/0/en/ai-search-is-changing-faster-than-marketing-teams-can-keep-up-despite-increased-spend.html" target="_blank" rel="nofollow noopener">Peec AI's Q3 2026 report</a>.</li><li>Social platforms appeared in 22.6% of AI Mode answers and 2.9% of ChatGPT answers in SE Visible's November 2026 data.</li><li>The named brand's own site supplied 61.4% of ChatGPT sources on pricing questions and 3.3% on alternatives questions in SE Visible's November 2026 data.</li><li>Self-promoting listicles fell from 37% to 2% of URLs cited in AI Overviews for a set of B2B queries between June and December 2026, in <a href="https://www.seroundtable.com/google-confirms-improving-quality-of-ai-overviews-42776.html" target="_blank" rel="noopener">Lily Ray's data reported by Search Engine Roundtable</a>.</li></ul></blockquote>
<blockquote><p><strong>How we checked:</strong> This article draws on published citation research from AI search analytics firms and independent analysts, plus official documentation from OpenAI and Google. Most data was collected between July and December 2026, largely on US prompts. We quote figures as published. Many publishers sell AI visibility tools, and their studies show correlation. All sources checked December 29, 2026.</p></blockquote>
<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page, <span>13 sections</span></p><ol><li><a href="#page-types-by-engine">Which page types does each AI engine cite most?</a></li><li><a href="#most-cited-sources">What are the most cited sources in ChatGPT and other AI engines?</a></li><li><a href="#question-type">How does the question change which page gets cited?</a></li><li><a href="#chatgpt">Which pages does ChatGPT cite?</a></li><li><a href="#ai-overviews">Which pages do Google AI Overviews cite?</a></li><li><a href="#ai-mode">Which pages does Google AI Mode cite?</a></li><li><a href="#perplexity">Which pages does Perplexity cite?</a></li><li><a href="#gemini">Which pages does Gemini cite?</a></li><li><a href="#copilot">Which sources does Microsoft Copilot cite?</a></li><li><a href="#own-site">Do AI engines cite your own website or other sites?</a></li><li><a href="#why-studies-disagree">Why do AI citation studies disagree?</a></li><li><a href="#what-this-means">What does this mean for your pages?</a></li><li><a href="#faq">Frequently asked questions</a></li></ol></nav>
<h2 id="page-types-by-engine">Which page types does each AI engine cite most?</h2>
<p>Each AI engine cites its own mix of page types. Articles and product pages lead on ChatGPT, listicles and product pages on Gemini and Perplexity, and video and social posts stand out on Google AI Overviews and AI Mode, based on the 2026 studies in the table below.</p>
<div class="article-table"><table><thead><tr><th scope="col">Engine</th><th scope="col">Most-cited page types</th><th scope="col">Format signals</th><th scope="col">Freshness</th><th scope="col">Source</th></tr></thead><tbody>
<tr><td>ChatGPT</td><td>Articles, product pages, official sites</td><td>Articles 48.8% of sources; product pages 20.1% by end of Q3</td><td>Recency is an official ranking factor</td><td>SE Visible, Nov 2026; Peec AI, Q3 2026; <a href="https://help.openai.com/en/articles/20001763-chatgpt-search-recommendation-ranking-and-personalization" target="_blank" rel="noopener">OpenAI</a>, Dec 2026</td></tr>
<tr><td>Google AI Overviews</td><td>Video, forums, social posts, vendor pages</td><td>Social 21.0% of citations; vendor product pages and homepages 45% of cited URLs on B2B queries</td><td>Retrieves up-to-date pages from the Search index</td><td><a href="https://www.meltwater.com/en/intelligence-hub/ai-search-visibility-report-november-2026" target="_blank" rel="noopener">Meltwater</a>, Nov 2026; Lily Ray, Dec 2026; <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" target="_blank" rel="noopener">Google</a>, Dec 2026</td></tr>
<tr><td>Google AI Mode</td><td>Articles, homepages, social posts, Google pages</td><td>Articles 37.3% and homepages 11.7% of sources</td><td>Same retrieval approach as AI Overviews</td><td>SE Visible, Nov 2026; Google, Dec 2026</td></tr>
<tr><td>Perplexity</td><td>Listicles and roundups, product pages</td><td>Listicles 38% and product pages 22% of brand-linked citations</td><td>No engine-specific finding in these studies</td><td><a href="https://www.growth-memo.com/p/citation-churn" target="_blank" rel="noopener">Kevin Indig</a>, Aug to Sep 2026 data</td></tr>
<tr><td>Gemini</td><td>Company sites, listicles, product pages</td><td>Listicles 38% and product pages 24% of brand-linked citations</td><td>No engine-specific finding in these studies</td><td>Kevin Indig, Aug to Sep 2026 data</td></tr>
<tr><td>Microsoft Copilot</td><td>Retail and reference sites; page types not established</td><td>Social about 1 in 29 citations</td><td>No engine-specific finding in these studies</td><td><a href="https://ahrefs.com/blog/most-cited-domains-copilot/" target="_blank" rel="noopener">Ahrefs</a>, Nov 2026; <a href="https://www.tryprofound.com/blog/where-do-ai-citations-come-from" target="_blank" rel="nofollow noopener">Profound</a>, Apr to Jul 2026</td></tr>
</tbody></table></div>
<p>Each study counts against its own base, so check the base before comparing rows.</p>
<h2 id="most-cited-sources">What are the most cited sources in ChatGPT and other AI engines?</h2>
<p>The most cited sources in ChatGPT depend on the questions a study asks. In <a href="https://ahrefs.com/blog/most-cited-domains-in-chatgpt/" target="_blank" rel="noopener">Ahrefs' November 2026 table</a> of broad US queries, Wikipedia took 10.1% of citations among ChatGPT's top 50 sources. In <a href="https://peec.ai/blog/top-domains-cited-by-ai-search-analysis-based-on-30m-sources" target="_blank" rel="nofollow noopener">Peec AI's November 2026 commercial data</a>, NIH appeared in 3.7% of ChatGPT answers.</p>
<p>Here are the top cited domains in AI search, one leader per engine, from Ahrefs' November 2026 tables:</p>
<ul><li>ChatGPT: Wikipedia</li><li><a href="https://ahrefs.com/blog/most-cited-domains-ai-overviews/" target="_blank" rel="noopener">AI Overviews</a>: YouTube</li><li><a href="https://ahrefs.com/blog/most-cited-domains-ai-mode/" target="_blank" rel="noopener">AI Mode</a>: google.com</li><li><a href="https://ahrefs.com/blog/most-cited-domains-perplexity/" target="_blank" rel="noopener">Perplexity</a>: Reddit</li><li><a href="https://ahrefs.com/blog/most-cited-domains-gemini/" target="_blank" rel="noopener">Gemini</a>: Reddit</li><li>Copilot: Amazon</li></ul>
<p>For more on ChatGPT's domains, see <a href="https://www.nakama.in/journal/review-sites-cited-by-chatgpt">which review sites ChatGPT cites</a>.</p>
<p>Lists of the top sites cited by ChatGPT overstate how concentrated citations are. <a href="https://surfer.ai/blog/most-cited-domains-chatgpt/" target="_blank" rel="nofollow noopener">Surfer</a> counted about 23.46 million ChatGPT citations in November 2026, and the 50 most-cited domains earned only 6.8% of them.</p>
<p>YouTube is cited most by Google AI Overviews. In Peec AI's November 2026 data, YouTube appeared in 38.0% of AI Overviews answers and 20.0% of AI Mode answers, and in about 0.1% of ChatGPT and Perplexity answers. For platform detail, read <a href="https://www.nakama.in/journal/does-reddit-help-ai-visibility">whether Reddit helps AI visibility</a>, <a href="https://www.nakama.in/journal/does-youtube-help-ai-visibility">which AI engines cite YouTube</a> and <a href="https://www.nakama.in/journal/does-linkedin-help-ai-visibility">whether LinkedIn helps AI visibility</a>.</p>
<h3 id="do-the-leading-domains-differ-in-india">Do the leading domains differ in India?</h3>
<p>The leading domains in India match the US on three of four engines. In October 2026, <a href="https://lp.semrush.com/rs/519-IIY-869/images/AI%20Vis%20Index%20EOY%20Flagship%20Study.pdf" target="_blank" rel="noopener">Semrush's AI Visibility Index</a> found google.com first on ChatGPT in India and Wikipedia first in the US. Both markets had Wikipedia first on Gemini, google.com first on AI Mode and YouTube first on AI Overviews.</p>
<h2 id="question-type">How does the question change which page gets cited?</h2>
<p>The type of question changes which page gets cited more than the choice of engine does. In SE Visible's November 2026 test of 10,000 US queries on ChatGPT and AI Mode, changing the search scenario shifted the cited page mix by 47%, switching engines by 40% and switching industries by 29%.</p>
<div class="article-table"><table><thead><tr><th scope="col">Question type</th><th scope="col">What gets cited</th><th scope="col">Share of sources</th></tr></thead><tbody>
<tr><td>"Best X"</td><td>Listicles</td><td>ChatGPT 59.1%, AI Mode 33.5%</td></tr>
<tr><td>How to choose</td><td>How-to guides and explainers</td><td>ChatGPT 30.2%, AI Mode 19.7%</td></tr>
<tr><td>Feature comparison of two products</td><td>Documentation</td><td>ChatGPT 21.1%</td></tr>
<tr><td>Feature comparison of two products</td><td>Comparison articles</td><td>ChatGPT 10.9%</td></tr>
<tr><td>Local expert to hire</td><td>Review sites and directories</td><td>ChatGPT 37.6%</td></tr>
</tbody></table></div>
<p>Source: SE Visible, November 2026 data.</p>
<p><a href="https://media.muckrack.com/documents/What_Is_AI_Reading__Oct_2026.pdf" target="_blank" rel="noopener">Muck Rack's October 2026 report</a> shows the same pattern in a pooled view of four AI providers. Practical guides took 68% of citations on how-to questions, buyer's guides and reviews 45% on best-of questions, and expert analysis 41% on industry-trend questions.</p>
<p>None of the studies reviewed here ranks comparison pages, FAQs and research reports against each other for ChatGPT and Perplexity. The closest figure comes from Muck Rack's October 2026 report, where data and research took 16% of ChatGPT's citations in September 2026 data across 1,020 prompts per provider. An <a href="https://arxiv.org/abs/2610.15033" target="_blank" rel="noopener">October 2026 preprint by Mahe Chen and Nick Koudas</a> tested FAQ blocks as a page feature and found an association with citations only across different websites.</p>
<p>OpenAI's December 2026 help page says ChatGPT search ranks on relevance, recency and intent. Ask how to renew a passport and a step-by-step guide may rank higher. Ask where to apply online and the renewal form itself may appear first.</p>
<p>Nakama Growth's reading of these studies is that the question picks the format and the engine adjusts the mix. Engines also split one question into several related searches, and our guide to <a href="https://www.nakama.in/journal/query-fan-out">query fan out</a> explains how that affects which pages get cited.</p>
<h2 id="chatgpt">Which pages does ChatGPT cite?</h2>
<p>ChatGPT cites articles, product pages and official sites, and it has shifted toward product and official pages since mid-2026. In SE Visible's November 2026 data, articles were 48.8% of ChatGPT sources and company websites of any kind were 40.3%. Peec AI measured product pages at 20.1% of ChatGPT citations by the end of Q3 2026.</p>
<p>In Peec AI's Q3 2026 report, that 20.1% product page share was up from 13.8%, while "best X" listicles fell from 16.2% to 7.3% of ChatGPT citations. By September, 21% of ChatGPT's searches were limited to a specific site.</p>
<p>Kevin Indig's December 2026 analysis of HubSpot data agrees. From July to mid-September 2026, product pages went from 22% to 39% of ChatGPT's brand-linked citations, guides from 14% to 7% and blog posts from 8% to 4%.</p>
<p>ChatGPT cites documentation more than AI Mode, at 3.9% against 1.2% of sources in SE Visible's November 2026 data, and directory category pages at 9.3% against 3.7%.</p>
<p>PDFs also gained. <a href="https://getairefs.com/blog/chatgpt-citation-shifts-october-november-2026/" target="_blank" rel="nofollow noopener">Airefs</a> saw them rise from 1.17% to 2.43% of ChatGPT citations between October and November 2026. <a href="https://beomniscient.com/blog/chatgpt-pdf-citations/" target="_blank" rel="nofollow noopener">Omniscient Digital</a> saw 2.2% rise to 11.1% on B2B prompts between October and December 2026.</p>
<p>For the practical steps, read <a href="https://www.nakama.in/journal/how-to-rank-in-chatgpt">how to rank in ChatGPT</a>.</p>
<h2 id="ai-overviews">Which pages do Google AI Overviews cite?</h2>
<p>Google AI Overviews cite video, forum and social content heavily, alongside vendor pages on business queries. Meltwater put social sources at 21.0% of AI Overview citations in late November 2026. On B2B queries, vendor product pages and homepages reached 45% of cited URLs in Lily Ray's December 2026 data.</p>
<p>On B2B queries, Lily Ray and DataForSEO found that listicles in which a company ranked its own product fell from 37% of cited URLs in June 2026 to 2% in December 2026. Vendor product pages and homepages rose from 12% to 45% over the same months. The report gives no query count. Google's Rajan Patel confirmed year-long quality changes but not those figures.</p>
<p>Google rank and AI citation are not the same thing: <a href="https://ahrefs.com/blog/ai-overview-citations-top-10/" target="_blank" rel="noopener">Ahrefs' March 2, 2026 study</a> found that only 37.9% of URLs cited in AI Overviews also appeared in the first 10 results blocks for the same query, and our guide on <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews">how to rank in Google AI Overviews</a> explains the gap and the practical steps.</p>
<h2 id="ai-mode">Which pages does Google AI Mode cite?</h2>
<p>Google AI Mode cites a broad mix of articles, homepages, social posts and Google's own pages. Articles were 37.3% of its sources and homepages 11.7% in SE Visible's November 2026 data, compared with 2.1% for homepages on ChatGPT. In that same SE Visible study, listicles made up 58.0% of the articles AI Mode cited.</p>
<p>Google's own pages gained share. Semrush measured google.com rising from 4.7% of US AI Mode citations in August 2026 to 11.9% in October.</p>
<p>For the practical steps, read <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-mode">how to rank in Google AI Mode</a>.</p>
<h2 id="perplexity">Which pages does Perplexity cite?</h2>
<p>Perplexity citations lean toward listicles and roundups, with product pages gaining share. In Kevin Indig's analysis, listicles rose from 22% to 38% of Perplexity's brand-linked citations and product pages from 15% to 22% between July and mid-September 2026. Indig notes that HubSpot may have changed how it classifies pages in mid-August.</p>
<p>Muck Rack's October 2026 report classified citations by content type across 1,020 prompts per provider, using September 2026 data. In that split, how-to content took 26% of Perplexity's citations.</p>
<p>A small software study also found listicles leading on Perplexity. <a href="https://auq.io/research/ai-answers-software-searches-nov-26.html" target="_blank" rel="nofollow noopener">AUQ</a> ran 147 US software searches from October 31 to November 3, 2026, and roundup posts took 62% of Perplexity's citations on "best X tools" searches.</p>
<p>Perplexity does cite Reddit, but the share depends on the panel and the month. In Ahrefs' November 2026 table, Reddit took 24.6% of citations among Perplexity's top 50 sources. In Peec AI's November 2026 data, Reddit appeared in 0.7% of Perplexity answers. For the practical steps, read our <a href="https://www.nakama.in/journal/perplexity-seo">Perplexity SEO guide</a>.</p>
<h2 id="gemini">Which pages does Gemini cite?</h2>
<p>Gemini citations lean toward company websites, especially listicles and product pages. Profound found that 69% of Gemini citations went to brand sites between April and July 2026, against 47% on ChatGPT. Profound counts any company's site, including competitors, not only the brand being asked about.</p>
<p>In Kevin Indig's analysis, listicles went from 20% to 38% of Gemini's brand-linked citations and product pages from 18% to 24% between July and mid-September 2026, with the same classification caveat. AUQ's November 2026 software sample put roundup posts at 65% of Gemini citations on "best X tools" searches.</p>
<p>In Muck Rack's October 2026 report, product and service pages accounted for 50% of Gemini's citations. That split used 1,020 prompts per provider and September 2026 data.</p>
<p>After its leading domain, Gemini's sources are spread thin. In Peec AI's November 2026 data, the second-ranked domain appeared in 1.1% of Gemini answers.</p>
<p>For the practical steps, read <a href="https://www.nakama.in/journal/how-to-get-cited-by-gemini">how to get cited by Gemini</a>.</p>
<h2 id="copilot">Which sources does Microsoft Copilot cite?</h2>
<p>Microsoft Copilot cites retail and reference sites most in public data, and the public studies reviewed here do not split its citations by page type. Ahrefs' November 2026 table puts Amazon at 16.1%, Walmart at 11.8% and Wikipedia at 6.5% of citations among Copilot's top 50 sources.</p>
<p>Within the 11 sources in Meltwater's November 2026 grid, Wikipedia took 24% of Copilot's citations to that group and Forbes 13%. Across all Copilot citations, Profound counted about 1 social source in every 29 between April and July 2026.</p>
<p>Copilot citations also turn over quickly. <a href="https://ahrefs.com/blog/how-stable-are-ai-citations/" target="_blank" rel="noopener">Ahrefs' October 29, 2026 stability study</a> found about 80% gone the next day, partly because more than half of Copilot answers in that study cited no one.</p>
<h2 id="own-site">Do AI engines cite your own website or other sites?</h2>
<p>AI engines mostly cite your own website for pricing questions about a named brand and other sites for review or alternatives questions. SE Visible measured the share of sources coming from the brand named in the question in November 2026, on ChatGPT and AI Mode.</p>
<div class="article-table"><table><thead><tr><th scope="col">Question about a named brand</th><th scope="col">Own site on ChatGPT</th><th scope="col">Own site on AI Mode</th></tr></thead><tbody>
<tr><td>Pricing</td><td>61.4%</td><td>52.8%</td></tr>
<tr><td>Reviews</td><td>15.9%</td><td>8.9%</td></tr>
<tr><td>Alternatives</td><td>3.3%</td><td>3.8%</td></tr>
</tbody></table></div>
<p>Headline figures for "brand sites" look much higher because they count every company, including competitors. SE Visible put all company websites at 40.3% of ChatGPT sources and 42.6% of AI Mode sources in November 2026.</p>
<p>So pricing and product facts belong on your site, while evaluation questions depend on what others publish. Our guide on <a href="https://www.nakama.in/journal/does-digital-pr-help-ai-visibility">whether digital PR helps AI visibility</a> covers that side.</p>
<h2 id="why-studies-disagree">Why do AI citation studies disagree?</h2>
<p>Studies of LLM citations disagree because they ask different questions, divide by different totals, sort pages into different labels and measure different months. The same engine can look very different from one study to the next, so compare each figure with its prompt mix, base and date.</p>
<ul><li><strong>Prompt mix.</strong> Ahrefs uses broad US queries and had Wikipedia first on ChatGPT in November 2026. Peec AI uses mostly commercial prompts and had Wikipedia in under 0.1% of ChatGPT answers that month. Prompt mix is the likely cause, though neither publisher tested it.</li><li><strong>Denominator.</strong> Listicles were 7.3% of all ChatGPT sources in Peec AI's Q3 2026 data but 52.8% of cited articles in SE Visible's November 2026 data.</li><li><strong>Samples and labels.</strong> For November 2026, Airefs put homepages at 37.4% of ChatGPT citations and SE Visible at 2.1%. On comparison questions, Muck Rack's pooled October 2026 data has evergreen reference content leading at 37%, while SE Visible has documentation ahead of comparison articles on ChatGPT.</li><li><strong>Date window.</strong> Semrush found Reddit led ChatGPT citations in the US from January to October 2026 combined, yet by October it led in none of the five markets tracked. Of the 50 most cited sites at the start of 2026, 27 to 34 remained at the end of Semrush's period on ChatGPT, against 40 to 43 on AI Overviews.</li></ul>
<h2 id="what-this-means">What does this mean for your pages?</h2>
<p>Your pages should match the format that each buyer question already pulls, engine by engine. Pricing and product facts belong on your own site, feature comparisons favor documentation, and "best" or alternatives questions depend mostly on lists and reviews that others publish.</p>
<ul><li><strong>Pricing and product pages.</strong> Publish current prices, specifications and limits in plain text. These pages answer the factual questions where your own site is the usual source. Our page on <a href="https://www.nakama.in/industries/manufacturing">generative engine optimization for manufacturing</a> explains how to publish material grades, tolerances, and certifications as HTML specification pages.</li><li><strong>Documentation.</strong> Write one clear page per feature, integration and limit, since ChatGPT often cites docs for feature comparisons.</li><li><strong>Guides.</strong> Build guides around how-to and how-to-choose questions, and title them in the words buyers use.</li><li><strong>Listicles and comparisons.</strong> Earn inclusion in independent lists and reviews for "best", review and alternatives questions. Don't rely on a list that ranks your own product first.</li><li><strong>Video and community pages.</strong> Plan for them separately if your buyers use AI Overviews or AI Mode.</li></ul>
<p>Match the wording of the question before adding extra page elements. The October 2026 preprint by Mahe Chen and Nick Koudas compared pages on the same website and found that titles and paragraphs matching the question were associated with more citations. FAQ blocks, structured data and summary boxes showed an effect only across different websites.</p>
<p>Content hidden behind a click or JavaScript can be cited less. In <a href="https://seerinteractive.com/insights/hidden-content-ai-citations" target="_blank" rel="nofollow noopener">Seer Interactive's December 2026 test</a> of one client page, moving features from a pop-up into the page HTML raised Perplexity citations of that page from 13% to 72% of tracked answers and ChatGPT citations from 14% to 44%, 13 days after launch, while a control page rose 3 points on each. Keep key facts in the page's initial HTML, as covered in our check on <a href="https://www.nakama.in/journal/geo-audit#step-4-is-your-key-saas-content-visible-without-javascript">content visible without JavaScript</a>.</p>
<p>To apply this, <a href="https://www.nakama.in/journal/geo-audit#step-5-which-sources-do-ai-engines-cite-for-my-category">find which sources AI cites for your category</a>, sort them by page type for each engine, and fix the gaps on the pages you control. Our <a href="https://www.nakama.in/journal/answer-engine-optimization">answer engine optimization playbook</a> covers the wider process.</p>
<p>Measure more than once. Ahrefs' October 29, 2026 study found 50% to 83% of citations gone the next day, depending on the engine, with about 75% of those returning within 20 days across all five. See <a href="https://www.nakama.in/journal/track-brand-mentions-in-ai-search">how to track brand mentions in AI search</a> for a repeatable setup.</p>
<p>If you want that map for your own category, a Nakama Growth <a href="https://www.nakama.in/services/ai-visibility-audit">AI visibility audit</a> runs your buyer prompts across AI engines and shows which sources they cite.</p>
<h2 id="faq">Frequently asked questions</h2>
<h3 id="faq-which-sites-does-chatgpt-cite-most">Which sites does ChatGPT cite most?</h3>
<p>Wikipedia leads in broad US query panels and NIH leads in commercial prompt panels. In Ahrefs' November 2026 table, Wikipedia took 10.1% of citations among ChatGPT's top 50 sources. In Peec AI's November 2026 data, NIH appeared in 3.7% of ChatGPT answers. No single site dominates: Surfer found the top 50 domains earned only 6.8% of ChatGPT citations that month.</p>
<h3 id="faq-do-comparison-pages-get-cited">Do comparison pages get cited for "X vs Y" questions?</h3>
<p>Comparison pages do get cited, but primary sources can outrank them. When users compared specific features of two products, SE Visible's November 2026 data showed ChatGPT citing documentation for 21.1% of sources and comparison articles for 10.9%. A comparison page has a better case when it adds testing or judgment that neither vendor's docs contain.</p>
<h3 id="faq-does-chatgpt-cite-pdfs">Does ChatGPT cite PDFs?</h3>
<p>Yes, ChatGPT cited PDFs more often in late 2026, though studies disagree on scale. Airefs measured a rise from 1.17% to 2.43% of ChatGPT citations between October and November 2026. Omniscient Digital measured a rise from 2.2% to 11.1% on B2B prompts between October and December 2026. Check whether PDFs appear for your own prompts before producing more of them.</p>
<h3 id="faq-does-copilot-cite-different-sources">Does Copilot cite different sources than ChatGPT?</h3>
<p>Yes, Microsoft Copilot and ChatGPT have different leading domains in broad US data. In Ahrefs' November 2026 tables, Amazon took 16.1% and Walmart 11.8% of citations among Copilot's top 50 sources. Wikipedia led ChatGPT's table at 10.1%. Copilot also cited little social content in Profound's April to July 2026 data, at about 1 in 29 citations.</p>
<h3 id="faq-does-ai-mode-differ-from-ai-overviews">Does Google AI Mode cite different page types than AI Overviews?</h3>
<p>Google AI Mode and AI Overviews cite similar sources, but AI Mode leans harder on Google's own pages. In Ahrefs' November 2026 tables, google.com held 23.4% of citations among AI Mode's top 50 sources and 8.6% among AI Overviews'. Social content was close in Profound's April to July 2026 data: 15.3% on AI Overviews and 14.4% on AI Mode.</p>
<h3 id="faq-does-freshness-affect-ai-citations">Does content freshness affect which pages get cited?</h3>
<p>Freshness can affect which pages get cited, especially on time-sensitive questions. OpenAI's December 2026 help page lists recency as a ChatGPT search ranking factor and says recent information may carry more weight for queries such as train delays. Google's December 2026 guide says its AI features retrieve relevant, up-to-date pages from the Search index.</p>
<h3 id="faq-ai-citations-in-india">Which sources do AI engines cite in India?</h3>
<p>In India, google.com led ChatGPT and AI Mode citations in October 2026, Wikipedia led Gemini and YouTube led AI Overviews, according to Semrush's AI Visibility Index. Those are domain-level results. The large page-type studies mostly use US prompts, so Indian brands should check the formats cited for their own buyer questions in India.</p>
<h2 id="about-the-author">About the author</h2>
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

const articleLd = {
 "@context": "https://schema.org",
 "@graph": [
  {
   "@type": "Article",
   "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#article",
   "headline": "Which pages do AI engines cite? The most cited sources in ChatGPT and AI search, by page type",
   "description": "The most cited sources in ChatGPT and AI search, by page type. See which formats each engine cites, how the question changes them, and why studies differ.",
   "image": [HERO_PNG, OG_URL],
   "datePublished": PUBLISHED_AT,
   "dateModified": MODIFIED_AT,
   "inLanguage": "en",
   "mainEntityOfPage": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite",
   "url": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite",
   "author": {
    "@type": "Person",
    "@id": "https://www.nakama.in/authors/yash-kumar#person",
    "name": "Yash Kumar",
    "jobTitle": "Co-founder and CEO",
    "url": "https://www.nakama.in/authors/yash-kumar"
   },
   "publisher": {
    "@type": "Organization",
    "@id": "https://www.nakama.in/#organization",
    "name": "Nakama Growth",
    "url": "https://www.nakama.in",
    "logo": {
     "@type": "ImageObject",
     "url": "https://www.nakama.in/brand/icon-512.png"
    }
   }
  },
  {
   "@type": "FAQPage",
   "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq",
   "mainEntity": [
    {
     "@type": "Question",
     "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-which-sites-does-chatgpt-cite-most",
     "url": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-which-sites-does-chatgpt-cite-most",
     "name": "Which sites does ChatGPT cite most?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Wikipedia leads in broad US query panels and NIH leads in commercial prompt panels. In Ahrefs' November 2026 table, Wikipedia took 10.1% of citations among ChatGPT's top 50 sources. In Peec AI's November 2026 data, NIH appeared in 3.7% of ChatGPT answers. No single site dominates: Surfer found the top 50 domains earned only 6.8% of ChatGPT citations that month."
     }
    },
    {
     "@type": "Question",
     "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-do-comparison-pages-get-cited",
     "url": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-do-comparison-pages-get-cited",
     "name": "Do comparison pages get cited for \"X vs Y\" questions?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Comparison pages do get cited, but primary sources can outrank them. When users compared specific features of two products, SE Visible's November 2026 data showed ChatGPT citing documentation for 21.1% of sources and comparison articles for 10.9%. A comparison page has a better case when it adds testing or judgment that neither vendor's docs contain."
     }
    },
    {
     "@type": "Question",
     "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-does-chatgpt-cite-pdfs",
     "url": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-does-chatgpt-cite-pdfs",
     "name": "Does ChatGPT cite PDFs?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, ChatGPT cited PDFs more often in late 2026, though studies disagree on scale. Airefs measured a rise from 1.17% to 2.43% of ChatGPT citations between October and November 2026. Omniscient Digital measured a rise from 2.2% to 11.1% on B2B prompts between October and December 2026. Check whether PDFs appear for your own prompts before producing more of them."
     }
    },
    {
     "@type": "Question",
     "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-does-copilot-cite-different-sources",
     "url": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-does-copilot-cite-different-sources",
     "name": "Does Copilot cite different sources than ChatGPT?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes, Microsoft Copilot and ChatGPT have different leading domains in broad US data. In Ahrefs' November 2026 tables, Amazon took 16.1% and Walmart 11.8% of citations among Copilot's top 50 sources. Wikipedia led ChatGPT's table at 10.1%. Copilot also cited little social content in Profound's April to July 2026 data, at about 1 in 29 citations."
     }
    },
    {
     "@type": "Question",
     "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-does-ai-mode-differ-from-ai-overviews",
     "url": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-does-ai-mode-differ-from-ai-overviews",
     "name": "Does Google AI Mode cite different page types than AI Overviews?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Google AI Mode and AI Overviews cite similar sources, but AI Mode leans harder on Google's own pages. In Ahrefs' November 2026 tables, google.com held 23.4% of citations among AI Mode's top 50 sources and 8.6% among AI Overviews'. Social content was close in Profound's April to July 2026 data: 15.3% on AI Overviews and 14.4% on AI Mode."
     }
    },
    {
     "@type": "Question",
     "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-does-freshness-affect-ai-citations",
     "url": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-does-freshness-affect-ai-citations",
     "name": "Does content freshness affect which pages get cited?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "Freshness can affect which pages get cited, especially on time-sensitive questions. OpenAI's December 2026 help page lists recency as a ChatGPT search ranking factor and says recent information may carry more weight for queries such as train delays. Google's December 2026 guide says its AI features retrieve relevant, up-to-date pages from the Search index."
     }
    },
    {
     "@type": "Question",
     "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-ai-citations-in-india",
     "url": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#faq-ai-citations-in-india",
     "name": "Which sources do AI engines cite in India?",
     "acceptedAnswer": {
      "@type": "Answer",
      "text": "In India, google.com led ChatGPT and AI Mode citations in October 2026, Wikipedia led Gemini and YouTube led AI Overviews, according to Semrush's AI Visibility Index. Those are domain-level results. The large page-type studies mostly use US prompts, so Indian brands should check the formats cited for their own buyer questions in India."
     }
    }
   ]
  },
  {
   "@type": "BreadcrumbList",
   "@id": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite#breadcrumb",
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
     "name": "Which Pages AI Engines Cite",
     "item": "https://www.nakama.in/journal/which-pages-do-ai-engines-cite"
    }
   ]
  }
 ]
};

export const whichPagesDoAiEnginesCiteArticle: Article = {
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
 /** PREVIEW false: listed in the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 nofollow: PREVIEW,
 nextSlug: 'review-sites-cited-by-chatgpt',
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
