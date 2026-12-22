import type {Article} from './articles';
import {journalCta, FREE_CHECK, stripJournalCta} from './cta';
import styles from './track-ai-referral-traffic-ga4.module.css';

/**
 * Preview placeholder. ISO 8601 with +05:30.
 * PUBLISHED_AT and MODIFIED_AT feed the visible Updated line, Article
 * datePublished and dateModified, og/article times, and, once PREVIEW is
 * false, the sitemap lastmod via date.
 *
 * GO-LIVE TODO: set PREVIEW to false, and only after the owner's GO.
 * While PREVIEW is true the page stays noindex,follow and is omitted from
 * the sitemap, llms.txt, llms-full.txt, RSS, /resources and the author index.
 */
const PUBLISHED_AT = '2026-12-03T05:59:00+05:30';
const MODIFIED_AT = '2026-12-03T05:59:00+05:30';
const PREVIEW = false;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dayOf = (iso: string) => iso.slice(0, 10);
const shortDate = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const modifiedDate = shortDate(MODIFIED_AT);

const SLUG = 'track-ai-referral-traffic-ga4';
const CANONICAL = `https://www.nakama.in/journal/${SLUG}`;
const H1 = 'How to track AI referral traffic in GA4, from first click to pipeline';
const META_TITLE = 'How to Track AI Referral Traffic in GA4 (2026 Guide)';
const DESCRIPTION = 'How to track AI referral traffic in GA4: a tested regex, a custom channel group and an exploration, then tie ChatGPT and Perplexity visits to pipeline.';
const AUTHOR_URL = 'https://www.nakama.in/authors/yash-kumar';
const COVER_ALT = 'AI assistants channel in a GA4 Traffic acquisition report, linked to a deal in the CRM.';
const OG_ALT = 'Nakama Growth Journal social image: How to track AI referral traffic in GA4, from first click to pipeline.';
const REGEX_ALT = "Test results: the guide's regex matched 14 of 14 AI assistants and 0 of 16 decoys; Google's sample matched 8 decoys.";
const CHANNEL_ALT = 'GA4 custom channel group editor with an AI assistants channel above Referral.';
const EXPLORE_ALT = 'GA4 free-form exploration of AI assistant landing pages by channel.';
const PIPE_ALT = 'AI-sourced pipeline reported as a floor from tracking and a range including self-reported answers.';

