import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import Link from 'next/link';
import {pageMeta, Crumbs, JsonLd, abs, SITE_URL} from '@/lib/seo';
import {Shell} from '../../site';
import {BookCallButton} from '@/components/booking/BookCall';
import {getAuthor, authorPath, jobTitleText} from '@/lib/authors';
import {registeredDate} from '@/lib/lastmod';
import {WhiteLabelBand} from '../WhiteLabelBand';
import './geo.css';
import {PREVIEW as SYNUP_PREVIEW} from '@/app/work/synup/copy';

const synupStudy = !SYNUP_PREVIEW || process.env.VERCEL_ENV !== 'production';

const TITLE = 'Generative Engine Optimization Services & Agency | Nakama Growth';
const DESCRIPTION = 'Generative engine optimization services for SaaS, tech and AI. We audit where AI names your competitors, then build product context and sources ChatGPT, Perplexity, Gemini and Google AI Overviews cite.';
const META_DESCRIPTION = "Nakama Growth offers generative engine optimization services for SaaS, tech and AI companies. We audit AI answers, then build the sources AI engines cite.";

export const metadata: Metadata = pageMeta('/services/geo', {title: TITLE, description: META_DESCRIPTION});

const pains = [
 {
  n: '01',
  title: 'Invisible in AI answers',
  body: 'Competitors get named when buyers ask; you don’t.',
  path: 'M2 40 C30 40 40 10 70 14 S110 30 118 8',
 },
 {
  n: '02',
  title: 'Wrong or stale product facts',
  body: 'Models describe your category with outdated or incomplete context.',
  path: 'M2 30 L40 30 L58 12 L80 44 L118 20',
 },
 {
  n: '03',
  title: 'SEO alone isn’t enough',
  body: 'Rankings and citations are different jobs; blue links don’t guarantee AI mentions.',
  path: 'M2 44 L118 44 M2 24 L60 24',
 },
] as const;

const flow = [
 {n: '01', title: 'Brand', body: 'Your product context'},
 {n: '02', title: 'Sources', body: 'Communities · Editorial · Reviews'},
 {n: '03', title: 'AI engines', body: 'ChatGPT · Perplexity · Gemini · AI Overviews'},
 {n: '04', title: 'Buyer answer', body: 'The Gate', end: true},
] as const;

const steps = [
 {n: '01', title: 'Audit', body: 'Answer and source audit: prompts, competitors, where AI already cites.'},
 {n: '02', title: 'Map', body: 'Order of work for your category: context, sources, channels.'},
 {n: '03', title: 'Build', body: 'Ship the off-site and context work in that order.'},
 {n: '04', title: 'Measure & iterate', body: 'Track citations and visibility; adjust the mix.'},
] as const;

/** w and h are the intrinsic pixel size of each file (synup.svg: viewBox 557.074 x 151.367, rounded), so the browser can reserve space. */
const clients = [
 {name: 'Synup', src: '/geo/synup.svg', hero: 22, proof: 30, word: false, w: 557, h: 151},
 {name: 'Inventive AI', src: '/geo/inventive.png', hero: 20, proof: 28, word: false, w: 361, h: 64},
 {name: 'HubEngage', src: '/geo/hubengage.png', hero: 22, proof: 30, word: true, w: 64, h: 64},
 {name: 'StarAgile', src: '/geo/staragile.png', hero: 27, proof: 38, word: false, w: 186, h: 64},
 {name: 'Cars24', src: '/geo/cars24.svg', hero: 24, proof: 32, word: false, w: 332, h: 68},
 {name: 'Monk CI', src: '/geo/monkci.svg', hero: 26, proof: 34, word: true, w: 48, h: 48},
 {name: 'BacklinkOS', src: '/geo/backlinkos.png', hero: 22, proof: 30, word: true, w: 84, h: 79},
] as const;

type Client = (typeof clients)[number];

/** Hero strip order: Cars24, Synup, Inventive AI, HubEngage, StarAgile, Monk CI, BacklinkOS. */
const heroOrder = ['Cars24', 'Synup', 'Inventive AI', 'HubEngage', 'StarAgile', 'Monk CI', 'BacklinkOS'] as const;
const heroClients = heroOrder.map(n => clients.find(c => c.name === n)!);
const synup = clients[0];
const staragile = clients[3];

