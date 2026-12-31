import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import Link from 'next/link';
import {pageMeta, JsonLd, abs, SITE_URL} from '@/lib/seo';
import {Shell} from '../../site';
import {BookCallButton} from '@/components/booking/BookCall';
import {getAuthor, authorPath, jobTitleText} from '@/lib/authors';
import {registeredDate} from '@/lib/lastmod';
import {WhiteLabelBand} from '../WhiteLabelBand';
import './aeo.css';
import {PREVIEW as SYNUP_PREVIEW} from '@/app/work/synup/copy';

const synupStudy = !SYNUP_PREVIEW || process.env.VERCEL_ENV !== 'production';

const TITLE = 'AEO Services for SaaS, Tech and AI Companies | Nakama Growth';
const DESCRIPTION = 'AEO services for SaaS, tech and AI companies from Nakama Growth. We rebuild your key pages to answer buyer questions first, so AI answers can quote them.';

export const metadata: Metadata = pageMeta('/services/aeo', {title: TITLE, description: DESCRIPTION});

const PAGE_URL = abs('/services/aeo');
/** One date for the visible "Last updated" line, WebPage dateModified and the sitemap: content/lastmod.json. */
const LDATE = registeredDate('/services/aeo');
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LDATE_TEXT = (() => {
 const [y, m, d] = LDATE.split('-').map(Number);
 return `${d} ${MONTHS[m - 1]} ${y}`;
})();

/** w and h are the intrinsic pixel size of each file, so the browser can reserve space. CSS sets the shown height. */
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

/** Hero strip order, same as /services/geo: Cars24, Synup, Inventive AI, HubEngage, StarAgile, Monk CI, BacklinkOS. Logos only. */
const heroOrder = ['Cars24', 'Synup', 'Inventive AI', 'HubEngage', 'StarAgile', 'Monk CI', 'BacklinkOS'] as const;
const heroClients = heroOrder.map(n => clients.find(c => c.name === n)!);
const synup = clients[0];
const staragile = clients[3];

/** Word for word from live /services/geo (17 Dec 2026). Results in AI answers from Nakama Growth's work for these clients. */
const proofCards: {client: Client; segment: string; text: string; href: string}[] = [
 {client: synup, segment: 'B2B SaaS', text: 'Between 24 August and 29 November 2026, Nakama Growth got Synup named in 95 AI answers across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity. 38 of them named Synup first. That covered 62 distinct buyer searches.', href: '/work/synup'},
 {client: staragile, segment: 'Edtech', text: 'Between 19 August and 9 November 2026, Nakama Growth got StarAgile named first in 45 of 89 AI answers across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity. That covered 23 of 48 tracked buyer queries.', href: '/work/staragile'},
];

/** Section 02 table. These names live in the visible table only, not in schema. */
const included: [string, string, string][] = [
 ['Buyer question map', 'The questions your buyers ask before they book a demo, drawn from real sales and support questions and from search.', 'A map of which questions your site answers today and which it misses.'],
 ['Answer-first page builds', 'Rewrites of your pricing, integration, comparison and use-case pages so each one opens with a direct answer.', 'Pages that answer the buyer question in their first lines, in words an AI answer can quote.'],
 ['Buyer FAQ blocks', 'FAQs built from real sales and support questions, not filler.', 'Short, plain answers on the pages where buyers look for them.'],
 ['On-site structure', 'Crawl, render, snippet and AI crawler access checks, including Bing for Copilot, plus clean Service, FAQ and breadcrumb markup as hygiene.', 'Pages that search engines and AI crawlers can reach, read and quote.'],
 ['Internal links', 'Links that take a reader from a question to the page that answers it.', 'A clear path from every target question to its answer page.'],
 ['Answer coverage check', 'A check of which target questions your site now answers and what shipped.', 'Coverage and shipped pages, set out in the monthly evidence report.'],
];

