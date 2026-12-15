import type {Metadata} from 'next';
import Link from 'next/link';
import {pageMeta, Crumbs, JsonLd, abs, SITE_URL} from '@/lib/seo';
import {Shell} from '../../site';
import {BookCallButton} from '@/components/booking/BookCall';
import {getAuthor, authorPath, jobTitleText} from '@/lib/authors';
import {registeredDate} from '@/lib/lastmod';
import './geo.css';
import {PREVIEW as SYNUP_PREVIEW} from '@/app/work/synup/copy';

const synupStudy = !SYNUP_PREVIEW || process.env.VERCEL_ENV !== 'production';

const TITLE = 'Generative Engine Optimization Services & Agency | Nakama Growth';
const DESCRIPTION = 'Generative engine optimization services for SaaS, tech and AI. We audit where AI names your competitors, then build product context and sources ChatGPT, Perplexity, Gemini and Google AI Overviews cite.';
const META_DESCRIPTION = 'Nakama Growth is a GEO agency for SaaS, tech and AI. We audit where AI names your competitors and build the sources ChatGPT, Perplexity and AI Overviews cite.';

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
] as const;

type Client = (typeof clients)[number];
const synup = clients[0];
const staragile = clients[3];

/** Proof numbers are copied exactly from app/work/synup/copy.ts and app/work/staragile/copy.ts. If either case study changes, update these cards in the same PR. */
const proofCards: {client: Client; stat: string; detail: string; href: string; label: string}[] = [
 {
  client: synup,
  stat: 'Named in 95 AI answers, 38 of them first',
  detail: 'Across 62 distinct buyer searches on Google AI Overviews, AI Mode, ChatGPT and Perplexity. Dated screenshots captured weekly, 24 August to 29 November 2026.',
  href: '/work/synup',
  label: 'Read the Synup case study',
 },
 {
  client: staragile,
  stat: 'Named first in 45 of 89 AI answers',
  detail: 'Across 23 of 48 tracked buyer queries on Google AI Overviews, AI Mode, ChatGPT and Perplexity, 19 August to 9 November 2026.',
  href: '/work/staragile',
  label: 'Read the StarAgile case study',
 },
];

/** What the engagement includes. Matches the plan list on /pricing, off-site work first. 10 rows. */
const included: [string, string][] = [
 ['Community participation', 'Reddit, Quora and forums, always disclosed.'],
 ['YouTube and video', 'Scripts, edits and short-form built so AI answers can cite the work.'],
 ['Medium, Substack and LinkedIn', 'Placements where your buyers read.'],
 ['Digital PR and listicles', 'Outreach to the sources AI engines cite.'],
 ['Review site presence', 'G2 and category review pages kept current.'],
 ['Competitor and source audit', 'Which sites AI trusts in your category, and where engines name rivals instead of you.'],
 ['Buyer prompt map', 'The exact questions your buyers ask AI.'],
 ['Editorial content', 'Answer-first articles, comparisons and buyer guides.'],
 ['AI visibility tracking', 'ChatGPT, Perplexity, Gemini and Google AI Overviews.'],
 ['Strategist, review and monthly report', 'One owner for your account, your sign-off before anything goes live, and a monthly evidence report on citations, mentions and next moves.'],
];

const compare: {row: string; geo: string; aeo: string; seo: string}[] = [
 {row: 'What it optimizes for', geo: 'Your brand being named and cited in generative AI answers.', aeo: 'Your own pages being the direct answer to a specific question.', seo: 'Pages ranking in search results.'},
 {row: 'Where it shows up', geo: 'ChatGPT, Perplexity, Gemini, Microsoft Copilot and Google AI Overviews and AI Mode.', aeo: 'Answer boxes, AI Overviews and assistant answers that quote a page.', seo: 'Classic blue-link results.'},
 {row: 'What success looks like', geo: 'Buyers asking AI to compare options see your brand named, ideally first.', aeo: 'A passage from your page is quoted as the answer.', seo: 'Rankings, clicks and traffic.'},
 {row: 'What Nakama Growth does', geo: 'Builds the third-party sources and product context AI engines cite.', aeo: 'Builds answer-first pages and FAQs on your own site.', seo: 'Not our offer. We work alongside your existing SEO.'},
];

const engines: [string, string, string][] = [
 ['ChatGPT', 'Leans on Bing results and third-party mentions.', 'We build Bing-visible sources, plus community and listicle presence.'],
 ['Google AI Overviews and AI Mode', 'Run several related searches behind one question.', 'We build topic and industry content clusters so each sub-question has a source.'],
 ['Gemini', 'Some responses are grounded on Google Search results and can show links.', 'We keep key pages crawlable and indexed in Google, and publish short, current facts it can link to.'],
 ['Microsoft Copilot', 'Grounded in Bing results.', 'We make key pages visible in Bing and earn the listicles and review pages Copilot cites.'],
];