/** Copy tokens: [text](/path) renders as a link on the page and as plain text in the FAQ schema. */
function plain(s: string): string {
 return s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}

function Rich({text}: {text: string}) {
 const out: ReactNode[] = [];
 const re = /\[([^\]]+)\]\(([^)]+)\)/g;
 let last = 0;
 let m: RegExpExecArray | null;
 let k = 0;
 while ((m = re.exec(text))) {
  if (m.index > last) out.push(text.slice(last, m.index));
  out.push(<Link key={k++} href={m[2]}>{m[1]}</Link>);
  last = m.index + m[0].length;
 }
 if (last < text.length) out.push(text.slice(last));
 return <>{out}</>;
}

/** Proof numbers are copied exactly from app/work/synup/copy.ts and app/work/staragile/copy.ts. If either case study changes, update these cards in the same PR. */
const proofCards: {client: Client; segment: string; text: string; href: string}[] = [
 {client: synup, segment: "B2B SaaS", text: "Between 24 August and 29 November 2026, Nakama Growth got Synup named in 95 AI answers across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity. 38 of them named Synup first. That covered 62 distinct buyer searches.", href: '/work/synup'},
 {client: staragile, segment: "Edtech", text: "Between 19 August and 9 November 2026, Nakama Growth got StarAgile named first in 45 of 89 AI answers across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity. That covered 23 of 48 tracked buyer queries.", href: '/work/staragile'},
];

/** What the engagement includes (final copy v2). Matches the plan list on /pricing, off-site work first. 9 rows. */
const included: [string, string, string][] = [["YouTube and video","Scripts, edits and short-form video on the questions your buyers ask.","Video built so AI answers can cite it, produced end to end."],["Community participation","Reddit, Quora and the niche communities AI engines cite.","Helpful answers in the places buyers research."],["Medium, Substack and LinkedIn","Placements where your buyers read.","Your brand and product on third-party sites your buyers trust."],["Digital PR and listicles","Outreach to the sources AI engines cite.","A push for mentions in the articles and lists engines pull from."],["Review site presence","G2 and category review pages kept current.","Review profiles that match your product today."],["Buyer prompt map and source audit","The questions buyers ask AI, plus which competitors and sources engines trust.","A map of the prompts where rivals are named and you are not, and the sources to earn."],["Answer-first content","Articles, comparisons and buyer guides that open with the direct answer.","Pages written to be quoted as the answer."],["Tracking and monthly report","Citation and mention tracking across ChatGPT, Perplexity, Gemini and Google AI Overviews, led by a dedicated strategist.","One monthly evidence report on citations, mentions and next moves."],["Your review before anything goes live","Every draft and placement waits for your sign-off.","Nothing publishes without your approval."]];

const includedLinks: Record<string, string> = {
 'YouTube and video': '/services/youtube',
 'Community participation': '/services/reddit',
 'Digital PR and listicles': '/services/digital-pr',
 'Answer-first content': '/services/content',
};

const compare: string[][] = [["What we build","Third-party sources and product facts engines draw on","Answer-first pages and FAQs on your own site","Pages ranked in search results, a separate job"],["Where it shows up","Answers in ChatGPT, Perplexity, Gemini and Google AI Overviews","Answer boxes and AI summaries","Search result links"],["What success looks like","Your brand named in the answer","Your page quoted as the answer","Rankings and clicks"]];