const problems = [
 {n: '01', title: 'The answer sits too deep', body: 'The answer a buyer needs sits in a help doc or a PDF, so the AI answer quotes a page that says it up front.'},
 {n: '02', title: 'A competitor answers first', body: 'A rival’s page opens with the direct answer to the buyer’s question, so that is the page AI tools quote.'},
 {n: '03', title: 'Your FAQ answers the wrong questions', body: 'Your FAQ covers questions nobody asked, while the questions buyers actually ask go unanswered.'},
] as const;

/** Section 05 table. The GEO column is plain text on purpose: the page's one /services/geo link sits in section 03. */
const compareCols = ['AEO (this page)', 'GEO', 'SEO'] as const;
const compare: [string, string, string, string][] = [
 ['The job', 'Helps your own pages get cited in AI answers', 'Gets your brand named in AI answers through sources off your site', 'Ranks pages in search results'],
 ['Where the work happens', 'Your own site: pricing, comparison, integration and use-case pages', 'Third-party sources such as review sites, communities, articles and video', 'Your site and the links pointing to it'],
 ['What you get', 'Answer-first pages, buyer FAQs and a monthly evidence report', 'Mentions and citations on the sources AI answers draw from', 'Rankings and organic traffic from search results'],
 ['Who it suits', 'Teams whose pages don’t yet answer the questions buyers ask', 'Teams that AI answers leave out, even when their pages are strong', 'A separate job, often run by your SEO team or agency'],
];

const steps = [
 {n: '01', title: 'Discovery', body: 'We learn your product, your buyers and the questions your sales and support teams hear most. Your team gives us site access and time with someone who knows your customers. You receive the buyer question map: the questions that matter, and which ones your site answers today.'},
 {n: '02', title: 'Answer map', body: 'We audit your site against those questions and note which pages answer them, which bury the answer and which miss it. You review the findings with your strategist. You receive a prioritized gap list that sets the order of the work.'},
 {n: '03', title: 'Build', body: 'We rewrite and build the answer-first pages, FAQs and internal links, starting with the pages closest to a buying decision. Your team reviews every draft, and nothing publishes without your sign-off. You receive shipped pages, live on your site.'},
 {n: '04', title: 'Measure', body: 'We check which target questions your site now answers and whether AI answers name your brand for them. You see what changed and what did not. You receive the coverage report, then we pick the next set of questions together.'},
] as const;

const drivers = [
 'How many pages are in scope',
 'How many buyer questions we cover',
 'How many answer engines we track',
 'How much new content ships',
 'How competitive your category is, and where you appear in AI answers today',
 'For large teams, multiple brands or markets',
] as const;

/** One list renders the visible FAQ and the FAQPage markup (plain text), so the two cannot drift. 11 questions. */
const faq: [string, string][] = [
 ['What does AEO stand for?', 'AEO stands for answer engine optimization: helping your own pages get cited when buyers put a question to an AI tool. Nakama Growth’s AEO services map the questions buyers ask, rebuild key pages to answer them first and report which questions your site now answers.'],
 ['What does an AEO agency do for a SaaS, tech or AI company?', 'Nakama Growth’s AEO services find the questions your buyers ask and make your site answer them clearly, starting with pricing, integrations and comparisons. [Get an AEO quote](/pricing#quote) to see the scope for your site.'],
 ['Is AEO legit, and can you guarantee results?', 'AEO is real work on your own pages. Nobody can promise placement in AI answers or Google results, so we don’t. We promise the work: clear answers on your pages and an honest report of what shipped and what it covers.'],
 ['Is AEO replacing SEO, and do you replace our SEO agency?', 'No. AEO sits alongside SEO and focuses on answers to buyer questions. We can work with your current SEO team or agency.'],
 ['How is AEO different from GEO?', 'AEO works on your own pages so they get cited in AI answers. GEO works off your site, on the sources AI tools draw from. Many teams start with one and add the other.'],
 ['Which pages do you work on first?', 'Usually the pages closest to a buying decision: pricing, integrations, comparisons and use cases. The answer map sets the order.'],
 ['Do you write new content or fix existing pages?', 'Both. Most engagements start by fixing pages you already have, then add pages only where a real buyer question has no answer.'],
 ['Do you publish AEO prices?', 'No. Scope sets the quote: the pages and buyer questions in scope, the engines we track and how much content ships. Share the basics on the [pricing page](/pricing#quote) and we send a written proposal.'],
 ['How long do AEO services take to show results?', 'Timing depends on how often engines recrawl your pages and how competitive your buyer questions are. Nakama Growth reports what shipped and which target questions your site now answers, so you can see progress before AI citations show up. We never promise placement in AI answers or Google rankings.'],
 ['Do you work with teams outside India?', 'Yes. Nakama Growth is based in Delhi, India, and works with SaaS, tech and AI companies worldwide, using the same process in every market.'],
 ['What do you need from our team?', 'Product context, access to someone who knows your customers, and a quick review of drafts. Typically an hour or two a week.'],
];

