import type {Article} from './articles';
import {journalCta, stripJournalCta} from './cta';
import styles from './agentic-search-optimization.module.css';

/**
 * Ship time. ISO 8601 with +05:30, rounded to the minute.
 * PUBLISHED_AT and MODIFIED_AT feed datePublished, dateModified, og/article times,
 * the visible "Updated ..." line and the sitemap lastmod via `date`.
 *
 * PREVIEW false: robots index,follow. The note is in the sitemap, llms.txt,
 * llms-full.txt, RSS, the resources index and the author index.
 */
const PUBLISHED_AT = '2026-12-01T04:28:00+05:30';
const MODIFIED_AT = '2026-12-01T04:28:00+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const modifiedDate = shortDate(MODIFIED_AT);

const SLUG = 'agentic-search-optimization';
const H1 = 'Agentic Search Optimization: How to Get AI Agents to Pick You';
const META_TITLE = 'Agentic Search Optimization: A 2026 Guide | Nakama Growth';
const DESCRIPTION = 'Agentic search optimization helps AI agents find, trust and choose your brand. Our AI agent optimization guide covers ChatGPT, Perplexity Comet and AI Mode.';
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const AUTHOR_URL = 'https://www.nakama.in/authors/asmit-choudhary';
const HERO_ALT = 'Nakama Growth journal cover: How to get AI agents to pick you. A shortlist card where an AI agent picks your page and clicks Start trial.';
const CHECKS_ALT = 'The Agent Shortlist Model from Nakama Growth: an AI agent checks Reach, Match, Verify and Act in order, and a brand that fails any check is passed over.';
const LAYERS_ALT = 'Agentic search optimization sits on top of SEO, AEO and GEO: from a person scanning search results, to an answer engine, to an AI model, to an AI agent that makes the shortlist and chooses.';

const fig = (file: string, alt: string, width: number, height: number, eager = false) =>
 `<figure><picture><source type="image/webp" srcset="/journal/${SLUG}/${file}.webp 1x, /journal/${SLUG}/${file}@2x.webp 2x"><img src="/journal/${SLUG}/${file}.png" srcset="/journal/${SLUG}/${file}.png 1x, /journal/${SLUG}/${file}@2x.png 2x" alt="${alt}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></picture></figure>`;

const ctaInline = journalCta({
 variant: 'inline',
 id: 'agentic-search-optimization-1',
 headline: 'Want to know where agents drop your brand?',
 sub: "Tell us your category and the questions your buyers ask. We'll show you where you lose agents across Reach, Match, Verify and Act, and what to fix first.",
 buttonHref: 'https://www.nakama.in/pricing#quote',
});

const ctaBand = `<aside class="j-cta j-cta--band" aria-labelledby="cta-agentic-search-optimization-band-t"><div class="j-cta-copy"><p class="j-cta-eyebrow"><i aria-hidden="true"></i>Next step</p><p class="j-cta-title" id="cta-agentic-search-optimization-band-t">Find out where AI agents drop your brand</p><p class="j-cta-sub">Tell us your category and buyers. We'll test Reach, Match, Verify and Act and come back with a plan and a price.</p><ol class="j-cta-steps"><li>Share the basics</li><li><span class="j-cta-nw">15-minute</span> call</li><li>Written plan</li></ol></div><div class="j-cta-actions"><a class="j-cta-btn" id="cta-agentic-search-optimization-band-go" href="https://www.nakama.in/pricing#quote">Get a quote</a><button type="button" class="nkf-btn" aria-haspopup="dialog">Book a call</button></div></aside>`;

const authorBox = `<div class="author-box" id="asmit-choudhary"><img src="/authors/asmit-choudhary-nakama-ai-geo.webp" srcset="/authors/asmit-choudhary-nakama-ai-geo.webp 400w, /authors/asmit-choudhary-nakama-ai-geo-800.webp 800w" sizes="96px" alt="Asmit Choudhary, AI &amp; GEO Strategist at Nakama Growth" width="96" height="96" loading="lazy" decoding="async"><div class="author-box-text"><p><a href="${AUTHOR_URL}" rel="author">Asmit Choudhary</a> is an AI and GEO Strategist at Nakama Growth, based in India. He owns brand strategy end to end, shaping how a brand looks and sounds from the core and making every piece across AEO, GEO, Reddit and SEO clear, consistent and ready for AI answers from tools like ChatGPT, Perplexity and Google AI Overviews.</p></div></div>`;

