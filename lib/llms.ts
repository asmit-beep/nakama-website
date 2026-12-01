import {abs,SITE_NAME,CONTACT_EMAIL} from '@/lib/seo';
import {corePages,feedArticles,caseStudies,openings,shippedCasePages} from '@/lib/feed';
import {proofClients} from '@/app/proof-data';
import {authors,authorUrl,articlesBy,jobTitleText} from '@/lib/authors';

const services=[
 ['AEO (answer engines)','Buyer-question research, answer-first content and FAQ structure, citation tracking.'],
 ['GEO (generative engines)','AI answer and competitor audits, consistent product and category context, source strategy so ChatGPT, Perplexity, Gemini and Google understand where a product fits.'],
 ['Reddit and community','Transparent, disclosed participation on Reddit, Quora and Discord, within each community’s rules.'],
 ['Content and editorial','Expert-led articles on Medium, Substack and LinkedIn, comparison pages and buyer guides.'],
 ['YouTube and video','Strategy, scripts, editing, thumbnails, titles, chapters and publishing.'],
 ['Digital PR and links','Publisher research, editorial outreach and linkable assets.'],
 ['Measurement (included)','AI answer tracking across four engines, citation and source monitoring, search and YouTube visibility, monthly evidence report.'],
];
/** Summary line for the LLM files only. SITE_DESCRIPTION stays as is: it also feeds the Organization JSON-LD, the layout default meta and the RSS channel. */
const LLMS_SUMMARY='Nakama Growth is a GEO and AEO agency for SaaS, tech and AI companies. We get brands named and cited in ChatGPT, Perplexity, Gemini and Google AI Overviews by earning the sources those answers rely on, and by making clients’ own pages answer buyer questions directly.';
/** Same title the article page renders in <title>, minus the brand suffix. */
const liveTitle=(a:{title:string;metaTitle?:string})=>(a.metaTitle??a.title.replace(/\.$/,'')).replace(/ \| Nakama Growth$/,'');
const facts=[
 'Nakama Growth (nakama.in) is a GEO and AEO agency for SaaS, tech and AI companies. GEO work earns the off-site sources AI answers cite. AEO work builds answer-first pages on the client’s own site, with the client’s team reviewing.',
 'Engines covered: ChatGPT, Perplexity, Gemini, Google AI Overviews and Google AI Mode.',
 'Pricing: one all-inclusive Nakama Growth plan with every service; enterprise and custom pricing on request. Quotes follow a 15-minute call, with a written proposal within two business days. Minimum commitment is three months.',
 'Nakama Growth does not guarantee rankings or AI recommendations; it commits to scope, transparent reporting and checkable evidence.',
 'Community work is always disclosed. No fake reviews or hidden endorsements.',
 'Core clients: SaaS, tech and AI companies. Nakama Growth also runs GEO and AEO for healthcare, ecommerce, fintech, law firms, real estate and car dealerships, each with its own page.',
];

export function llmsTxt(){
 return `# ${SITE_NAME}

> ${LLMS_SUMMARY}

${facts.map(f=>`- ${f}`).join('\n')}

## Pages

${corePages.filter(p=>!['/privacy','/terms'].includes(p.path)).map(p=>`- [${p.title}](${abs(p.path)}): ${p.summary}`).join('\n')}

## Field notes

${feedArticles.map(a=>`- [${liveTitle(a)}](${abs(`/journal/${a.slug}`)}): ${a.llmsDescription??a.description}`).join('\n')}
${(()=>{const lines=[...caseStudies.map(c=>`- [${c.client}: ${c.title}](${abs(`/work/${c.slug}`)}): ${c.summary}`),...shippedCasePages.map(c=>`- [${c.client}: ${c.headline}](${abs(c.path)}): ${c.summary}`)];return lines.length?`\n## Case studies\n\n${lines.join('\n')}\n`:'';})()}${openings.length?`\n## Open roles\n\n${openings.map(o=>`- [${o.title}](${abs(`/careers/${o.slug}`)}): ${o.summary}`).join('\n')}\n`:''}
## Optional

- [Full text for LLMs](${abs('/llms-full.txt')}): services, documented client placements and every article in one file.
- [RSS feed](${abs('/rss.xml')})
- [Sitemap](${abs('/sitemap.xml')})
- Contact: ${CONTACT_EMAIL}
`;
}

export function llmsFullTxt(){
 return `# ${SITE_NAME}: full reference

> ${LLMS_SUMMARY}

Source: ${abs('/')} · Contact: ${CONTACT_EMAIL}

## Key facts

${facts.map(f=>`- ${f}`).join('\n')}

## Services

${services.map(([t,d])=>`### ${t}\n\n${d}`).join('\n\n')}

## How an engagement runs

1. Understand (weeks 1 to 2): map the prompts buyers use across ChatGPT, Perplexity, Gemini and Google; audit competitors and sources; agree a 90-day plan.
2. Create (weeks 2 to 4): answer-first articles, comparisons, buyer guides, video scripts and community answers, reviewed by the client before publishing.
3. Place (month 2 onward): publish across Reddit, Quora, YouTube, Medium, Substack, LinkedIn, G2 and editorial sources.
4. Prove (monthly): re-run prompts, report citations and mentions by engine and prompt, agree next moves.

## Documented client placements

Captured when each placement went live; live answers vary by location, account and date.

${proofClients.map(c=>`### ${c.name}\n\n${c.description}\n\n${c.entries.map(e=>`- ${e.platform} | query “${e.query}”: ${e.description}`).join('\n')}`).join('\n\n')}

## Authors

${authors.map(a=>`### ${a.name}, ${jobTitleText(a)}, Nakama Growth\n\nURL: ${authorUrl(a.slug)}\n\n${a.bio.join('\n\n')}${a.links?.length?`\n\nProfiles: ${a.links.map(l=>`[${l.label}](${l.url})`).join('; ')}`:''}${articlesBy(a).length?`\n\nArticles: ${articlesBy(a).map(x=>`[${liveTitle(x)}](${abs(`/journal/${x.slug}`)})`).join('; ')}`:''}`).join('\n\n')}

## Articles

${feedArticles.map(a=>`### ${liveTitle(a)}\n\nURL: ${abs(`/journal/${a.slug}`)} · ${a.category} · ${a.date}\n\n${a.sections.map(s=>`#### ${s.heading}\n\n${s.paragraphs.join('\n\n')}`).join('\n\n')}`).join('\n\n')}
`;
}