const drivers = [
 'How many products or brands are in scope',
 'Which markets you sell into',
 'How many source types you need covered',
 'How much reporting you want',
] as const;

const faq: readonly (readonly [string, string, {href: string; label: string}?])[] = [
 ['How is GEO different from SEO?', 'GEO aims at being named and cited in generative answers, not only ranking blue links. Many teams need both. For scope on your category, get a GEO quote.'],
 ['What does a GEO agency do for SaaS?', 'A generative engine optimization agency maps the prompts your buyers ask AI, audits where competitors get named, then builds product context and third-party sources so ChatGPT, Perplexity, Gemini and Google AI Overviews can cite you. That is the Nakama Growth GEO engagement for SaaS, tech and AI teams. Get a GEO quote for scope on your category.'],
 ['Which AI engines do you cover?', 'ChatGPT, Perplexity, Gemini and Google AI Overviews. How often each cites a given source varies by tool and changes over time. We don’t promise a citation count.'],
 ['How long until we see citations?', 'It depends on your category, current sources and the engines buyers use. We start with an audit and set order from that; we don’t promise a fixed date. Get a GEO quote for what the first stretch would include.'],
 ['How do you measure GEO?', 'Citation and visibility tracking against the prompts that matter for your category, reported inside the Nakama Growth plan. Details on a quote or call.'],
 ['Do you work with non-SaaS brands?', 'This page is for SaaS, tech and AI companies. If you’re outside that, say so on a call and we’ll tell you honestly if we’re a fit.'],
 ['GEO vs AEO: which do I need?', 'If buyers already ask AI about your category and competitors get named, start with GEO. If you need answer-first pages and FAQs on your own site for specific questions, lean on AEO. Many teams use both. We’ll map the order on a quote or call.'],
 ['How does pricing work?', 'Custom scope under the Nakama Growth plan. Details and the quote form live on pricing. Get a GEO quote and we’ll price the modules that fit.'],
 ['What do generative engine optimization services include?', 'Our generative engine optimization services cover the off-site work AI answers draw on: community participation, YouTube and video, Medium, Substack and LinkedIn placements, digital PR and listicles, and review site presence. They also include a competitor and source audit, a buyer prompt map, answer-first content, AI visibility tracking, a dedicated strategist and a monthly evidence report. Nothing publishes without your sign-off.', {href: '#included', label: 'See the full list'}],
 ['How much do generative engine optimization services cost?', 'Nakama Growth does not publish a price, because scope depends on your company. The quote reflects how many products or brands are in scope, which markets you sell into, how many source types you need covered and how much reporting you want. Every partner gets the full Nakama Growth plan.', {href: '/journal/geo-aeo-pricing', label: 'Read our guide to GEO and AEO pricing'}],
 ['How do you measure the ROI of generative engine optimization services?', 'We track how often your brand is named, recommended and cited for your buyer prompts, which competitors appear instead and which sources the engines pull from. Where your analytics allow, we connect that to AI referral traffic and leads. We report the evidence monthly and do not promise a citation count or a fixed return.'],
 ['What does an AI visibility audit include?', 'An AI visibility audit runs your real buyer prompts through the AI engines you agree on and repeats each run. It records whether your brand is mentioned, recommended or cited, which competitors appear instead, which sites the engines pull from and what they get wrong about you. You get dated evidence and a fix list.', {href: '/services/ai-visibility-audit', label: 'See the AI visibility audit'}],
];