const related = [
 ['Agency vs in-house team', '/journal/geo-agency-vs-in-house'],
 ['How to hire an AEO agency', '/journal/how-to-hire-an-aeo-agency'],
 ['AEO vs SEO vs GEO', '/journal/aeo-vs-seo-vs-geo'],
 ['Best AEO consultants', '/journal/best-aeo-consultants'],
 ['Compare AEO agencies', '/journal/best-aeo-agencies'],
 ['GEO and AEO for travel and hospitality', '/industries/travel-hospitality'],
 ['GEO and AEO for manufacturing', '/industries/manufacturing'],
] as const;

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

const yash = getAuthor('yash-kumar')!;
/** Page-local bio for this page (C2 wording). One constant, easy to swap. Name, title, photo and profile link still come from getAuthor('yash-kumar'); lib/authors.ts is not edited. */
const EXPERT_BIO = 'Yash Kumar is Co-founder and CEO of Nakama Growth, which is based in Delhi, India, and helps SaaS, tech and AI companies get named and cited when buyers ask ChatGPT, Perplexity, Gemini and Google AI Overviews what to choose. He leads Nakama Growth’s AEO and GEO work, from answer-first pages on clients’ own sites to mentions on the sources those tools read.';

/** WebPage, Service, BreadcrumbList and FAQPage. No offers, prices or reviews. datePublished is the route's first commit (26 Oct 2026). */
const webPageLd = {
 '@context': 'https://schema.org',
 '@type': 'WebPage',
 '@id': `${PAGE_URL}#webpage`,
 url: PAGE_URL,
 name: TITLE,
 description: DESCRIPTION,
 inLanguage: 'en',
 isPartOf: {'@id': `${SITE_URL}/#website`},
 about: {'@id': `${PAGE_URL}#service`},
 breadcrumb: {'@id': `${PAGE_URL}#breadcrumb`},
 datePublished: '2026-10-26',
 dateModified: LDATE,
};

const serviceLd = {
 '@context': 'https://schema.org',
 '@type': 'Service',
 '@id': `${PAGE_URL}#service`,
 name: 'Answer engine optimization services',
 alternateName: 'AEO',
 serviceType: 'Answer Engine Optimization',
 description: DESCRIPTION,
 url: PAGE_URL,
 mainEntityOfPage: {'@id': `${PAGE_URL}#webpage`},
 provider: {'@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Nakama Growth', url: SITE_URL},
 areaServed: [{'@type': 'Country', name: 'India'}, 'Worldwide'],
 audience: {'@type': 'Audience', audienceType: 'SaaS, tech and AI'},
};

const breadcrumbLd = {
 '@context': 'https://schema.org',
 '@type': 'BreadcrumbList',
 '@id': `${PAGE_URL}#breadcrumb`,
 itemListElement: [
  {'@type': 'ListItem', position: 1, name: 'Home', item: abs('/')},
  {'@type': 'ListItem', position: 2, name: 'Services', item: abs('/services')},
  {'@type': 'ListItem', position: 3, name: 'AEO services', item: PAGE_URL},
 ],
};