const faqId = (q: string) => q.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** One array renders the visible FAQ HTML and the FAQPage schema, so both match word for word. */
const FAQS: {q: string; a: string}[] = [
 {
  q: 'How to track AI referral traffic in GA4?',
  a: 'Check the AI Assistant row in Reports > Acquisition > Traffic acquisition, then create a custom channel group in Admin > Data display > Channel groups with a Source matches regex condition for ChatGPT, Perplexity, Claude, Gemini and Copilot. Move it above Referral and save. That is how to track AI traffic in GA4 across past data too.',
 },
 {
  q: 'What does utm_source=chatgpt.com mean?',
  a: 'The UTM source ChatGPT adds to its links is utm_source=chatgpt.com. It means the visitor clicked a link that ChatGPT handed out. In GA4 it fills Source with chatgpt.com and often leaves Medium as (not set), so the visit can land in Unassigned. Match on Source, not Medium, to catch it.',
 },
 {
  q: 'How to track ChatGPT traffic in GA4, and does GA4 do it automatically?',
  a: 'Start with the AI Assistant row, which names ChatGPT among its sources, then add a custom channel group that matches Source for chatgpt.com. Tagged ChatGPT visits with no medium can land in Unassigned, and app clicks with no referrer land in Direct, so the custom channel catches the tagged and referred visits in one place.',
 },
 {
  q: 'Why do AI Overviews clicks not show up as AI traffic in GA4?',
  a: "Google counts clicks from AI Overviews and AI Mode as Organic Search, and GA4 has no dimension to split them out. Use Search Console's generative AI performance report, which added clicks and average CTR on 1 December 2026, and report it next to your GA4 AI channel.",
 },
 {
  q: 'How to identify LLM-referred traffic?',
  a: "Look for two signals GA4 can read: the assistant's domain as the referrer and a UTM tag such as utm_source=chatgpt.com. AI user agents such as ChatGPT-User in server logs mean an assistant fetched your page, not that a person clicked through, so count them separately. In Traffic acquisition, switch to Session source / medium and search for each assistant's name.",
 },
 {
  q: 'How to measure and grow ChatGPT referral traffic in GA4?',
  a: 'Measure it with a dedicated AI: ChatGPT channel at the top of a custom channel group and an exploration of its landing pages. Grow it by getting cited for the questions buyers ask, which our ChatGPT ranking guide covers. Compare months only after annotating the October 2026 tag drop.',
 },
 {
  q: 'Is AI referral traffic in GA4 accurate?',
  a: 'It is accurate for what it can see and incomplete overall. App browsers, copied links and buyers who return by typing your URL show as Direct. Report the GA4 number as a floor, and add self-reported answers from your forms to show a range.',
 },
 {
  q: 'Can I attribute traffic from ChatGPT or Perplexity?',
  a: 'Yes, for the visits that carry a referrer or a tag. GA4 attributes those to chatgpt.com or perplexity.ai in Source, and your CRM can carry that source onto the lead record. App clicks with no referrer land in Direct, so add a free-text "How did you hear about us?" answer to see the rest.',
 },
 {
  q: 'Do I need a custom channel group if GA4 already has an AI Assistant channel?',
  a: "Not always. The built-in AI Assistant channel is enough if you only want a total and are happy with Google's list. Build a custom channel group when you need assistants Google's list misses, a trend that starts before the built-in channel existed, or a stricter regex you control.",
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
   articleSection: 'Measurement',
   author: {'@id': 'https://www.nakama.in/authors/yash-kumar#person'},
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
   '@id': 'https://www.nakama.in/authors/yash-kumar#person',
   name: 'Yash Kumar',
   jobTitle: 'Co-founder and CEO',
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
const h3 = (text: string) => `<h3 id="${faqId(text)}">${text}</h3>`;
const link = (href: string, text: string) => `<a href="${href}">${text}</a>`;
const code = (text: string) => `<code>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>`;
const attr = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const pre = (text: string, label: string) => `<pre class="${styles.regex}" data-regex="${attr(text)}" data-regex-label="${attr(label)}" style="display:block;max-width:100%;box-sizing:border-box;margin:22px 0;white-space:pre-wrap;word-break:break-all;overflow-wrap:anywhere;overflow-x:visible;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.12);border-radius:16px;color:#c9c8cf;font-size:20px;line-height:1.45"><code style="white-space:inherit;word-break:inherit;overflow-wrap:inherit">${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code></pre>`;
const ul = (items: string[]) => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
const ol = (items: string[]) => `<ol>${items.map(item => `<li>${item}</li>`).join('')}</ol>`;
const table = (headers: string[], rows: string[][]) =>
 `<div class="article-table"><table><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const figure = (name: string, alt: string, width: number, height: number, eager = false) =>
 `<figure><picture><source srcset="/journal/${SLUG}/${name}.webp" type="image/webp"><img src="/journal/${SLUG}/${name}.png" alt="${alt}" width="${width}" height="${height}" ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async"></picture></figure>`;

const REGEX = String.raw`^(.*\.)?(chatgpt\.com|chat\.openai\.com|perplexity\.(ai|com)|claude\.(ai|com)|gemini\.google\.com|copilot\.(microsoft\.)?com|chat\.deepseek\.com|grok\.com|meta\.ai|chat\.mistral\.ai)$`;
const CHATGPT_REGEX = String.raw`^(.*\.)?(chatgpt\.com|chat\.openai\.com)$`;

const TOC = [
 'How we checked this guide',
 'What counts as AI referral traffic?',
 'How to identify LLM-referred traffic before you change any settings',
 'Which referrer domains do AI assistants send?',
 'Does GA4 track AI traffic automatically?',
 'The regex: copy, paste and test it',
 'How to track AI referral traffic in GA4 with a custom channel group',
 'How to track ChatGPT traffic in GA4',
 'How do you build an AI traffic exploration and comparisons?',
 'Where do AI Overviews and AI Mode clicks show up in GA4?',
 'What about dark AI traffic that GA4 cannot see?',
 'How do you tie AI referral traffic to pipeline?',
 'Do you need an LLM-referred traffic analytics tool?',
 'Troubleshooting: why is my AI traffic missing or wrong?',
 'Frequently asked questions',
];

const faqHtml = FAQS.map(({q, a}) => `<h3 id="faq-${faqId(q)}">${q}</h3><p>${a}</p>`).join('');
const toc = `<nav class="toc" aria-labelledby="toc-h"><p class="toc-head" id="toc-h">On this page <span>${TOC.length} sections</span></p><ol>${TOC.map(item => `<li><a href="#${faqId(item)}">${item}</a></li>`).join('')}</ol></nav>`;

const band = journalCta({
 variant: 'band',
 id: 'track-ai-referral-traffic-ga4-1',
 eyebrow: 'Next step',
 headline: 'Want to know if AI search names your brand?',
 sub: 'Nakama Growth helps SaaS, tech and AI companies get cited in ChatGPT, Perplexity, Gemini and Google AI Overviews. Start with a free AI visibility check.',
 subLink: {text: 'Start with a free AI visibility check', href: FREE_CHECK.href},
 secondaryLabel: null,
}).replace(
 '</a></div></aside>',
 '</a><button type="button" class="nkf-btn" aria-haspopup="dialog">Book a call</button></div></aside>',
);

const authorBox = `<div class="author-box" id="yash-kumar"><img src="/authors/yash-kumar-nakama-ceo.webp" srcset="/authors/yash-kumar-nakama-ceo.webp 400w, /authors/yash-kumar-nakama-ceo-800.webp 800w" sizes="96px" alt="Yash Kumar, Co-founder and CEO of Nakama Growth." width="96" height="96" loading="lazy" decoding="async"><div class="author-box-text"><p><a href="${AUTHOR_URL}" rel="author">Yash Kumar</a> is Co-founder and CEO of Nakama Growth, an AI visibility agency that helps SaaS, AI and software brands get named when buyers ask ChatGPT, Perplexity, Gemini and Google AI Overviews what to choose. He leads Nakama Growth's work on earning mentions on the sources those tools read.</p></div></div>`;

const bodyHtml = `<nav aria-label="Breadcrumb" class="article-breadcrumb"><ol style="list-style:none;display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:0 0 1.25rem;font-size:.9rem"><li><a href="https://www.nakama.in/">Home</a></li><li aria-hidden="true">/</li><li><a href="https://www.nakama.in/resources">Resources</a></li><li aria-hidden="true">/</li><li aria-current="page">${H1}</li></ol></nav>
<h1 id="${faqId(H1)}" class="article-h1-wide">${H1}</h1>
<p>Updated ${modifiedDate}</p>
<p>By <a href="${AUTHOR_URL}" rel="author">Yash Kumar</a>, Co-founder and CEO, Nakama Growth</p>
${figure(`${SLUG}-cover`, COVER_ALT, 1920, 1080, true)}
${h2('How do you track AI referral traffic in GA4?')}
<p>How to track AI referral traffic in GA4: add a custom channel group in <strong>Admin &gt; Data display &gt; Channel groups</strong> with a Source regex for ChatGPT, Perplexity, Claude, Gemini and Copilot, placed above Referral so visits are not Unassigned. Nakama Growth treats it as a floor: some clicks are Direct; AI Overviews stay in google / organic in GA4.</p>
<p>This is the starting point for tracking AI traffic. The second half of this guide turns that floor into a pipeline report a revenue team will trust: tracked AI as a floor, and tracked plus self-reported AI as a range.</p>
${h2('Key takeaways')}
${ul([
 `GA4 has a default AI Assistant channel for sources such as ChatGPT, Gemini, DeepSeek, Copilot and Grok. Google defines it as the channel for users who arrive "from sources like ChatGPT, Gemini, Deepseek, Copilot, or Grok", and says it excludes Google's AI Overviews and AI Mode. Google names examples but does not list every assistant it recognizes.`,
 `A custom channel group lets you decide exactly which sources count, applies to past data, and can use a regex on Source. Standard properties get 2 custom groups of up to 50 channels each, per Google's ${link('https://support.google.com/analytics/answer/13051316?hl=en', 'custom channel groups help')}.`,
 `Google's own sample regex is loose. In our test it matched 8 of 16 sources that are not AI assistants, such as jasper.ai and hubspot.ai. The pattern on this page matched 14 of 14 assistant sources and 0 of 16 decoys.`,
 `Clicks from AI Overviews and AI Mode land in google / organic. Since 1 December 2026, Search Console's generative AI performance report shows clicks and average CTR for them (${link('https://developers.google.com/search/blog/2026/12/the-ai-search-conversation', 'Google Search Central')}).`,
 `Every AI number in GA4 is a floor. App browsers, copied links and buyers who come back later by typing your URL show up as Direct or branded search.`,
])}
${toc}
${h2('How we checked this guide')}
<blockquote><p>Every GA4 behavior here comes from the ${link('https://support.google.com/analytics/answer/9756891?hl=en', 'Google Analytics Help Center')}, plus Google's ${link('https://developers.google.com/search/blog/2026/12/the-ai-search-conversation', '1 December 2026 Search Central post')}, each linked where we use it. ChatGPT's link tagging comes from OpenAI's Publisher FAQ in its ${link('https://web.archive.org/web/20261004224023/https://help.openai.com/en/articles/12627856-publishers-and-developers-faq', '4 October 2026 archived copy')}, because the live address now redirects. We tested both regex patterns on 30 Source values, with full matching. Channel definitions are not case sensitive; general GA4 regex is. Everything on this page was checked on the date above.</p></blockquote>
${h2('What counts as AI referral traffic?')}
<p>AI referral traffic is a visit that starts when someone clicks a link to your site inside an AI assistant's answer: a ChatGPT citation, a Perplexity source card, a link in Claude, Gemini or Copilot. In GA4 it shows up as a session whose Source is the assistant's domain, such as chatgpt.com or perplexity.ai.</p>
<p>Three things look similar and are not the same:</p>
${ul([
 `<strong>A mention without a click.</strong> An answer can name and recommend your brand with no visit at all. GA4 never sees it. Counting mentions needs prompt sampling, which our guide to ${link('https://www.nakama.in/journal/track-brand-mentions-in-ai-search', 'tracking brand mentions in AI search')} covers engine by engine. As a labeled example, Nakama Growth logged ${link('https://www.nakama.in/work/synup', 'Synup named in 95 AI answers')} between 24 August and 29 November 2026; a mention like that only reaches GA4 if a reader clicks.`,
 `<strong>A click from Google's AI features.</strong> AI Overviews and AI Mode clicks count as Organic Search in GA4, not as AI referrals. See the Search Console section below.`,
 `<strong>An AI crawler hit.</strong> OAI-SearchBot or ChatGPT-User fetching a page is a bot request in your server logs, not a human visit in GA4. ${link('https://developers.openai.com/api/docs/bots', "OpenAI's crawler page")} lists its user agents.`,
])}
${h2('How to identify LLM-referred traffic before you change any settings')}
<p>To identify LLM-referred traffic, look first and build second. Five minutes in a standard report shows which assistants already send visits and how GA4 labels them, which decides how your channel group should look.</p>
${ol([
 `Go to <strong>Reports &gt; Acquisition &gt; Traffic acquisition</strong>. Set the date range to the last 90 days so small numbers are visible. The table's default dimension is Session default channel group. Look for an <strong>AI Assistant</strong> row.`,
 `Change the primary dimension to <strong>Session source / medium</strong>.`,
 `Type each name into the table's search box: chatgpt, openai, perplexity, claude, gemini, copilot, deepseek, grok. Write down every source / medium pair you find. To check ChatGPT traffic, search Session source for chatgpt.`,
 `Note the medium on each. You will usually see three kinds: <strong>ai-assistant</strong> (GA4 recognized the referrer), <strong>referral</strong> (a referrer GA4 did not recognize as an assistant) and <strong>(not set)</strong> (a UTM source with no medium, which is common for ChatGPT).`,
])}
<p>LLM-referred traffic leaves three signals in total, and GA4 reads only the first two:</p>
${table(
 ['Signal', 'Where it lives', 'What it proves'],
 [
  ['Referrer domain, such as perplexity.ai', 'Browser header, read by GA4 as Source', 'The click came from that site'],
  ['Campaign tag, such as utm_source=chatgpt.com', 'The link address itself', 'The link was handed out by that assistant'],
  ['User agent, such as ChatGPT-User', 'Your server or CDN logs', 'An AI system fetched the page, often while answering a user'],
 ],
)}
${h2('Which referrer domains do AI assistants send?')}
<p>The Source value GA4 records is the domain the click came from. These are the web addresses each assistant runs on. Whether a given app passes that referrer is a separate question, so confirm each one in your own Session source report.</p>
${table(
 ['Assistant', 'Source values to match', 'Notes'],
 [
  ['ChatGPT', 'chatgpt.com, chat.openai.com', 'chat.openai.com now redirects to chatgpt.com; older data still shows it. Links often carry utm_source=chatgpt.com.'],
  ['Perplexity', 'perplexity.ai, www.perplexity.ai', 'perplexity.com redirects to www.perplexity.ai.'],
  ['Claude', 'claude.ai', "claude.com is Anthropic's product site; keep it in the pattern in case links route through it."],
  ['Gemini', 'gemini.google.com', 'Not the same as AI Overviews or AI Mode, which use google.com.'],
  ['Microsoft Copilot', 'copilot.microsoft.com, copilot.com', 'copilot.microsoft.com now redirects to copilot.com, so match both. Copilot in Bing search can arrive as bing.com, which is search, not an assistant.'],
  ['DeepSeek', 'chat.deepseek.com', 'Named by Google as an AI Assistant source.'],
  ['Grok', 'grok.com', 'Named by Google as an AI Assistant source.'],
  ['Meta AI', 'meta.ai', 'Add it if it appears in your data.'],
  ['Mistral Le Chat', 'chat.mistral.ai', 'Add it if it appears in your data.'],
 ],
)}
<p>Not every platform passes a referrer on every surface. ${link('https://ahrefs.com/academy/aeo-course/lesson-4-1', "Ahrefs' AEO course")} reports that ChatGPT's in-content links on paid accounts send no referrer, that Perplexity's desktop app and Copilot on Windows do not pass one, and that Grok passes none at all. Treat those as Ahrefs' observations, and expect them to change.</p>
${h2('Does GA4 track AI traffic automatically?')}
<p>Partly. GA4's default channel group now has an <strong>AI Assistant</strong> channel. Google's definition: the medium is set to "ai-assistant" and the campaign to "(ai-assistant)" when the referrer matches Google's list of AI assistants, and the channel then catches any session whose medium is exactly "ai-assistant" (${link('https://support.google.com/analytics/answer/9756891?hl=en', 'Google Analytics Help')}). The same page says Organic Search includes AI Overviews and AI Mode.</p>
<p>The GA4 AI Assistant channel arrived in May 2026, according to ${link('https://www.searchenginejournal.com/google-analytics-adds-ai-assistant-as-default-channel-group/574974/', 'Search Engine Journal')}. Google has not said this change rewrites earlier months. For a like-for-like trend of AI traffic in GA4 over the past year, use a custom channel group, which Google says applies to past data.</p>
<p>So the default channel is a good start with three blind spots:</p>
${ul([
 `<strong>Google names examples, not every assistant.</strong> Google names ChatGPT, Gemini, DeepSeek, Copilot and Grok as examples. If Perplexity or Claude shows up in your data as referral instead of ai-assistant, the default channel is missing it for your property.`,
 `<strong>Tagged visits with no medium.</strong> A visit carrying utm_source=chatgpt.com and no utm_medium can arrive as chatgpt.com / (not set), which no default rule matches. GA4 files that as Unassigned.`,
 `<strong>You cannot edit it.</strong> Google keeps the default group fixed. To change what counts, you need a custom channel group.`,
])}
${h2('The regex: copy, paste and test it')}
<p>Paste this into a channel condition set to <strong>Source matches regex</strong>:</p>
${pre(REGEX, 'Copy regex: all AI sources')}
<p>How it works:</p>
${ul([
 `<strong>Whole-value match.</strong> GA4 regex is full match by default, so a pattern matches the entire Source value unless you add ${code('.*')} (${link('https://support.google.com/analytics/answer/1034324?hl=en', "Google's regex help")}). The ${code('^')} and ${code('$')} make that explicit.`,
 `<strong>Escaped dots.</strong> ${code('\\.')} means a literal period. An unescaped dot matches any character.`,
 `<strong>Subdomains.</strong> ${code('(.*\\.)?')} lets www.perplexity.ai match without letting perplexity.ai.example.com through.`,
 `<strong>Case.</strong> Google's custom channel groups page says channel definitions are not case sensitive, so ChatGPT.com and chatgpt.com both match. Google's general regex help, linked above, says regex is case sensitive by default, so a report filter would treat those two strings as different.`,
 `<strong>Bing is out on purpose.</strong> bing.com carries both search and Copilot answers, and counting it would pull ordinary search clicks into your AI channel.`,
 `<strong>DeepSeek is the chat host only.</strong> The pattern uses ${code('chat.deepseek.com')}, so bare deepseek.com and www.deepseek.com do not match.`,
])}
<p><strong>Why not use Google's sample?</strong> Google's custom channel groups page gives an example pattern that starts ${code('^.*ai|.*\\.openai.*|.*chatgpt.*|.*gemini.*|.*gpt.*')}. We ran both patterns against the same 30 Source values:</p>
${table(
 ['Test', 'Pattern on this page', "Google's sample pattern"],
 [
  ['14 assistant sources (chatgpt.com, chat.openai.com, perplexity.ai, www.perplexity.ai, perplexity.com, claude.ai, gemini.google.com, copilot.microsoft.com, copilot.com, chat.deepseek.com, grok.com, meta.ai, chat.mistral.ai, ChatGPT.com)', '14 of 14 matched', '12 of 14; missed chat.deepseek.com and grok.com'],
  ['16 sources that are not assistants (google, bing.com, (direct), jasper.ai, hubspot.ai, notchatgpt.com, chatgptguide.blog, copilottips.com, gemini-tools.io, chatgpt.com.example.net, perplexity.ai.example.com and 5 more)', '0 of 16 matched', '8 of 16 matched, including every .ai domain and anything containing "gpt" or "gemini"'],
 ],
)}
<p>Google's pattern treats any source ending in "ai" as an AI assistant. If your SaaS gets referrals from .ai startups, partner sites or AI tool directories, they would inflate your AI channel.</p>
${figure(`${SLUG}-regex-test`, REGEX_ALT, 1200, 900)}
<p>Re-test whenever you change the pattern. Add it as a "matches regex" filter on Session source in a free-form exploration and read which rows come back, or run it against an export of your real Source values in any regex tester set to full match and case-insensitive.</p>
${h2('How to track AI referral traffic in GA4 with a custom channel group')}
<p>A custom channel group lets you choose which sources count as AI, and it applies to past data. You need the Editor role or above on the property. The steps below follow ${link('https://support.google.com/analytics/answer/13051316?hl=en', "Google's custom channel groups help")} in Google Analytics 4. If you lack Editor access, use the filter shortcut after step 8.</p>
${ol([
 `<strong>Open channel groups.</strong> Go to <strong>Admin &gt; Data display &gt; Channel groups</strong>.`,
 `<strong>Create a copy of the default group.</strong> Click <strong>Create new channel group</strong>. It starts as a copy of the default group, so Paid Search, Email and the rest keep working. Name it something like "Channels with AI assistants." You get 2 custom groups on a standard property, so agree on the name with whoever else uses it.`,
 `<strong>Add the AI channel.</strong> Click <strong>Add new channel</strong>, name it <strong>AI assistants</strong>, then <strong>+ Add condition group</strong>. Choose <strong>Source</strong>, <strong>matches regex</strong>, and paste the pattern above. Click <strong>Save channel</strong>.`,
 `<strong>Keep GA4's own AI Assistant channel underneath it.</strong> A fresh copy of the default group already includes Google's AI Assistant channel (medium exactly matches ai-assistant). Leave it in place directly below your new channel. If you started from a group copied before that channel existed, add one with the condition Medium exactly matches ai-assistant. It acts as a catch-all for assistants Google recognizes that your pattern does not list yet. That second channel is our recommendation, not Google's.`,
 `<strong>Reorder.</strong> Click <strong>Reorder</strong>, drag <strong>AI assistants</strong> to the top of the list, above Referral, Organic Search and Unassigned, then click <strong>Apply</strong>. Google's rule is that traffic lands in "the first channel whose definition it matches," so a channel below Referral never sees most assistant clicks.`,
 `<strong>Save the group.</strong> Click <strong>Save group</strong>.`,
 `<strong>Read it.</strong> Go back to <strong>Reports &gt; Acquisition &gt; Traffic acquisition</strong> and switch the table's dimension to your new group. Do the same in <strong>User acquisition</strong> for first-visit sources. Custom channel groups apply to past data, so last quarter regroups straight away.`,
 `<strong>Optional: make it your primary channel group.</strong> In the same Admin page you can set a custom group as the property's primary channel group. Google notes that the primary group fills from that point forward, not backward.`,
])}
<p>No Editor access? In Reports &gt; Acquisition &gt; Traffic acquisition, click Add filter, choose Session source, set the match type to matches regex and paste the pattern above. You see the same rows in one report without saving a channel group. This is also how to see AI referral traffic in GA4 without a saved group. Verify this filter path in a live property before you rely on it.</p>
${figure(`${SLUG}-channel-group`, CHANNEL_ALT, 1200, 675)}
${h2('How to track ChatGPT traffic in GA4')}
<p>To track ChatGPT traffic in GA4, give ChatGPT a channel of its own above your general AI channel. ChatGPT is the assistant whose link tagging OpenAI has documented, with utm_source=chatgpt.com, so a dedicated rule is worth the two minutes. Add a second channel above your AI assistants channel using this pattern:</p>
${pre(CHATGPT_REGEX, 'Copy regex: ChatGPT')}
<p>Name it <strong>AI: ChatGPT</strong>, set it as <strong>Source matches regex</strong>, and move it to the very top. The broader AI assistants channel then holds everything else.</p>
${h3('What does utm_source=chatgpt.com mean?')}
<p>The UTM source ChatGPT adds to its links is utm_source=chatgpt.com. It means the visit came through a link that ChatGPT handed out. OpenAI's own page documenting the tag has since moved, so treat the tag as documented in October 2026 and observed since, not as guaranteed.</p>
<p>OpenAI's Publisher FAQ said that "ChatGPT automatically includes the UTM parameter utm_source=chatgpt.com in referral URLs, enabling clear tracking and analysis of inbound traffic from ChatGPT search results" (${link('https://web.archive.org/web/20261004224023/https://help.openai.com/en/articles/12627856-publishers-and-developers-faq', 'archived 4 October 2026')}). That FAQ's live address now redirects to OpenAI's ChatGPT Atlas retirement article.</p>
<p>What it means in GA4:</p>
${ul([
 'The tag survives when the referrer is stripped, because it lives in the URL. That is why ChatGPT is usually the easiest assistant to see.',
 'The tag sets a source and no medium. That is why you can see <strong>chatgpt.com / (not set)</strong> under Unassigned. A Source-based channel catches it; a Medium-based filter misses it.',
 'A tagged link copied into Slack or email keeps the tag, so a few "ChatGPT" visits are really shares of a ChatGPT link.',
 'Leave it in place. A canonical tag tells Search that the tagged address is the same page; it does not collapse Landing page + query string rows in GA4.',
])}
<p>ChatGPT referrals dipped in many GA4 properties in October 2026 when links in answer text reportedly lost the tag, as ${link('https://www.searchenginejournal.com/chatgpt-traffic-drop-appears-to-be-a-tracking-problem/593157/', 'Search Engine Journal reported on 15 October 2026')}. Our ${link('https://www.nakama.in/journal/how-to-rank-in-chatgpt', 'ChatGPT ranking guide')} has the dates and the fix; annotate that week before you compare months.</p>
${h3('What ChatGPT shows that GA4 does not')}
<p>If your company has claimed its ChatGPT Business Hub profile, its insights show mentions and website clicks, which is ChatGPT's own view of those visits. Our ${link('https://www.nakama.in/journal/chatgpt-business-hub', 'Business Hub guide')} explains how those numbers differ from GA4 sessions and why they should stay internal.</p>
${h2('How do you build an AI traffic exploration and comparisons?')}
<p>A standard report shows how much AI traffic you get. An exploration shows which pages and which assistants it lands on, and what those visitors did next. Set data retention to 14 months first, because explorations only look back as far as that setting allows.</p>
<p>Standard properties can choose 2 or 14 months under <strong>Admin &gt; Data collection and modification &gt; Data retention</strong> (${link('https://support.google.com/analytics/answer/7667196?hl=en', 'data retention help')}).</p>
<p><strong>Free-form exploration:</strong></p>
${ol([
 'Go to <strong>Explore &gt; Free form</strong>.',
 'Dimensions: your custom channel group, <strong>Session source / medium</strong>, <strong>Landing page + query string</strong>, <strong>Device category</strong>.',
 'Metrics: <strong>Sessions</strong>, <strong>Engaged sessions</strong>, <strong>Engagement rate</strong>, <strong>Key events</strong>, and <strong>Session key event rate</strong>.',
 'Rows: Landing page + query string. Columns: your custom channel group. Filter: channel group exactly matches AI assistants (or AI: ChatGPT).',
 'Save it as "AI landing pages." This is the list of pages assistants send people to, which is usually a different list from your top organic pages.',
])}
<p><strong>Comparisons in standard reports:</strong> in Traffic acquisition or Pages and screens, click <strong>Add comparison</strong>, set one comparison to your AI channel and one to Organic Search. You get AI and organic side by side on engagement rate and key events without building anything else.</p>
<p><strong>What to watch each month:</strong></p>
${ul([
 'To monitor ChatGPT traffic, open the AI landing pages exploration and check which pages AI sends people to, and whether they are pages you would choose.',
 'Engagement rate and key event rate against organic, read with the volume next to it. A few dozen sessions can swing a rate a long way.',
 'New Source values that look like assistants. Google itself says to "update your regex expression if URLs or the list of assistants you wish to measure change."',
])}
${figure(`${SLUG}-exploration`, EXPLORE_ALT, 1200, 675)}
${h2('Where do AI Overviews and AI Mode clicks show up in GA4?')}
<p>AI Overview traffic in GA4 does not get its own channel, and neither do AI Mode clicks. Google's channel definitions put both inside <strong>Organic Search</strong>, with source google and medium organic, and no GA4 dimension splits them out (${link('https://support.google.com/analytics/answer/9756891?hl=en', 'Google Analytics Help')}).</p>
<p>Read them in Search Console instead. As of 1 December 2026, Google says the generative AI performance report has "added clicks and average CTR metrics," the Insights report is gaining generative AI impressions and impression share, and a cross-property performance report with a generative AI breakout is rolling out gradually (${link('https://developers.google.com/search/blog/2026/12/the-ai-search-conversation', 'Google Search Central')}). For the AI Mode side of that tracking, see <a href="https://www.nakama.in/journal/how-to-rank-in-google-ai-mode">how to rank in Google AI Mode</a>.</p>
<p>So a complete "AI traffic" number is two numbers from two tools:</p>
${table(
 ['Where the click starts', 'Read it in', 'Shows as'],
 [
  ['ChatGPT, Perplexity, Claude, Gemini app, Copilot, DeepSeek, Grok', 'GA4 custom channel group', "Source = the assistant's domain"],
  ['Google AI Overviews and AI Mode', 'Search Console generative AI performance report', 'google / organic in GA4'],
  [`Copilot inside Bing search`, `Bing Webmaster Tools, which reports citations in Copilot answers, not clicks (see our ${link('https://www.nakama.in/journal/track-brand-mentions-in-ai-search', 'brand mentions guide')})`, 'Organic Search in GA4, with Bing'],
 ],
)}
<p>Do not add the two together as if they were one measure. Search Console counts clicks; GA4 counts sessions. Report them next to each other. For winning more of those Google clicks in the first place, see our ${link('https://www.nakama.in/journal/how-to-rank-in-google-ai-overviews', 'AI Overviews guide')}.</p>
${h2('What about dark AI traffic that GA4 cannot see?')}
<p>Some AI-driven visits arrive with no referrer and no tag, and GA4 files them as Direct. Google's own list of (direct) / (none) causes includes links without UTM parameters, redirects that strip them, URL shorteners and ad blockers (${link('https://support.google.com/analytics/answer/15258820?hl=en', 'Google Analytics Help')}). AI adds a few more:</p>
${ul([
 'Native apps that open links in a built-in browser and drop the referrer.',
 'Links copied out of an answer and pasted into a new tab.',
 'Buyers who read an answer, close it, and later type your URL or search your brand name.',
])}
<p>You cannot recover these visits one by one. You can watch for their footprint:</p>
${ul([
 '<strong>Direct sessions landing on deep pages</strong>, such as a comparison or a pricing page that nobody bookmarks, rising in the same weeks as your tracked AI channel.',
 '<strong>Branded search impressions</strong> in Search Console rising without a matching campaign.',
 '<strong>Self-reported answers</strong> on your forms that name ChatGPT or Perplexity, covered in the next section.',
])}
<p>Those are signals, not proof. The honest way to report AI traffic is as a floor: "at least this many sessions," with a note on what it misses.</p>
${h2('How do you tie AI referral traffic to pipeline?')}
<p>To tie AI referral traffic to pipeline, mark demo and sign-up as key events, write first-touch and last-touch source on the lead, ask "How did you hear about us?", and report a tracked floor and a tracked-plus-self-reported range. AI search attribution means connecting a ChatGPT or Perplexity visit to a deal, not just the session.</p>
${h3('Step 1: Mark the actions that matter as key events')}
<p>In <strong>Admin &gt; Data display &gt; Events</strong>, mark the events that mean revenue intent as key events: demo request, contact form, free trial sign-up, pricing page quote request. Then your AI channel shows <strong>Key events</strong> and <strong>Session key event rate</strong> next to sessions, by landing page.</p>
${h3('Step 2: Capture the source on the lead record')}
<p>GA4 reports in aggregate and does not hand individual sessions to your CRM, so capture source on the form itself. On the first visit, store these in a first-party cookie or local storage, then pass them into hidden fields on every form:</p>
${table(
 ['Field', 'Value to capture', 'Why'],
 [
  ['first_touch_source', 'utm_source if present, else the referrer domain', 'Keeps chatgpt.com even when the lead converts weeks later'],
  ['first_touch_landing_page', 'The first URL they saw, with query string', 'Shows which page the assistant cited'],
  ['first_touch_referrer', 'The raw referrer, if any', 'Lets you re-classify later if your regex changes'],
  ['last_touch_source', 'Same logic, for the converting session', 'Separates "found us in AI" from "came back via AI"'],
  ['self_reported_source', 'Free-text answer to "How did you hear about us?"', 'Catches the buyers GA4 filed as Direct'],
  ['ai_involved', 'Yes if any field above names an assistant', 'One filter for every AI report in the CRM'],
 ],
)}
<p>Use the same regex in the CRM workflow or the form script that sets <strong>ai_involved</strong>, so GA4 and the CRM agree on what counts as AI.</p>
${h3('Step 3: Ask, and keep the answer free text')}
<p>Add a required free-text question to demo and sign-up forms: "How did you hear about us?" Free text, not a dropdown, because buyers write "asked ChatGPT for the best tools in X," which a dropdown flattens. Tag those answers into ai_involved. Our guide on ${link('https://www.nakama.in/journal/is-geo-worth-it', 'whether GEO is worth it')} explains why referral clicks alone undercount AI's influence on a deal.</p>
${h3('Step 4: Report a floor and a range')}
<p>Build one pipeline view in the CRM with two lines:</p>
${ul([
 '<strong>Floor:</strong> pipeline from leads whose first_touch_source or last_touch_source matches the AI regex. This is what tracking can prove.',
 '<strong>Range:</strong> the floor plus leads where only self_reported_source names an AI assistant. This is what buyers tell you.',
])}
<p>Show both. A floor alone undersells AI search to the board; a self-reported number alone is easy to dismiss. Together they give a defensible range, and the gap between them tells you how much of your AI influence is dark. Our ${link('https://www.nakama.in/journal/ai-visibility-report-template', 'AI visibility report template')} has a place for both lines next to your mention rate.</p>
${figure(`${SLUG}-pipeline-floor-range`, PIPE_ALT, 1200, 675)}
${h2('Do you need an LLM-referred traffic analytics tool?')}
<p>Not to start. GA4 with the channel group above, Search Console for Google's AI features and two CRM fields cover AI clicks and pipeline for free. An LLM-referred traffic analytics tool earns its fee when you want AI referrals, crawler visits and citations in one dashboard without building the reports yourself.</p>
<p>AI traffic analytics tools fall into three jobs, and no single tool does all of them. LLM traffic monitoring products and other ChatGPT and Perplexity traffic analytics tools mostly connect to the GA4 and Search Console data you already have, then add dashboards. Each has a limit worth knowing before you pay, based on the vendor's own page as of 3 December 2026:</p>
${table(
 ['Tool', 'What it reads', 'Genuine weakness'],
 [
  ['GA4 custom channel group plus Search Console', "Your own AI sessions, plus Google's AI Overviews and AI Mode clicks in Search Console", 'Cannot see visits with no referrer, which land in Direct. AI Overviews and AI Mode clicks stay inside google / organic in GA4'],
  [link('https://www.semrush.com/free-tools/ai-traffic-checker/', 'Semrush AI Traffic Checker'), 'Estimated AI visits, platform split and top pages for any site, competitors included', 'Modeled from partner and browsing data, not measured on your site. Semrush calls its numbers directional rather than exact, so it cannot replace GA4 for your own reporting'],
  [link('https://ahrefs.com/web-analytics', 'Ahrefs Web Analytics'), 'A built-in AI search channel with no custom group, and unknown traffic separated from Direct', "Still relies on referrers, so Ahrefs' own AEO lesson tells you to treat AI numbers as an undercount. Its setup page offers a JavaScript snippet"],
  [link('https://www.ansvisor.com/features/ai-traffic-analytics', 'Ansvisor'), 'AI referrals by platform, from a tracking snippet or a GA4 connection, plus Search Console', 'Per its own page, the AI crawler view needs the Growth plan or above and a Cloudflare, Vercel, Fastly or server log connection'],
  [link('https://rankprompt.com/analytics/', 'Rank Prompt'), 'AI referrals from many assistants, next to GA4 and Search Console data', 'Its own page says Google AI Mode clicks still arrive as google / organic and sends you to Search Console for them. Crawler logs need its Pro plan'],
 ],
)}
<p>If you mean ChatGPT source tracking tools, meaning trackers that record which sources ChatGPT cites, that is a different job, covered in our ${link('https://www.nakama.in/journal/best-ai-visibility-tools', 'roundup of AI visibility tools')}. Whatever you buy, ask how it counts a ChatGPT click with no referrer, and how many prompt runs sit behind each visibility number.</p>
${h2('Troubleshooting: why is my AI traffic missing or wrong?')}
${table(
 ['Symptom', 'Likely cause', 'Fix'],
 [
  ['AI assistants channel shows 0', 'Channel sits below Referral or Unassigned', 'Reorder it to the top and save the group'],
  ['chatgpt.com / (not set) under Unassigned', "ChatGPT's tag sets a source with no medium", 'Match on Source, not Medium; your custom channel catches it'],
  ['Perplexity or Claude under Referral', "Not on Google's assistant list for your property", 'Your Source regex already covers them; check they appear in the new group'],
  ['AI channel suddenly includes odd .ai sites', "You used a loose pattern such as Google's sample", 'Switch to the anchored pattern above'],
  ['ChatGPT sessions dropped one week in October 2026', 'Reported tag loss in answer text', 'Annotate the week; see our ChatGPT guide'],
  ['Copilot looks low', 'copilot.microsoft.com redirects to copilot.com; Bing traffic is search', 'Match both Copilot domains; read Bing separately'],
  ['Exploration only shows the last 2 months', 'Data retention set to 2 months', 'Change it to 14 months (it does not backfill)'],
  ["Can't create a channel group", 'Role below Editor, or both custom group slots used', 'Ask an Editor; reuse or retire an existing group'],
 ],
)}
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

export const trackAiReferralTrafficGa4Article: Article = {
 slug: SLUG,
 category: 'Measurement',
 title: H1,
 description: DESCRIPTION,
 readTime: '25 min read',
 motif: 'guide',
 metaTitle: META_TITLE,
 date: dayOf(MODIFIED_AT),
 publishedAt: PUBLISHED_AT,
 modifiedAt: MODIFIED_AT,
 authorName: 'Yash Kumar',
 /** PREVIEW true: noindex,follow, and this note stays out of the sitemap, llms files, RSS, resources and the author index. */
 noindex: PREVIEW,
 /** Keep reading stays on the brand mentions guide. */
 nextSlug: 'track-brand-mentions-in-ai-search',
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