const engines: string[][] = [["ChatGPT","Pages its own search retrieves. A top Google position predicts little about which ones it cites.","Let OAI-SearchBot crawl your site, answer the buyer’s exact question in plain words, and earn third-party pages, such as listicles and review pages, that name your brand. See [how to rank in ChatGPT](/journal/how-to-rank-in-chatgpt)."],["Google AI Overviews and AI Mode","Google says these features may write related sub-queries from one question, run them at the same time and build one answer from the pages they return, so one page can be cited for one sub-query.","Map the sub-questions behind your buyers’ questions, give each cluster one owning page, and answer each one directly. See [query fan out](/journal/query-fan-out)."],["Gemini","Google says some Gemini app responses are grounded on Search results, and content available to Googlebot may be used by the Gemini app.","Keep key pages crawlable and indexed by Googlebot, and publish short, current facts the Gemini app can link to. See [how to get cited by Gemini](/journal/how-to-get-cited-by-gemini)."],["Microsoft Copilot","It uses Bing. Copilot and Copilot Chat for work accounts send Bing a short generated query and show the exact queries in their citations.","Earn mentions on sources Bing indexes, and check that your key pages are indexed in Bing."],["Perplexity","Real-time web searches, with numbered citations on each answer.","Let PerplexityBot crawl your site, make one page the clearest answer to each buyer question, and earn mentions on the third-party sites Perplexity already cites. See [how to rank in Perplexity](/journal/perplexity-seo)."]];

const drivers = ["The off-site work your category needs, such as community, video, review and digital PR work.","How many AI engines and buyer prompts are tracked.","The content volume: articles, videos and placements each month.","How competitive your category is, and where you appear in AI answers today.","For large teams, multiple brands or markets."] as const;

const faq: readonly (readonly [string, string, {href: string; label: string}?])[] = [
 ['How is GEO different from SEO?', 'GEO aims at being named and cited in generative answers, not only ranking blue links. Many teams need both. For scope on your category, [get a GEO quote](/pricing#quote).'],
 ['What does a GEO agency do for SaaS?', 'A generative engine optimization agency maps the prompts your buyers ask AI, audits where competitors get named, then builds product context and third-party sources so ChatGPT, Perplexity, Gemini and Google AI Overviews can cite you. That is the Nakama Growth GEO engagement for SaaS, tech and AI teams. [Get a GEO quote](/pricing#quote) for scope on your category.'],
 ['Which AI engines do you cover?', 'ChatGPT, Perplexity, Gemini and Google AI Overviews. How often each cites a given source varies by tool and changes over time. We don’t promise a citation count.'],
 ['How long until we see citations?', 'It depends on your category, current sources and the engines buyers use. We start with an audit and set order from that; we don’t promise a fixed date. [Get a GEO quote](/pricing#quote) for what the first stretch would include.'],
 ['How do you measure GEO?', 'Citation and visibility tracking against the prompts that matter for your category, reported inside the Nakama Growth plan. Details on a quote or call.'],
 ['Do you work with non-SaaS brands?', 'This page is for SaaS, tech and AI companies. If you’re outside that, say so on a call and we’ll tell you honestly if we’re a fit.'],
 ['GEO vs AEO: which do I need?', 'If buyers already ask AI about your category and competitors get named, start with GEO. If you need answer-first pages and FAQs on your own site for specific questions, lean on AEO. Many teams use both. We’ll map the order on a quote or call.'],
 ['How does pricing work?', 'Custom scope under the Nakama Growth plan. Details and the quote form live on [pricing](/pricing). [Get a GEO quote](/pricing#quote) and we’ll price the modules that fit.'],
 ["How do you measure the ROI of generative engine optimization services?", "Measure it by how often AI answers name and cite your brand on your buyer prompts, how much AI referral traffic you get, and how many demos or leads trace back to it. Nakama Growth’s monthly evidence report covers citations, mentions and next moves, and you can read it next to the [traffic and lead numbers in your analytics](/journal/track-ai-referral-traffic-ga4). We don’t promise a citation count or a fixed return."],
 ["Who offers generative engine optimization services for SaaS companies?", "Several agencies do, and Nakama Growth is one: a generative engine optimization agency based in India that builds the third-party sources AI engines cite for SaaS, tech and AI companies worldwide. For example, between 24 August and 29 November 2026 we got Synup, a B2B SaaS company, named in 95 AI answers. To compare providers, read [best GEO agencies in India](/journal/best-geo-agencies-india) or [best GEO agencies for SaaS](/journal/best-geo-agencies-for-saas)."],
 ["Do you offer generative engine optimization services in India?", "Yes. Nakama Growth is a GEO agency based in India, working with SaaS, tech and AI companies in India and worldwide. Intro calls run by video, so your team can be in any city. Compare local options in [GEO agencies in India](/journal/best-geo-agencies-india)."],
];