const faqLd = {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 '@id': `${PAGE_URL}#faq`,
 isPartOf: {'@id': `${PAGE_URL}#webpage`},
 mainEntity: faq.map(([name, text]) => ({'@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text: plain(text)}})),
};

function QuoteLink({className}: {className: string}) {
 return (
  <Link className={className} href="/pricing#quote">
   Get an AEO quote <span className="aeo-ar" aria-hidden="true">→</span>
  </Link>
 );
}

function BookLink({className, rail = false}: {className: string; rail?: boolean}) {
 return (
  <BookCallButton className={className}>
   Book a call{rail ? <span className="aeo-ar" aria-hidden="true">↗</span> : null}
  </BookCallButton>
 );
}

function LogoMark({client, height, wordClass, lazy = false}: {client: Client; height: number; wordClass: string; lazy?: boolean}) {
 const {name, src, word, w, h} = client;
 return (
  <>
   {/* eslint-disable-next-line @next/next/no-img-element -- pack marks are already trimmed to a fixed height. width/height reserve space; the second set (proof cards) lazy loads. */}
   <img src={src} alt={name} width={w} height={h} loading={lazy ? 'lazy' : undefined} decoding="async" style={{height}} />
   {word ? <span className={wordClass} aria-hidden="true">{name}</span> : null}
  </>
 );
}

export default function AeoServices() {
 return (
  <Shell className="aeo-page shell-cinema">
   <JsonLd data={[webPageLd, serviceLd, breadcrumbLd, faqLd]} />

   <section className="aeo-hero">
    <div className="aeo-atmo" aria-hidden="true">
     <i className="aeo-glow" />
     <i className="aeo-grid" />
     <i className="aeo-arch" />
    </div>
    <div className="aeo-wrap">
     <nav className="aeo-crumb" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">›</span>
      <Link href="/services">Services</Link>
      <span aria-hidden="true">›</span>
      <span aria-current="page">AEO services</span>
     </nav>
     <div className="aeo-hero-copy">
      <p className="aeo-who"><span className="aeo-dot" aria-hidden="true" />For SaaS, tech &amp; AI teams</p>
      <h1>Answer engine optimization (AEO) services <em>for SaaS, tech and AI companies.</em></h1>
      <p className="aeo-updated">Last updated <time dateTime={LDATE}>{LDATE_TEXT}</time></p>
      <p className="aeo-lead">AEO services (answer engine optimization) help your own pages get cited when buyers ask ChatGPT, Google AI Overviews, Perplexity and Gemini what to choose. Nakama Growth, based in Delhi, India, maps those buyer questions, rebuilds your pricing, comparison, integration and use-case pages to answer them first, and reports which questions your site now answers.</p>
      <p className="aeo-split-line">AEO helps your own pages get cited in AI answers, while GEO builds your presence off site, on the sources those answers draw from.</p>
      <div className="aeo-ctas">
       <QuoteLink className="aeo-btn aeo-btn-primary" />
       <BookLink className="aeo-btn aeo-btn-ghost" />
      </div>
      <div className="aeo-logos">
       <p className="aeo-idx aeo-trust">Trusted by</p>
       <ul className="aeo-hero-logos">
        {heroClients.map(c => (
         <li key={c.name}>
          <LogoMark client={c} height={c.hero} wordClass="aeo-word" />
         </li>
        ))}
       </ul>
      </div>
     </div>
    </div>
   </section>

   <section className="aeo-s aeo-proof-s" id="proof">
    <div className="aeo-wrap">
     <p className="aeo-idx">01 · Proof</p>
     <h2>What results have Nakama Growth clients seen in AI answers?</h2>
     <p className="aeo-answer">Nakama Growth measures results by how often AI answers name a client’s brand on the questions its buyers ask. The dated examples below come from full Nakama Growth programs across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity, and each links to its case study, so you can check the method behind each number.</p>
     <div className="aeo-results">
      {proofCards.filter(card => card.client !== synup || synupStudy).map(card => (
       <article className="aeo-result" key={card.client.name}>
        <div className="aeo-result-logo">
         <LogoMark client={card.client} height={card.client.proof} wordClass="aeo-word aeo-word-lg" lazy />
        </div>
        <p className="aeo-result-seg">{card.segment}</p>
        <p className="aeo-result-detail">{card.text}</p>
        <Link className="aeo-scent" href={card.href}>Read the case study<span className="aeo-sr"> for {card.client.name}</span> →</Link>
       </article>
      ))}
     </div>
     <p className="aeo-scents">
      <Link className="aeo-scent" href="/work">See our case studies →</Link>
     </p>
    </div>
   </section>

   <section className="aeo-s aeo-s-alt" id="included">
    <div className="aeo-wrap">
     <p className="aeo-idx">02 · What is included</p>
     <h2>What do AEO services from Nakama Growth include?</h2>
     <p className="aeo-answer">AEO work happens on your own site, on the pages buyers and AI tools read first: pricing, comparisons, integrations and use cases. A dedicated strategist owns your account, and nothing publishes without your sign-off. Here is what the work covers.</p>
     <div className="aeo-table-wrap">
      <table className="aeo-table">
       <caption className="aeo-sr">What Nakama Growth’s AEO services include</caption>
       <thead>
        <tr><th scope="col">Service</th><th scope="col">What it is</th><th scope="col">What you get</th></tr>
       </thead>
       <tbody>
        {included.map(([name, what, get]) => (
         <tr key={name}>
          <th scope="row">{name}</th>
          <td data-label="What it is">{what}</td>
          <td data-label="What you get">{get}</td>
         </tr>
        ))}
       </tbody>
      </table>
     </div>
     <p className="aeo-body aeo-after">Want the audit on its own first? See the <Link href="/services/ai-visibility-audit">AI visibility audit</Link>.</p>
    </div>
   </section>

   <section className="aeo-s aeo-mid-s">
    <div className="aeo-wrap">
     <div className="aeo-mid">
      <p>Know which buyer questions your site misses? Let’s map them.</p>
      <div className="aeo-mid-actions">
       <QuoteLink className="aeo-btn aeo-btn-primary" />
       <BookLink className="aeo-btn aeo-btn-ghost" />
      </div>
     </div>
    </div>
   </section>

   <section className="aeo-s aeo-s-alt" id="who">
    <div className="aeo-wrap">
     <p className="aeo-idx">03 · Who it’s for</p>
     <h2>Who are Nakama Growth’s AEO services for?</h2>
     <p className="aeo-answer">Nakama Growth’s AEO services are for SaaS, tech and AI companies whose buyers ask detailed questions before they book a demo: pricing, integrations, security and comparisons. When those answers sit deep in help docs, or nowhere, AI tools quote someone else’s page. The work starts with the pages closest to a buying decision.</p>
     <div className="aeo-fit">
      <article className="aeo-card">
       <span className="aeo-tag">For</span>
       <p>SaaS, tech and AI teams whose site should answer the questions buyers ask before they book a demo.</p>
       <p>Teams already running SEO that want pages AI tools can quote.</p>
      </article>
      <article className="aeo-card is-out">
       <span className="aeo-tag">Not for</span>
       <p>Teams that want backlinks only.</p>
       <p>Teams that want guaranteed AI placement.</p>
      </article>
     </div>
     <p className="aeo-scene">A buyer asks how your product handles SSO for teams over 200 seats. Your answer sits in a help doc three clicks deep, so the pricing page and the AI answer both come from someone else’s page.</p>
     <p className="aeo-router">Read our <Link href="/journal/answer-engine-optimization">answer engine optimization playbook</Link> for the full method, or compare <Link href="/journal/best-aeo-consultants">independent AEO consultants</Link> if you only need senior direction. If your gap is presence off your site, see our <Link href="/services/geo">GEO services</Link>.</p>
    </div>
   </section>

   <section className="aeo-s aeo-problem" id="problem">
    <div className="aeo-wrap">
     <p className="aeo-idx">04 · The problem</p>
     <h2>Why does AI quote someone else’s page instead of yours?</h2>
     <p className="aeo-answer">AI tools quote the page that answers a buyer’s question most directly. When your answer is buried in a help doc, missing or vague, they pick a page that states it plainly, often a competitor’s. The three gaps below are the common ones, and each one is fixed on your own pages, not off site.</p>
     <div className="aeo-cards">
      {problems.map(p => (
       <article className="aeo-card" key={p.n}>
        <span className="aeo-tag">{p.n}</span>
        <h3>{p.title}</h3>
        <p>{p.body}</p>
       </article>
      ))}
     </div>
    </div>
   </section>

   <section className="aeo-s aeo-s-alt" id="compare">
    <div className="aeo-wrap">
     <p className="aeo-idx">05 · AEO vs SEO vs GEO</p>
     <h2>How is AEO different from SEO and GEO?</h2>
     <p className="aeo-answer">SEO ranks pages in search results, AEO helps your own pages get cited in AI answers, and GEO gets your brand named in AI answers through sources off your site. Nakama Growth sells both AEO and GEO, and many teams need both. AEO sits alongside your SEO team or agency and does not replace it.</p>
     <div className="aeo-table-wrap">
      <table className="aeo-table aeo-cmp">
       <caption className="aeo-sr">AEO compared with GEO and SEO</caption>
       <thead>
        <tr><th scope="col"><span className="aeo-sr">Question</span></th>{compareCols.map((c, i) => <th scope="col" key={c} className={i === 0 ? 'is-here' : undefined}>{c}</th>)}</tr>
       </thead>
       <tbody>
        {compare.map(([row, ...cells]) => (
         <tr key={row}>
          <th scope="row">{row}</th>
          {cells.map((cell, i) => <td key={compareCols[i]} data-label={compareCols[i]}>{cell}</td>)}
         </tr>
        ))}
       </tbody>
      </table>
     </div>
     <p className="aeo-body aeo-after">For the full split, read <Link href="/journal/aeo-vs-seo-vs-geo">AEO vs SEO vs GEO</Link>. Some agencies sell both under the name AI search optimization services; at Nakama Growth, AEO is the work on your own pages and GEO is the work off them.</p>
    </div>
   </section>

   <section className="aeo-s" id="engines">
    <div className="aeo-wrap">
     <p className="aeo-idx">06 · Engines</p>
     <h2>Which AI engines and answer surfaces do you cover?</h2>
     <p className="aeo-answer">Nakama Growth tracks ChatGPT, Perplexity, Gemini, Google AI Overviews and Google AI Mode. Each engine picks sources differently, so we check your answer pages against each one. Microsoft Copilot answers from Bing, so we also check that Bing can crawl and read those pages. We never promise a citation count.</p>
    </div>
   </section>

   <section className="aeo-s aeo-s-alt" id="process">
    <div className="aeo-wrap">
     <p className="aeo-idx">07 · Process</p>
     <h2>How does an AEO engagement work?</h2>
     <p className="aeo-answer">An AEO engagement with Nakama Growth runs in four steps: discovery, answer map, build and measure. Each step ends with something you can check, and your team reviews the work before anything goes live. After each coverage report, we pick the next set of buyer questions together and the cycle repeats.</p>
     <div className="aeo-steps">
      {steps.map(s => (
       <div className="aeo-step" key={s.n}>
        <b>{s.n}</b>
        <h3>{s.title}</h3>
        <p>{s.body}</p>
       </div>
      ))}
     </div>
     <p className="aeo-scents">
      <Link className="aeo-scent" href="/process">See how we work →</Link>
     </p>
    </div>
   </section>

   <section className="aeo-s" id="measure">
    <div className="aeo-wrap">
     <p className="aeo-idx">08 · Measurement</p>
     <h2>How do you measure AEO results?</h2>
     <p className="aeo-answer">We measure answer coverage first: how many of your target buyer questions your site now answers directly, and which pages shipped. Then we track whether ChatGPT, Perplexity, Gemini, Google AI Overviews and Google AI Mode name your brand for those questions. We report what changed and what did not, and never promise citation counts.</p>
     <p className="aeo-body aeo-after">All of it goes into one monthly evidence report.</p>
    </div>
   </section>

   <section className="aeo-s aeo-s-alt" id="india">
    <div className="aeo-wrap">
     <p className="aeo-idx">09 · India and worldwide</p>
     <h2>Do you offer answer engine optimization (AEO) services in India?</h2>
     <p className="aeo-answer">Yes. Nakama Growth offers answer engine optimization (AEO) services to SaaS, tech and AI companies across India from our base in Delhi, India, and works with teams worldwide. In every market we map the buyer questions, answer them on your own pages, and report what shipped. For a ranked view, read our guide to the <Link href="/journal/best-aeo-agencies-india">best AEO agencies in India</Link>.</p>
    </div>
   </section>

   <section className="aeo-s" id="pricing">
    <div className="aeo-wrap">
     <p className="aeo-idx">10 · Pricing</p>
     <h2>How much do AEO services cost?</h2>
     <p className="aeo-answer">AEO pricing depends on scope: how many pages and buyer questions we cover, how many answer engines we track, and how much new content ships. Nakama Growth does not publish a price list here. Share the basics on the <Link href="/pricing#quote">pricing page</Link>, book a short pricing call, and a written proposal with scope and price follows.</p>
     <ul className="aeo-drivers">
      {drivers.map(d => <li key={d}>{d}</li>)}
     </ul>
     <p className="aeo-body aeo-after">For context, see <Link href="/journal/geo-aeo-pricing">what AEO and GEO cost across the market</Link>.</p>
     <p className="aeo-scents">
      <QuoteLink className="aeo-btn aeo-btn-primary" />
     </p>
    </div>
   </section>

   <section className="aeo-s aeo-s-alt" id="expert">
    <div className="aeo-wrap">
     <p className="aeo-idx">11 · Who leads it</p>
     <h2>Who leads your AEO work?</h2>
     <div className="aeo-expert">
      {/* eslint-disable-next-line @next/next/no-img-element -- fixed 160px portrait from the author data */}
      <img src={yash.image.src} alt={yash.image.alt} width={160} height={160} loading="lazy" decoding="async" />
      <div>
       <p className="aeo-expert-name">{yash.name}</p>
       <p className="aeo-expert-role">{jobTitleText(yash)}, Nakama Growth</p>
       <p className="aeo-body">{EXPERT_BIO}</p>
       <p className="aeo-scents"><Link className="aeo-scent" href={authorPath(yash.slug)}>Read {yash.name}’s profile →</Link></p>
      </div>
     </div>
    </div>
   </section>

   <section className="aeo-s" id="faq">
    <div className="aeo-wrap aeo-faq">
     <div>
      <p className="aeo-idx">12 · FAQ</p>
      <h2>AEO questions</h2>
     </div>
     <div>
      {faq.map(([q, a], i) => (
       <details key={q} open={i === 0}>
        <summary>{q}</summary>
        <p><Rich text={a} /></p>
       </details>
      ))}
     </div>
    </div>
   </section>

   <section className="aeo-s aeo-s-alt" id="related">
    <div className="aeo-wrap">
     <h2>Related reading</h2>
     <ul className="aeo-related">
      {related.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
     </ul>
    </div>
   </section>

   <WhiteLabelBand page="aeo" />

   <section className="aeo-cta" aria-label="Next step">
    <div className="aeo-wrap">
     <div className="aeo-cta-copy">
      <h2>Let’s make your site the answer.</h2>
      <p>Tell us your product and buyers. We’ll show which questions to answer first.</p>
     </div>
     <div className="aeo-rail">
      <QuoteLink className="aeo-btn aeo-btn-primary" />
      <BookLink className="aeo-btn aeo-btn-ghost" rail />
     </div>
    </div>
   </section>
  </Shell>
 );
}