const INNER = `<p><strong>Agentic search optimization (ASO) is the work of making your brand easy for AI agents to find, check and choose when they research, compare and act for a buyer.</strong> Agentic search means an AI agent runs the searches, reads the pages, compares the options and may take the next step, such as starting a trial or booking a demo. AI agent optimization is the same job under another name. The agents doing this work changed in 2026: OpenAI retired ChatGPT agent and Atlas, and its cloud browser now does that job.</p>
<p>In one line: GEO gets your brand cited in an AI answer, and agentic search optimization gets it picked when an agent is choosing for someone.</p>
<p>This guide is for SaaS, tech and AI companies whose buyers now hand vendor research to an agent. It is not about building or tuning your own AI agent, and it is not agentic SEO, where agents do SEO work for you.</p>
<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page <span>12 sections</span></p><ol><li><a href="#what-is-agentic-search-optimization">What is agentic search optimization?</a></li><li><a href="#how-is-agentic-search-optimization-different-from-geo-and-aeo">How is agentic search optimization different from GEO and AEO?</a></li><li><a href="#is-agentic-seo-the-same-as-agentic-search-optimization">Is agentic SEO the same as agentic search optimization?</a></li><li><a href="#how-do-ai-agents-decide-which-brand-to-pick">How do AI agents decide which brand to pick?</a></li><li><a href="#which-ai-agents-act-on-websites-today">Which AI agents act on websites today?</a></li><li><a href="#how-do-you-optimize-your-website-for-ai-agents">How do you optimize your website for AI agents?</a></li><li><a href="#does-mcp-help-agentic-engine-optimization">Does MCP help agentic engine optimization?</a></li><li><a href="#how-does-agentic-commerce-change-product-discovery">How does agentic commerce change product discovery?</a></li><li><a href="#which-ai-agent-optimization-myths-can-you-skip">Which AI agent optimization myths can you skip?</a></li><li><a href="#how-do-you-measure-agentic-search-optimization">How do you measure agentic search optimization?</a></li><li><a href="#faqs">FAQs</a></li><li><a href="#ready-to-get-picked">Ready to get picked?</a></li></ol></nav>
<blockquote><p><strong>How we checked</strong></p><p style="margin-top:14px"><strong>Checked on:</strong> 1 Dec 2026.</p><p style="margin-top:14px"><strong>Outside research first:</strong> we read the pages that Google AI Overviews, Google AI Mode and ChatGPT cited for agentic search optimization questions, plus the top-ranking guides from Surfer, Similarweb, First Page Sage, Semrush, Vercel and others, to see how the topic is explained and where it falls short.</p><p style="margin-top:14px"><strong>Primary sources:</strong> every claim about how an agent, crawler or protocol works links to the platform's own documentation (OpenAI, Google, Chrome for Developers, Perplexity and Anthropic), a named study or named press coverage.</p><p style="margin-top:14px"><strong>Questions answered:</strong> the FAQs follow what buyers type into Google and ask AI engines about agentic search optimization.</p></blockquote>
<h2 id="what-is-agentic-search-optimization">What is agentic search optimization?</h2>
<p>Agentic search optimization is the practice of preparing your site, facts and reputation so an AI agent acting for a buyer can reach your pages, understand what you sell, confirm it elsewhere and complete the next step. At Nakama Growth, we treat it as the full loop from research to action, not only the answer an AI writes.</p>
<p>Agents do three jobs on your site. They <strong>retrieve</strong> information, often by splitting one request into several searches. They <strong>evaluate</strong> what they find against the buyer's brief and check it against other sources. Then they <strong>act</strong>: they open a pricing page, fill a form, start a trial or hand the final step back to the person.</p>
<p>GEO and AEO cover the first job well. If you need the basics, start with our guide to <a href="https://www.nakama.in/journal/answer-engine-optimization">answer engine optimization</a>, see how our <a href="https://www.nakama.in/services/geo">GEO service</a> earns citations, or read the plain definition in our <a href="https://www.nakama.in/journal/ai-search-optimization">AI search optimization guide</a>. ASO adds the second and third jobs, which is where an agent decides whether your brand makes the shortlist.</p>
<h2 id="how-is-agentic-search-optimization-different-from-geo-and-aeo">How is agentic search optimization different from GEO and AEO?</h2>
<p>Agentic search optimization builds on GEO and AEO rather than replacing them. AEO gets you quoted as the direct answer, GEO gets you cited inside AI-generated responses, and ASO makes sure an agent can verify and act on what it finds. The audience shifts from a person reading an answer to software making a choice.</p>
<div class="article-table"><table><thead><tr><th scope="col"></th><th scope="col">SEO</th><th scope="col">AEO</th><th scope="col">GEO</th><th scope="col">Agentic search optimization</th></tr></thead><tbody><tr><td>Who reads your page</td><td>A person scanning search results</td><td>An answer engine picking one answer</td><td>An AI model writing a response</td><td>An AI agent working through a task</td></tr><tr><td>Goal</td><td>Rank and earn the click</td><td>Be the quoted answer</td><td>Be cited or named in the answer</td><td>Make the shortlist and get chosen</td></tr><tr><td>Unit of success</td><td>Position and clicks</td><td>The answer box</td><td>Citations and mentions</td><td>Inclusion in the agent's shortlist, and a finished next step</td></tr><tr><td>What you change</td><td>Keywords, links, technical health</td><td>Direct answers, question headings</td><td>Entity clarity, cited sources, off-site mentions</td><td>Access, fit facts, consistency across sources, finishable actions</td></tr><tr><td>How you measure</td><td>Rankings, organic traffic</td><td>Answer presence</td><td>Mention and citation rate by engine</td><td>Agent visits in logs, task tests, recommendation rate</td></tr></tbody></table></div>
<p>The layers stack. An agent that can't find you in retrieval never reaches your pricing page, so GEO and AEO stay the foundation. Our comparison of <a href="https://www.nakama.in/journal/aeo-vs-seo-vs-geo">AEO vs SEO vs GEO</a> covers the first three columns in depth.</p>
{{FIG_LAYERS}}
<h2 id="is-agentic-seo-the-same-as-agentic-search-optimization">Is agentic SEO the same as agentic search optimization?</h2>
<p>No. Agentic SEO means using AI agents to do SEO work, such as audits, keyword research or content briefs. Agentic search optimization means making your brand usable and choosable by agents that act for buyers. The names are close, and AI search results often blend them, but they are different jobs with different owners.</p>
<p>If a vendor pitches you "agentic SEO", ask which one they mean. One saves your team time. The other decides whether an agent recommends you.</p>
<h2 id="how-do-ai-agents-decide-which-brand-to-pick">How do AI agents decide which brand to pick?</h2>
<p>Agents pick the option that best fits the buyer's stated needs among the candidates they can find and verify. That is why AI agent optimization depends on clear fit facts and consistent proof, not only ranking. An agent can pass over a well-known brand if it can't confirm that the brand meets a hard requirement.</p>
<p>First Page Sage, a GEO agency, ran a <a href="https://firstpagesage.com/seo-blog/agentic-search-optimization-aso-explanation-framework/">study of AI agents</a> that logged 2,417 delegated tasks across major AI agents. It reports that agents chose the top-ranked option 44.6% of the time and an option ranked fourth or lower in 38.2% of tasks, because that option better matched the user's requirements.</p>
<p>Google describes a related behavior on its side: AI Overviews and AI Mode may use a <a href="https://developers.google.com/search/docs/appearance/ai-features">"query fan-out" technique</a>, issuing several related searches to build one response.</p>
<p>So you can't rely on being first. You need to be the clearest match.</p>
<h3 id="four-checks-an-agent-runs-before-it-picks-you">Four checks an agent runs before it picks you</h3>
<p>At Nakama Growth, we audit SaaS sites against four checks an agent runs before it picks a brand. We call it the Agent Shortlist Model: Reach, Match, Verify, Act. A brand that fails any gate gives the agent a reason to move on, and each gate maps to pages you control.</p>
{{FIG_CHECKS}}
<div class="article-table"><table><thead><tr><th scope="col">Gate</th><th scope="col">What the agent asks</th><th scope="col">Where SaaS brands fail</th><th scope="col">What to fix first</th><th scope="col">How to test it</th></tr></thead><tbody><tr><td>1. Reach</td><td>Can I fetch and read this site?</td><td>Firewall blocks, content that only loads with JavaScript, gated pricing</td><td>Crawler access, server-rendered HTML</td><td>Load the page with JavaScript off, and check your logs for OAI-SearchBot and PerplexityBot</td></tr><tr><td>2. Match</td><td>Does this product meet the brief?</td><td>Vague "for teams of all sizes" copy, no limits, no integrations list</td><td>Best-fit and not-a-fit pages, plan limits, integrations, regions</td><td>Give an agent a brief with one hard requirement and see whether it can confirm you meet it</td></tr><tr><td>3. Verify</td><td>Do other sources agree?</td><td>Different prices or plan names on G2, docs and the site</td><td>One set of facts everywhere, earned third-party mentions</td><td>Compare your plan names and prices on the site, docs and G2</td></tr><tr><td>4. Act</td><td>Can I finish the next step?</td><td>Unlabeled forms, demo-only pricing, pop-ups over the form</td><td>Public pricing, labeled forms, a clear trial or demo path</td><td>Run the trial or demo path in ChatGPT's <a href="https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt">cloud browser</a> and note where it stops or asks you to confirm</td></tr></tbody></table></div>
<p>Match is where vague copy hurts most. A claim an agent can't test, like "for teams of all sizes", gives it nothing to check against a hard requirement, so it moves to a brand that states the limit. The Reach test follows the crawler findings in step 2 below, and the Match test mirrors First Page Sage's finding that agents often pick a lower-ranked option that fits the brief better.</p>
<h2 id="which-ai-agents-act-on-websites-today">Which AI agents act on websites today?</h2>
<p>The agents that browse and act for buyers today include ChatGPT Work with its cloud browser, Perplexity's Comet browser and Google's agentic features in Search and AI Mode. Earlier products have already been retired, so check which agent you are testing against before you build anything around it.</p>
<ul><li><strong>ChatGPT Work and its cloud browser.</strong> OpenAI's <a href="https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt">cloud browser</a> runs on a separate computer in the cloud, reads pages, clicks buttons and fills forms on supported sites, and pauses when it needs sign-in or confirmation. OpenAI also notes that a site may block automated access, so some tasks end with the person finishing the last step.</li><li><strong>ChatGPT agent and ChatGPT Atlas (retired).</strong> ChatGPT agent was OpenAI's earlier agent mode, and OpenAI's help page now says <a href="https://help.openai.com/en/articles/11752874-chatgpt-agent">ChatGPT agent is no longer available</a>. Atlas was OpenAI's ChatGPT browser (not Pepper's Atlas product), and OpenAI <a href="https://techcrunch.com/2026/07/09/openai-is-shutting-down-atlas-but-its-ai-browser-ambitions-are-still-growing/">shut it down in 2026</a> and moved its browsing features into the ChatGPT desktop app and a Chrome extension.</li><li><strong>Perplexity Comet.</strong> Comet is Perplexity's AI browser, and Perplexity says its assistant can <a href="https://www.perplexity.ai/help-center/comet/en/articles/11732243-advice-and-use-cases">click, type and fill forms for you under supervision</a>; it has been <a href="https://techcrunch.com/2025/10/02/perplexitys-comet-ai-browser-now-free-max-users-get-new-background-assistant/">free for everyone since October 2025</a>. Perplexity's <a href="https://docs.perplexity.ai/docs/resources/perplexity-crawlers">crawler docs</a> list PerplexityBot and Perplexity-User but no separate user agent for Comet, so you can't count its visits by user agent. How Perplexity chooses and cites sources is covered in our <a href="https://www.nakama.in/journal/perplexity-seo">Perplexity SEO guide</a>.</li><li><strong>Google AI Mode.</strong> AI Mode can find restaurant tables across booking platforms, and by April 2026 Google had <a href="https://blog.google/products-and-platforms/products/search/summer-travel-tips-google-search-ai/">expanded that beyond the US</a> to markets including India, the UK, Canada and Australia. Its <a href="https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/">agentic checkout</a> can buy a tracked item from an eligible US merchant with Google Pay, only after the shopper confirms. A separate direct checkout, powered by UCP, lets shoppers buy from eligible retailers inside AI Mode; it started in the US and <a href="https://blog.google/intl/en-ca/products/explore-get-answers/a-new-way-to-shop-introducing-a-more-intuitive-agentic-shopping-experience-for-consumers-and-retailers-in-canada/">began rolling out to Canadian shoppers in November 2026</a>.</li></ul>
<p>ChatGPT also lets businesses set up their own branded agents, a separate topic we cover in our <a href="https://www.nakama.in/journal/chatgpt-business-hub">ChatGPT Business Hub guide</a>.</p>
<h2 id="how-do-you-optimize-your-website-for-ai-agents">How do you optimize your website for AI agents?</h2>
<p>To optimize your website for AI agents, let them in, give them the facts in plain HTML, make every control readable, state who you are and are not a fit for, keep those facts consistent everywhere, and make the next step finishable. A fix at step six won't help if an agent fails at step one.</p>
<p>This is how to optimize for agentic search on a SaaS site, step by step.</p>
<h3 id="1-let-the-right-agents-in">1. Let the right agents in</h3>
<p>Check robots.txt, your CDN and your firewall together. OpenAI's <a href="https://developers.openai.com/api/docs/bots">crawler documentation</a> says sites that opt out of OAI-SearchBot "will not be shown in ChatGPT search answers", while GPTBot is for model training and is a separate decision.</p>
<p><a href="https://docs.perplexity.ai/docs/resources/perplexity-crawlers">Perplexity's crawler docs</a> recommend allowing PerplexityBot and its published IP ranges, and give firewall rules for doing that. They also note that Cloudflare's Bot Fight Mode can still challenge their bots, even with an allow rule in place.</p>
<p>A bot-protection setting can block these crawlers even when robots.txt allows them. For ChatGPT's cloud browser, OpenAI publishes <a href="https://developers.openai.com/commerce/agent-access">allowlist steps</a> and says Akamai, Cloudflare, HUMAN and Vercel recognize it automatically. Our <a href="https://www.nakama.in/journal/geo-audit">GEO audit</a> walks through how to audit AI crawler access.</p>
<h3 id="2-put-the-facts-in-server-rendered-html">2. Put the facts in server-rendered HTML</h3>
<p>Your pricing, plans, limits and integrations need to be in the HTML the server sends. A 2024 <a href="https://vercel.com/blog/the-rise-of-the-ai-crawler">crawler study by Vercel and MERJ</a> found that none of the major AI crawlers it measured rendered JavaScript, including OAI-SearchBot, ChatGPT-User and PerplexityBot. Gemini was the exception because it uses Google's infrastructure. If a plan table only appears after a script runs, many agents never see it.</p>
<h3 id="3-make-every-button-link-and-field-readable">3. Make every button, link and field readable</h3>
<p>Agents read the accessibility layer of your page, not only the pixels. Google's guide to <a href="https://web.dev/articles/ai-agent-site-ux">agent-friendly websites</a> says agents view a site through screenshots, raw HTML and the accessibility tree. It advises real &lt;button&gt; and &lt;a&gt; elements, &lt;label for&gt; on every input, no transparent overlays and a stable layout. Google Search Central <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">describes browser agents</a> the same way: analyzing screenshots, inspecting the DOM structure and interpreting the accessibility tree.</p>
<p>While Atlas was live, OpenAI also told developers that its agent <a href="https://web.archive.org/web/20261004224023/https:/help.openai.com/en/articles/12627856-publishers-and-developers-faq">used ARIA roles and labels</a> to understand buttons, menus and forms.</p>
<h3 id="4-publish-fit-facts-best-fit-and-not-a-fit-pages">4. Publish fit facts: best-fit and not-a-fit pages</h3>
<p>This step wins the Match gate. Create pages that say plainly who your product is for and who it isn't for, with the facts an agent needs to clear a hard requirement. Pair them with your use-case, integration and industry pages, and link them from pricing.</p>
<p><strong>Best-fit / not-a-fit page template for SaaS</strong></p>
<div class="article-table"><table><thead><tr><th scope="col">Block</th><th scope="col">What to write</th><th scope="col">Example line (illustrative)</th></tr></thead><tbody><tr><td>Headline</td><td>"[Product] for [buyer or use case]"</td><td>"[Product] for remote HR teams"</td></tr><tr><td>Best fit when</td><td>3 to 5 conditions, each testable</td><td>"You have 50 to 2,000 employees and use Slack or Microsoft Teams"</td></tr><tr><td>Not a fit when</td><td>2 to 4 honest exclusions</td><td>"You need on-premise hosting"</td></tr><tr><td>Hard facts</td><td>Plan names, starting price, seat or usage limits, regions, data residency, compliance (SOC 2, ISO 27001, GDPR) as applicable</td><td>"Starter: $X per seat per month, billed annually"</td></tr><tr><td>Integrations</td><td>Named tools, with links to docs</td><td>"Native: Slack, Teams, Okta"</td></tr><tr><td>Proof</td><td>Named customers, reviews and case studies you can link</td><td>"Read the [customer] case study"</td></tr><tr><td>Alternatives</td><td>A fair comparison with one or two alternatives</td><td>"Choose [alternative] if you need..."</td></tr><tr><td>Next step</td><td>Trial, demo or pricing link, with a labeled form</td><td>"Start a 14-day trial"</td></tr></tbody></table></div>
<p>Keep every number on this page in sync with your pricing page, docs and review profiles. An agent that finds two different prices has a reason to drop you.</p>
<h3 id="5-keep-one-set-of-facts-everywhere">5. Keep one set of facts everywhere</h3>
<p>Agents check your claims against other sources before they repeat them. Make your product name, category, plans, prices and integrations read the same on your site, docs, G2 or Capterra profile, LinkedIn and partner listings. Then earn mentions on the pages agents already read for your category, such as comparison articles and review sites. Our <a href="https://www.nakama.in/services/geo">GEO services</a> do this off-site work, and our <a href="https://www.nakama.in/services/aeo">AEO services</a> build the answer-first pages on your own site.</p>
<h3 id="6-use-structured-data-that-matches-the-page">6. Use structured data that matches the page</h3>
<p>Structured data helps machines read your page, but it has to match what people see. Google's guidance says to make sure your <a href="https://developers.google.com/search/docs/appearance/ai-features">structured data matches the visible text</a>. For a SaaS product, Google's <a href="https://developers.google.com/search/docs/appearance/structured-data/software-app">SoftwareApplication documentation</a> requires a name, an offer price (0 if free) and a rating or review for the rich result. Only mark up ratings that are real and shown on the page.</p>
<h3 id="7-make-the-next-step-finishable">7. Make the next step finishable</h3>
<p>Publish real prices where you can, label every form field, keep the demo or trial path short and don't hide the form behind a pop-up. Agents ask the person to confirm consequential actions, so the goal isn't to remove the human. It's to make sure the agent reaches the confirmation step instead of giving up.</p>
<p><strong>AI agent readiness checklist</strong></p>
<ul class="${styles.checklist}"><li><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.2 8.3 6.2 11.2 12.8 4.6"/></svg>OAI-SearchBot and PerplexityBot allowed in robots.txt and through the CDN or firewall</li><li><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.2 8.3 6.2 11.2 12.8 4.6"/></svg>Pricing, plans, limits and integrations in server-rendered HTML</li><li><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.2 8.3 6.2 11.2 12.8 4.6"/></svg>Real buttons, links and labeled form fields; no overlays on key actions</li><li><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.2 8.3 6.2 11.2 12.8 4.6"/></svg>Best-fit and not-a-fit pages for your main use cases and industries</li><li><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.2 8.3 6.2 11.2 12.8 4.6"/></svg>The same facts on your site, docs and review profiles</li><li><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.2 8.3 6.2 11.2 12.8 4.6"/></svg>Structured data that matches visible text, with real ratings only</li><li><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.2 8.3 6.2 11.2 12.8 4.6"/></svg>A short, labeled trial, demo or quote path</li><li><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3.2 8.3 6.2 11.2 12.8 4.6"/></svg>A monthly agent task test (see measurement below)</li></ul>
{{CTA_INLINE}}
<h2 id="does-mcp-help-agentic-engine-optimization">Does MCP help agentic engine optimization?</h2>
<p>MCP helps agentic engine optimization only if your product has something an agent can usefully call, such as a search, a quote or an account action. It isn't a ranking signal for Google or a shortcut to AI citations. For most SaaS marketing sites, the steps above come first, and MCP or WebMCP is an optional extra.</p>
<p>Addy Osmani, a director at Google Cloud AI, uses the term <a href="https://addyosmani.com/blog/agentic-engine-optimization/">agentic engine optimization</a> for making docs usable by AI coding agents, and that is where MCP matters most.</p>
<p>The Model Context Protocol is the open standard <a href="https://www.anthropic.com/news/model-context-protocol">Anthropic introduced</a> to connect AI assistants to tools and data. Anthropic later <a href="https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation">donated it to the Agentic AI Foundation</a> under the Linux Foundation, and at that time reported adoption by ChatGPT, Cursor, Gemini, Microsoft Copilot and Visual Studio Code. An MCP server lets an agent use your product directly instead of clicking through your interface.</p>
<p><a href="https://developer.chrome.com/docs/ai/webmcp">WebMCP</a> is a proposed web standard that lets a page declare tools, such as checkout or a filtered search, so an agent can call them instead of guessing. Chrome offers it as an origin trial from Chrome 149, and Chrome's own notes say it's mainly designed for browsing with a human in the loop. Chrome's <a href="https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring">Lighthouse Agentic Browsing category</a> is also experimental. It checks the accessibility tree, layout stability, llms.txt and WebMCP tools, and gives a pass ratio rather than a score.</p>
<p>So does MCP help SEO? Not directly. Its value is making your product usable by agents once they have chosen you.</p>
<h2 id="how-does-agentic-commerce-change-product-discovery">How does agentic commerce change product discovery?</h2>
<p>Agentic commerce moves product discovery into the agent's answer and, on some platforms, lets the agent start the purchase. For retailers, the product feed and structured product data now decide what an agent can compare. For SaaS, the same lesson applies to pricing and plan pages: facts an agent can't read don't get compared.</p>
<ul><li><strong>Google.</strong> On top of agentic checkout in AI Mode, Google launched the <a href="https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/">Universal Commerce Protocol</a> (UCP), an open standard for agentic commerce built with Shopify, Etsy, Wayfair, Target and Walmart. Google also announced new Merchant Center attributes for conversational discovery, such as answers to common product questions. Merchants start from their Merchant Center feed and can join the <a href="https://developers.google.com/merchant/ucp">UCP waitlist</a>.</li><li><strong>OpenAI.</strong> In March 2026 OpenAI said the first version of Instant Checkout didn't offer the flexibility it wanted, so it is <a href="https://openai.com/index/powering-product-discovery-in-chatgpt/">letting merchants use their own checkout</a> and focusing on product discovery through Agentic Commerce Protocol (ACP) feeds. Its <a href="https://developers.openai.com/commerce/specs/file-upload/products">product feed spec</a> requires fields such as title, description, URL, brand, price and availability for every item.</li></ul>
<p>That makes product feed optimization part of AI agent optimization for any brand that sells physical products. If that's you, our page on <a href="https://www.nakama.in/industries/ecommerce">GEO for ecommerce brands</a> covers how we approach it.</p>
<h2 id="which-ai-agent-optimization-myths-can-you-skip">Which AI agent optimization myths can you skip?</h2>
<p>Skip three common myths: that Google needs an llms.txt file, that a robots.txt rule controls every agent visit, and that schema alone gets you picked. Each has a grain of truth, which is why they spread. None of them replaces readable pages, clear fit facts and consistent proof.</p>
<h3 id="myth-1-you-need-llms-txt-for-google">Myth 1: you need llms.txt for Google</h3>
<p>Google Search Central says you don't need new machine-readable files, AI text files or Markdown to appear in Google Search, including AI Overviews and AI Mode, <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">"as Google Search itself doesn't use them"</a>. It adds that keeping one for other services won't help or harm your Google visibility.</p>
<p>That isn't the whole story. <a href="https://llmstxt.org/">llms.txt</a> is a proposal, not an official standard, and it's used most for developer documentation that coding agents read. Chrome's experimental Lighthouse audit checks for one. In <a href="https://vercel.com/kb/guide/make-your-site-readable-by-ai-agents">Vercel's study of 1,033 agent runs</a>, adding llms.txt, JSON-LD, sitemaps and Markdown mirrors did not change whether the tested agents could retrieve an answer that was already in server-rendered HTML.</p>
<p><strong>Nakama Growth's view:</strong> an llms.txt file is cheap and fine to keep, especially for docs. Don't expect it to move Google, and don't treat it as a fix for pages agents can't read. See <a href="https://www.nakama.in/journal/llms-txt">what the file does, and what it will not</a>.</p>
<h3 id="myth-2-robots-txt-controls-every-agent-visit">Myth 2: robots.txt controls every agent visit</h3>
<p>robots.txt controls crawlers, not every user-triggered fetch. OpenAI says ChatGPT-User fetches pages for user actions and, because those are initiated by a user, <a href="https://developers.openai.com/api/docs/bots">"robots.txt rules may not apply"</a>. Perplexity says Perplexity-User "generally ignores robots.txt rules" for the same reason. Use robots.txt for search crawlers and training opt-outs, and use access controls for anything that must stay private.</p>
<h3 id="myth-3-schema-alone-gets-you-picked">Myth 3: schema alone gets you picked</h3>
<p>Google says there's <a href="https://developers.google.com/search/docs/appearance/ai-features">no special schema.org structured data</a> you need to add for AI features. Structured data helps when it accurately describes what the page shows, and it can earn rich results, but an agent still has to match your product to the brief and verify your claims elsewhere. Schema supports fit facts. It doesn't replace them.</p>
<h2 id="how-do-you-measure-agentic-search-optimization">How do you measure agentic search optimization?</h2>
<p>Measure agent readiness with four signals: agent and crawler visits in your server logs, AI referral traffic in analytics, how often AI engines name and recommend you for buyer prompts, and repeated task tests. No engine reports when an agent shortlists or rejects you, so treat every number as directional and track trends.</p>
<ol><li><strong>Server logs by user agent.</strong> Track OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot and Perplexity-User visits to pricing, docs and fit pages. Rising visits to those pages show agent readiness work is being seen. Some agents don't announce themselves with a distinct user agent, so logs undercount.</li><li><strong>AI referrals in analytics.</strong> ChatGPT adds <a href="https://web.archive.org/web/20261004224023/https:/help.openai.com/en/articles/12627856-publishers-and-developers-faq">utm_source=chatgpt.com</a> to referral links. Google now points site owners to the <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">Generative AI performance report</a> in Search Console to see how pages perform in AI Overviews and AI Mode.</li><li><strong>Recommendation rate on buyer prompts.</strong> Write 20 or more prompts a real buyer would give an agent, such as "shortlist three tools for X under $Y with a Slack integration". Run each prompt several times per engine, because answers change from run to run, and report each result as a count of runs, in the form "named in X of Y runs". Track mentioned, recommended and cited as separate numbers. Our guide to <a href="https://www.nakama.in/journal/how-to-rank-in-chatgpt">ranking in ChatGPT</a> explains the prompt work, and the same approach applies to <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews">Google AI Overviews</a>.</li><li><strong>Monthly task tests.</strong> Give an agent a real buyer brief and watch where it stops: a blocked page, a missing price, an unlabeled form. Each stop is a fix for your backlog.</li></ol>
<p>Expect technical fixes, like access and server rendering, to show up in logs within weeks. Changes in recommendation rate take longer because they depend on off-site proof as well.</p>
<h2 id="faqs">FAQs</h2>
<h3 id="what-is-agentic-search-optimization-in-simple-terms">What is agentic search optimization in simple terms?</h3>
<p>Agentic search optimization means making your brand easy for AI agents to find, understand, check and choose when they shop or research for someone. Instead of only trying to appear in an AI answer, you make sure an agent can read your facts, trust them and complete the next step, such as starting a trial.</p>
<h3 id="is-agentic-search-optimization-replacing-geo">Is agentic search optimization replacing GEO?</h3>
<p>No. Agentic search optimization builds on GEO. An agent still has to find your brand during retrieval, which is the job GEO and AEO already do. It adds the later steps: matching your product to the brief, verifying your claims and finishing an action.</p>
<h3 id="what-is-ai-agent-optimization">What is AI agent optimization?</h3>
<p>AI agent optimization usually means the same thing as agentic search optimization: preparing your site and facts so AI agents can use and choose your brand. The phrase is also used for tuning the performance of an AI agent you build yourself, which is a different job.</p>
<h3 id="can-chatgpt-read-pages-built-with-javascript">Can ChatGPT read pages built with JavaScript?</h3>
<p>Often not. A 2024 Vercel and MERJ crawler study found that OpenAI's crawlers, including OAI-SearchBot and ChatGPT-User, did not render JavaScript. Put pricing, plans and key facts in the HTML your server sends so every agent can read them.</p>
<h3 id="should-i-block-or-allow-ai-agents-in-robots-txt">Should I block or allow AI agents in robots.txt?</h3>
<p>Allow the search crawlers you want to appear in, such as OAI-SearchBot and PerplexityBot. Blocking GPTBot only opts you out of OpenAI model training. User-triggered fetchers like ChatGPT-User and Perplexity-User may not follow robots.txt, so protect private pages with access controls instead.</p>
<h3 id="do-i-need-an-llms-txt-file-for-agentic-search-optimization">Do I need an llms.txt file for agentic search optimization?</h3>
<p>No. Google Search says it doesn't use llms.txt. The file can still help agents that read documentation, and Chrome's experimental Lighthouse audit checks for it, so it's fine to keep one. For AI agents, readable pages and clear fit facts matter far more.</p>
<h3 id="how-do-i-let-ai-agents-past-my-firewall">How do I let AI agents past my firewall?</h3>
<p>Allow the crawlers you want, such as OAI-SearchBot and PerplexityBot, in robots.txt and in your CDN or firewall. For ChatGPT's cloud browser, OpenAI publishes allowlist steps and says Akamai, Cloudflare, HUMAN and Vercel recognize it automatically. Perplexity notes that Cloudflare's Bot Fight Mode can still challenge its bots. Keep page-level access controls on anything private.</p>
<h3 id="how-long-does-agentic-search-optimization-take-to-show-results">How long does agentic search optimization take to show results?</h3>
<p>Access and rendering fixes are the quickest to confirm, because you can see agents reach the page in your server logs. Recommendation rate moves more slowly because it depends on consistent facts and third-party mentions. Measure monthly and judge trends over a quarter, not week to week.</p>
<h2 id="ready-to-get-picked">Ready to get picked?</h2>
{{CTA_BAND}}
<p>Not sure yet? Start with an <a href="https://www.nakama.in/services/ai-visibility-audit">AI visibility audit</a>.</p>
<h2 id="about-the-author">About the author</h2>
{{AUTHOR}}`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${H1}</li></ol></nav>
<h1 id="agentic-search-optimization-how-to-get-ai-agents-to-pick-you">${H1}</h1>
<p>Updated ${modifiedDate}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Asmit Choudhary</a>, AI &amp; GEO Strategist, Nakama Growth</p>
${fig(`${SLUG}-hero`, HERO_ALT, 1600, 900, true)}
${INNER.replace('{{FIG_CHECKS}}', fig(`${SLUG}-four-checks`, CHECKS_ALT, 1600, 790)).replace('{{FIG_LAYERS}}', fig(`${SLUG}-layers`, LAYERS_ALT, 1600, 1370)).replace('{{CTA_INLINE}}', ctaInline).replace('{{CTA_BAND}}', ctaBand).replace('{{AUTHOR}}', authorBox)}`;

if (bodyHtml.includes('[TEMPLATE') || bodyHtml.includes('Team notes') || bodyHtml.includes('{{')) {
 throw new Error('agentic-search-optimization: template marker left in the page');
}

const decode = (s: string) => s
 .replace(/&quot;/g, '"')
 .replace(/&#39;/g, "'")
 .replace(/&apos;/g, "'")
 .replace(/&lt;/g, '<')
 .replace(/&gt;/g, '>')
 .replace(/&amp;/g, '&');

/** FAQPage text is read back from the visible FAQ HTML so it matches character for character. */
function visibleFaqs(html: string): {q: string; a: string}[] {
 const start = html.indexOf('<h2 id="faqs">');
 const end = html.indexOf('<h2 id="ready-to-get-picked">');
 if (start < 0 || end < start) throw new Error('agentic-search-optimization: FAQ block missing');
 const slice = html.slice(start, end);
 const out: {q: string; a: string}[] = [];
 for (const m of slice.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)) {
  out.push({q: decode(m[1].replace(/<[^>]+>/g, '')), a: decode(m[2].replace(/<[^>]+>/g, ''))});
 }
 if (out.length !== 8) throw new Error(`agentic-search-optimization: expected 8 FAQs, got ${out.length}`);
 return out;
}

const FAQS = visibleFaqs(bodyHtml);

const articleLd = {
 "@context": "https://schema.org",
 "@graph": [
  {
   "@type": "BlogPosting",
   "@id": `${CANONICAL}#article`,
   "headline": H1,
   "description": DESCRIPTION,
   "url": CANONICAL,
   "mainEntityOfPage": {"@id": `${CANONICAL}#webpage`},
   "datePublished": PUBLISHED_AT,
   "dateModified": MODIFIED_AT,
   "inLanguage": "en",
   "author": {
    "@type": "Person",
    "@id": `${AUTHOR_URL}#person`,
    "name": "Asmit Choudhary",
    "url": AUTHOR_URL
   },
   "publisher": {"@id": "https://www.nakama.in/#organization"},
   "about": [
    {"@type": "Thing", "name": "Agentic search optimization"},
    {"@type": "Thing", "name": "AI agents"}
   ],
   "keywords": "agentic search optimization, ai agent optimization, agentic seo, agentic engine optimization, agent readiness",
   "image": [
    `${CANONICAL}/${SLUG}-og.png`,
    `${CANONICAL}/${SLUG}-hero.png`,
    `${CANONICAL}/${SLUG}-hero-4x3.png`,
    `${CANONICAL}/${SLUG}-hero-1x1.png`
   ]
  },
  {
   "@type": "WebPage",
   "@id": `${CANONICAL}#webpage`,
   "url": CANONICAL,
   "name": META_TITLE,
   "isPartOf": {"@id": "https://www.nakama.in/#website"},
   "breadcrumb": {"@id": `${CANONICAL}#breadcrumb`}
  },
  {
   "@type": "BreadcrumbList",
   "@id": `${CANONICAL}#breadcrumb`,
   "itemListElement": [
    {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.nakama.in/"},
    {"@type": "ListItem", "position": 2, "name": "Resources", "item": "https://www.nakama.in/resources"},
    {"@type": "ListItem", "position": 3, "name": "Agentic Search Optimization: How to Get AI Agents to Pick You", "item": CANONICAL}
   ]
  },
  {
   "@type": "FAQPage",
   "@id": `${CANONICAL}#faq`,
   "mainEntity": FAQS.map(({q, a}) => ({
    "@type": "Question",
    "name": q,
    "acceptedAnswer": {"@type": "Answer", "text": a}
   }))
  }
 ]
};

export const agenticSearchOptimizationJsonLd = articleLd;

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

export const agenticSearchOptimizationArticle: Article = {
 slug: SLUG,
 category: 'Guide',
 title: H1,
 description: DESCRIPTION,
 readTime: '18 min read',
 motif: 'guide',
 metaTitle: META_TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: 'Asmit Choudhary',
 /** PREVIEW false: index,follow, and listed in the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 nextSlug: 'aeo-vs-seo-vs-geo',
 coverImage: {src: `/journal/${SLUG}/${SLUG}-hero.png`, width: 1600, height: 900},
 ogImage: {
  url: `${CANONICAL}/${SLUG}-og.png`,
  width: 1200,
  height: 630,
  alt: HERO_ALT,
  type: 'image/png',
 },
 jsonLd: agenticSearchOptimizationJsonLd,
 bodyHtml,
 sections: sectionsFromBody(bodyHtml),
};