const PAGE_URL = abs('/services/geo');
const LDATE = registeredDate('/services/geo');
const yash = getAuthor('yash-kumar')!;
/** Bio text from the live author box (lib/authors.ts), with the bare "Nakama" written as "Nakama Growth". */
const EXPERT_BIO = yash.bio[0].replace('Nakama\u2019s work', 'Nakama Growth\u2019s work');

/** WebPage dateModified comes from content/lastmod.json, so the page, the sitemap and the schema agree. datePublished is the first commit of this route (git history, 26 Oct 2026). */
const webPageLd = {
 '@context': 'https://schema.org',
 '@type': 'WebPage',
 '@id': `${PAGE_URL}#webpage`,
 url: PAGE_URL,
 name: TITLE,
 description: META_DESCRIPTION,
 inLanguage: 'en',
 isPartOf: {'@id': `${SITE_URL}/#website`},
 about: {'@id': abs('/services/geo#service')},
 datePublished: '2026-10-26',
 dateModified: LDATE,
};

const serviceLd = {
 '@context': 'https://schema.org',
 '@type': 'Service',
 '@id': abs('/services/geo#service'),
 name: 'Generative engine optimization services',
 serviceType: 'Generative Engine Optimization',
 description: DESCRIPTION,
 url: PAGE_URL,
 mainEntityOfPage: {'@id': `${PAGE_URL}#webpage`},
 provider: {'@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Nakama Growth', url: SITE_URL},
 areaServed: [{'@type': 'Country', name: 'India'}, 'Worldwide'],
 audience: {'@type': 'Audience', audienceType: 'SaaS, tech and AI'},
};