const PAGE_URL = abs('/services/geo');
const LDATE = registeredDate('/services/geo');
const yash = getAuthor('yash-kumar')!;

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
 mainEntity: faq.map(([name, text]) => ({'@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text}})),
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
      <p className="geo-loc">Based in Delhi, India, serving clients worldwide</p>
      <div className="geo-logos">
       <ul className="geo-hero-logos">
        {clients.map(c => (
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
        <p className="geo-result-stat">{card.stat}</p>
        <p className="geo-result-detail">{card.detail}</p>
        <Link className="geo-scent" href={card.href}>{card.label} →</Link>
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
     <h2>What our generative engine optimization services include</h2>
     <p className="geo-answer">Nakama Growth’s GEO engagement builds the third-party sources AI engines already draw on, then measures whether buyers see your brand named. It starts with off-site work: community, video, placements, digital PR and review sites. A competitor and source audit, buyer prompt map, answer-first content, tracking and a monthly evidence report support it.</p>
     <div className="geo-table-wrap">
      <table className="geo-table">
       <caption className="geo-sr">What the Nakama Growth GEO engagement includes</caption>
       <thead>
        <tr><th scope="col">Deliverable</th><th scope="col">What you get</th></tr>
       </thead>
       <tbody>
        {included.map(([name, body]) => (
         <tr key={name}>
          <th scope="row">{name === 'YouTube and video' ? <Link href="/services/youtube">{name}</Link> : name}</th>
          <td>{body}</td>
         </tr>
        ))}
       </tbody>
      </table>
     </div>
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

   <section className="geo-s geo-s-alt" id="geo-vs-seo-vs-aeo">
    <div className="geo-wrap">
     <p className="geo-idx">04 · Compare</p>
     <h2>GEO vs SEO vs AEO: what you are buying</h2>
     <p className="geo-answer">We sell GEO and AEO. SEO appears here as the contrast, because rankings and AI citations are different jobs and many teams need both.</p>
     <div className="geo-table-wrap">
      <table className="geo-table">
       <caption className="geo-sr">GEO compared with AEO and SEO</caption>
       <thead>
        <tr><th scope="col"><span className="geo-sr">Row</span></th><th scope="col">GEO</th><th scope="col">AEO</th><th scope="col">SEO</th></tr>
       </thead>
       <tbody>
        {compare.map(r => (
         <tr key={r.row}>
          <th scope="row">{r.row}</th>
          <td>{r.geo}</td>
          <td>{r.aeo}</td>
          <td>{r.seo}</td>
         </tr>
        ))}
       </tbody>
      </table>
     </div>
     <p className="geo-scents">
      <Link className="geo-scent" href="/journal/aeo-vs-seo-vs-geo">AEO vs SEO vs GEO →</Link>
      <Link className="geo-scent" href="/services/aeo">Our AEO services →</Link>
     </p>
    </div>
   </section>

   <section className="geo-s" id="engines">
    <div className="geo-wrap">
     <p className="geo-idx">05 · Engines</p>
     <h2>How we approach each AI engine</h2>
     <div className="geo-table-wrap">
      <table className="geo-table">
       <caption className="geo-sr">How Nakama Growth approaches each AI engine</caption>
       <thead>
        <tr><th scope="col">Engine</th><th scope="col">How it picks sources</th><th scope="col">What we do</th></tr>
       </thead>
       <tbody>
        {engines.map(([engine, how, doing]) => (
         <tr key={engine}>
          <th scope="row">{engine}</th>
          <td>{how}</td>
          <td>{doing}</td>
         </tr>
        ))}
       </tbody>
      </table>
     </div>
    </div>
   </section>

   <section className="geo-s geo-s-alt geo-problem">
    <div className="geo-wrap">
     <p className="geo-idx">06 · Problem</p>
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
     <p className="geo-answer">Nakama Growth quotes GEO work as one plan, with no tiers and no published price. Your quote depends on a few things, and every partner gets the full set of services from day one.</p>
     <ul className="geo-drivers">
      {drivers.map(d => <li key={d}>{d}</li>)}
     </ul>
     <p className="geo-scents">
      <QuoteLink className="geo-btn geo-btn-primary" />
      <Link className="geo-scent" href="/journal/geo-aeo-pricing">Read our guide to GEO and AEO pricing →</Link>
     </p>
    </div>
   </section>

   <section className="geo-s" id="expert">
    <div className="geo-wrap">
     <p className="geo-idx">09 · Who leads it</p>
     <h2>Led by {yash.name}</h2>
     <div className="geo-expert">
      {/* eslint-disable-next-line @next/next/no-img-element -- fixed 160px portrait from the author data */}
      <img src={yash.image.src} alt={yash.image.alt} width={160} height={160} loading="lazy" decoding="async" />
      <div>
       <p className="geo-expert-name">{yash.name}</p>
       <p className="geo-expert-role">{jobTitleText(yash)}, Nakama Growth</p>
       <p className="geo-body">{yash.bio[0]}</p>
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
        <p>{a}</p>
        {link ? <p className="geo-faq-link"><Link href={link.href}>{link.label} →</Link></p> : null}
       </details>
      ))}
     </div>
    </div>
   </section>

   <section className="geo-s geo-wl-s">
    <div className="geo-wrap">
     <div className="geo-wl">
      <span>Agency? Nakama Growth delivers GEO white-label for partners.</span>
      <Link href="/white-label">White-label →</Link>
     </div>
    </div>
   </section>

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