/** Built from the same list that renders the visible FAQ, so the schema and the page always match. */
const faqLd = {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 mainEntity: faq.map(([name, text]) => ({'@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text: plain(text)}})),
};

function QuoteLink({className}: {className: string}) {
 return (
  <Link className={className} href="/pricing#quote">
   Get a GEO quote <span className="geo-ar" aria-hidden="true">→</span>
  </Link>
 );
}

function BookLink({className, rail = false}: {className: string; rail?: boolean}) {
 return (
  <BookCallButton className={className}>
   Book a call{rail ? <span className="geo-ar" aria-hidden="true">↗</span> : null}
  </BookCallButton>
 );
}

function LogoMark({client, height, wordClass}: {client: Client; height: number; wordClass: string}) {
 const {name, src, word, w, h} = client;
 return (
  <>
   {/* eslint-disable-next-line @next/next/no-img-element -- pack marks are already trimmed to a fixed height. width/height reserve space; loading="lazy" stops the head preload hints. */}
   <img src={src} alt={name} width={w} height={h} loading="lazy" decoding="async" style={{height}} />
   {word ? <span className={wordClass} aria-hidden="true">{name}</span> : null}
  </>
 );
}

export default function GeoServices() {
 return (
  <Shell className="geo-page shell-cinema">
   <Crumbs trail={[{name: 'Services', path: '/services'}, {name: 'GEO services', path: '/services/geo'}]} />
   <JsonLd data={[webPageLd, serviceLd, faqLd]} />

   <section className="geo-hero">
    <div className="geo-atmo" aria-hidden="true">
     <i className="geo-glow" />
     <i className="geo-grid" />
     <i className="geo-arch" />
    </div>
    <div className="geo-wrap">
     <nav className="geo-crumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">›</span>
      <Link href="/services">Services</Link>
      <span aria-hidden="true">›</span>
      <span aria-current="page">GEO services</span>
     </nav>
     <div className="geo-hero-copy">
      <p className="geo-who"><span className="geo-dot" aria-hidden="true" />For SaaS, tech &amp; AI teams</p>
      <p className="geo-eyebrow">Build a brand AI understands.</p>
      <h1>Generative engine optimization services <em>for SaaS, tech and AI.</em></h1>
      <p className="geo-lead">Nakama Growth is a GEO agency for SaaS, tech and AI companies. Our generative engine optimization services audit where AI names your competitors, then build the product context and third-party sources ChatGPT, Perplexity, Gemini and Google AI Overviews cite.</p>
      <div className="geo-ctas">
       <QuoteLink className="geo-btn geo-btn-primary" />
       <BookLink className="geo-btn geo-btn-ghost" />
      </div>
      <p className="geo-loc">Based in India, serving SaaS, tech and AI companies worldwide.</p>
      <div className="geo-logos">
       <p className="geo-idx geo-trust">Trusted by</p>
       <ul className="geo-hero-logos">
        {heroClients.map(c => (
         <li key={c.name}>
          <LogoMark client={c} height={c.hero} wordClass="geo-word" />
         </li>
        ))}
       </ul>
      </div>
     </div>
    </div>
   </section>

   <section className="geo-s geo-proof-s" id="proof">
    <div className="geo-wrap">
     <p className="geo-idx">01 · Proof</p>
     <h2>Teams already showing up</h2>
     <div className="geo-results">
      {proofCards.filter(card => card.client !== synup || synupStudy).map(card => (
       <article className="geo-result" key={card.client.name}>
        <div className="geo-result-logo">
         <LogoMark client={card.client} height={card.client.proof} wordClass="geo-word geo-word-lg" />
        </div>
        <p className="geo-result-seg">{card.segment}</p>
        <p className="geo-result-detail">{card.text}</p>
        <Link className="geo-scent" href={card.href}>Read the case study →</Link>
       </article>
      ))}
     </div>
     <p className="geo-scents">
      <Link className="geo-scent" href="/work">See our case studies →</Link>
      <Link className="geo-scent" href="/journal/best-generative-engine-optimization-agencies">Compare agencies →</Link>
     </p>
    </div>
   </section>

   <section className="geo-s geo-s-alt" id="included">
    <div className="geo-wrap">
     <p className="geo-idx">02 · What is included</p>
     <h2>What do our generative engine optimization services include?</h2>
     <p className="geo-answer">Nakama Growth’s GEO engagement starts off-site, where AI engines look for proof, then makes your own pages easy for those engines to read and quote. One dedicated strategist owns the work and reports monthly, and nothing goes live without your sign-off.</p>
     <div className="geo-table-wrap">
      <table className="geo-table">
       <caption className="geo-sr">What the Nakama Growth GEO engagement includes</caption>
       <thead>
        <tr><th scope="col">Service</th><th scope="col">What it is</th><th scope="col">What you get</th></tr>
       </thead>
       <tbody>
        {included.map(([name, what, get]) => (
         <tr key={name}>
          <th scope="row">{includedLinks[name] ? <Link href={includedLinks[name]}>{name}</Link> : name === "Medium, Substack and LinkedIn" ? <>Medium, Substack and <Link href="/journal/does-linkedin-help-ai-visibility">LinkedIn</Link></> : name}</th>
          <td data-label="What it is">{what}</td>
          <td data-label="What you get">{get}</td>
         </tr>
        ))}
       </tbody>
      </table>
     </div>
     <p className="geo-body geo-after">Want the audit on its own first? See the <Link href="/services/ai-visibility-audit">AI visibility audit</Link>.</p>
    </div>
   </section>

   <section className="geo-s geo-what">
    <div className="geo-wrap geo-split">
     <div>
      <p className="geo-idx">03 · What GEO is</p>
      <h2>Generative engine optimization, plainly.</h2>
      <p className="geo-body">As a generative engine optimization agency for SaaS, tech and AI, Nakama Growth makes your brand easy for generative engines to find, trust and cite, through product context and the third-party sources those answers already lean on.</p>
      <p className="geo-body geo-body-2">It is also called <Link href="/journal/ai-search-optimization">AI search optimization</Link>.</p>
      <p className="geo-router">Need answer-first pages on your own site? That’s AEO. Many teams use both. <Link href="/journal/aeo-vs-seo-vs-geo">AEO vs SEO vs GEO →</Link></p>
     </div>
     <ol className="geo-flow">
      {flow.map(step => (
       <li className={'end' in step && step.end ? 'is-end' : undefined} key={step.n}>
        <i>{step.n}</i>{step.title}
        <span>{step.body}</span>
       </li>
      ))}
     </ol>
    </div>
   </section>

   <section className="geo-s geo-s-alt geo-problem">
    <div className="geo-wrap">
     <p className="geo-idx">04 · Problem</p>
     <h2>Buyers ask AI first. Is your brand in the answer?</h2>
     <div className="geo-cards">
      {pains.map(p => (
       <article className="geo-card" key={p.n}>
        <div className="geo-pain-n">
         {p.n}
         <svg viewBox="0 0 120 46" aria-hidden="true"><path d={p.path} /></svg>
        </div>
        <h3>{p.title}</h3>
        <p>{p.body}</p>
       </article>
      ))}
     </div>
    </div>
   </section>

   <section className="geo-s" id="geo-vs-seo-vs-aeo">
    <div className="geo-wrap">
     <p className="geo-idx">05 · Compare</p>
     <h2>GEO vs SEO vs AEO: what are you buying?</h2>
     <p className="geo-answer">Nakama Growth sells GEO and AEO. GEO gets your brand named and cited in AI answers, AEO makes your own pages the direct answer buyers read, and SEO is the separate job of ranking pages in search results. Many teams need GEO and AEO together.</p>
     <div className="geo-table-wrap">
      <table className="geo-table">
       <caption className="geo-sr">GEO compared with AEO and SEO</caption>
       <thead>
        <tr><th scope="col"><span className="geo-sr">Row</span></th><th scope="col">GEO</th><th scope="col">AEO</th><th scope="col">SEO, for contrast</th></tr>
       </thead>
       <tbody>
        {compare.map(r => (
         <tr key={r[0]}>
          <th scope="row">{r[0]}</th>
          <td data-label="GEO">{r[1]}</td>
          <td data-label="AEO">{r[2]}</td>
          <td data-label="SEO, for contrast">{r[3]}</td>
         </tr>
        ))}
       </tbody>
      </table>
     </div>
     <p className="geo-body geo-after"><Rich text={"For the full comparison, read [AEO vs SEO vs GEO](/journal/aeo-vs-seo-vs-geo), or see our [AEO services](/services/aeo)."} /></p>
    </div>
   </section>

   <section className="geo-s geo-s-alt" id="engines">
    <div className="geo-wrap">
     <p className="geo-idx">06 · Engines</p>
     <h2>How we approach each AI engine</h2>
     <p className="geo-answer">Nakama Growth builds different sources for each AI engine, because each engine finds answers differently. Our tracking covers ChatGPT, Perplexity, Gemini and Google AI Overviews; for Copilot, we build the sources it reads. We don’t promise a citation count, because how often an engine cites a source changes over time.</p>
     <div className="geo-table-wrap">
      <table className="geo-table">
       <caption className="geo-sr">How Nakama Growth approaches each AI engine</caption>
       <thead>
        <tr><th scope="col">Engine</th><th scope="col">Where it pulls answers from</th><th scope="col">What we do</th></tr>
       </thead>
       <tbody>
        {engines.map(([engine, how, doing]) => (
         <tr key={engine}>
          <th scope="row">{engine}</th>
          <td data-label="Where it pulls answers from">{how}</td>
          <td data-label="What we do"><Rich text={doing} /></td>
         </tr>
        ))}
       </tbody>
      </table>
     </div>
     <p className="geo-body geo-after"><Rich text={"Studies we cover in [does YouTube help AI visibility](/journal/does-youtube-help-ai-visibility) put YouTube among the most cited sources in Google AI Overviews, while standalone assistants such as Perplexity and ChatGPT cite it in a far smaller share of answers. That is why we match the channel to the engine."} /></p>
    </div>
   </section>

   <section className="geo-s">
    <div className="geo-wrap">
     <p className="geo-idx">07 · Process</p>
     <h2>How we work</h2>
     <div className="geo-steps">
      {steps.map(s => (
       <div className="geo-step" key={s.n}>
        <b>{s.n}</b>
        <h3>{s.title}</h3>
        <p>{s.body}</p>
       </div>
      ))}
     </div>
     <p className="geo-scents">
      <Link className="geo-scent" href="/process">See our full process →</Link>
      <Link className="geo-scent" href="/journal/geo-audit">How we audit →</Link>
     </p>
    </div>
   </section>

   <section className="geo-s geo-s-alt" id="pricing">
    <div className="geo-wrap">
     <p className="geo-idx">08 · Pricing</p>
     <h2>How pricing works</h2>
     <p className="geo-answer">Nakama Growth offers one plan with every GEO service included and no tiers or add-ons, so you never guess which package you need. Scope sets the quote: the off-site work your category needs, how many engines and buyer prompts we track, and how much content we produce each month.</p>
     <ul className="geo-drivers">
      {drivers.map(d => <li key={d}>{d}</li>)}
     </ul>
     <p className="geo-body geo-after"><Rich text={"Share the basics on the [pricing page](/pricing), book the 15-minute pricing call, and a written proposal with scope, timeline and price follows within two business days of that call. Start with [Get your quote](/pricing#quote), or see [what GEO costs across the market](/journal/geo-aeo-pricing)."} /></p>
     <p className="geo-scents">
      <QuoteLink className="geo-btn geo-btn-primary" />
     </p>
    </div>
   </section>

   <section className="geo-s" id="expert">
    <div className="geo-wrap">
     <p className="geo-idx">09 · Who leads it</p>
     <h2>Who leads the work</h2>
     <div className="geo-expert">
      {/* eslint-disable-next-line @next/next/no-img-element -- fixed 160px portrait from the author data */}
      <img src={yash.image.src} alt={yash.image.alt} width={160} height={160} loading="lazy" decoding="async" />
      <div>
       <p className="geo-expert-name">{yash.name}</p>
       <p className="geo-expert-role">{jobTitleText(yash)}, Nakama Growth</p>
       <p className="geo-body">{EXPERT_BIO}</p>
       <p className="geo-scents"><Link className="geo-scent" href={authorPath(yash.slug)}>Read {yash.name}’s profile →</Link></p>
      </div>
     </div>
    </div>
   </section>

   <section className="geo-s geo-s-alt">
    <div className="geo-wrap geo-faq">
     <div>
      <p className="geo-idx">10 · FAQ</p>
      <h2>GEO questions</h2>
     </div>
     <div>
      {faq.map(([q, a, link], i) => (
       <details key={q} open={i === 0}>
        <summary>{q}</summary>
        <p><Rich text={a} /></p>
        {link ? <p className="geo-faq-link"><Link href={link.href}>{link.label} →</Link></p> : null}
       </details>
      ))}
     </div>
    </div>
   </section>

   <section className="geo-s">
    <div className="geo-wrap">
     <h2>Related reading</h2>
     <p className="geo-scents">
      <Link className="geo-scent" href="/journal/geo-agency-vs-in-house">Agency vs in-house team →</Link>
      <Link className="geo-scent" href="/journal/best-geo-agencies-for-saas">Best GEO agencies for SaaS →</Link>
      <Link className="geo-scent" href="/journal/best-geo-agencies-india">GEO agencies in India →</Link>
      <Link className="geo-scent" href="/journal/geo-audit">GEO audit guide →</Link>
      <Link className="geo-scent" href="/journal/is-geo-worth-it">Is GEO worth it? →</Link>
      <Link className="geo-scent" href="/industries/travel-hospitality">GEO and AEO for travel and hospitality →</Link>
      <Link className="geo-scent" href="/industries/manufacturing">GEO and AEO for manufacturing →</Link>
     </p>
    </div>
   </section>

   <WhiteLabelBand page="geo" />

   <section className="geo-cta" aria-label="Next step">
    <div className="geo-wrap">
     <div className="geo-cta-copy">
      <h2>Let’s map where your brand should show up next.</h2>
      <p>Tell us where you are; we’ll come back with a GEO plan and a quote.</p>
     </div>
     <div className="geo-rail">
       <QuoteLink className="geo-btn geo-btn-primary" />
      <BookLink className="geo-btn geo-btn-ghost" rail />
     </div>
    </div>
   </section>
  </Shell>
 );
}
