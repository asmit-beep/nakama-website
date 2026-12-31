import type {Metadata} from 'next';
import Link from 'next/link';
import {pageMeta, Crumbs, JsonLd, abs, SITE_URL} from '@/lib/seo';
import {Shell} from '../site';
import './industries.css';

/** Live industries hub. Yash ship GO, V2.6.1. Indexable, in the sitemap and nav. */
const PREVIEW = false;

const SLUG = '/industries';
const TITLE = 'Industries We Serve: GEO & AI Visibility by Sector | Nakama';
const META = 'GEO and AEO for healthcare, ecommerce, real estate, fintech, law firms and automotive brands, from Nakama Growth. SaaS, tech and AI: see our services.';
const LEAD = 'AI answers each industry differently. We build visibility around the sources and prompts that matter in yours.';
const ENTITY = 'Nakama Growth helps brands get named, cited and recommended in ChatGPT, Perplexity, Gemini and Google AI Overviews, with industry pages where the rules change most.';
const WHY_LEAD = 'The method stays the same in every industry. What changes is what buyers ask, which sources engines trust, and how risky a claim is.';

const WHY_ROWS = [
 ['Prompts', 'Patients and buyers ask about safety, location, reviews and who to trust.', 'Shoppers ask which product to buy, often within a budget.', 'Buyers and sellers check an agent, team or brokerage before they call.', 'Customers and buyers ask which app or provider to use and who stands behind it.', 'People ask which firm or lawyer handles their kind of matter nearby, and who to trust.', 'Buyers ask which dealer to visit, who has a model in stock and where to get a car serviced.', 'Buyers ask for comparisons, alternatives, integrations and pricing.'],
 ['Sources', 'Medical publishers, review and directory sites, and reviewed brand pages.', 'Product and policy pages, product feeds, review publishers, Reddit and YouTube.', 'Office and agent pages, portal profiles, public license lookups, listing pages and local directories.', 'Fees and terms pages, licence registers, partner bank pages, comparison sites and app stores.', 'Attorney and office pages, bar and regulator registers, legal directories and Google profiles.', 'Dealership and department pages, Google Business Profiles, inventory and hours facts, and local directories.', 'Docs, review platforms, comparison articles and community threads.'],
 ['Claim risk', 'High. Health claims need clinical review before they publish.', 'Moderate. Product claims need a source and your team\'s approval before they go live.', 'High. Agent, listing and brokerage claims need broker of record approval before they publish.', 'High. Fee, licence and product facts need a dated source before they go live.', 'High. Attorney, office and bar claims need the responsible attorney\'s approval before they publish.', 'High. Price, hours and inventory claims need a dated source and the dealer\'s approval before they go live.', 'Moderate. Claims need current docs, pricing and dated sources.'],
] as const;

const FAQ: {q: string; text: string}[] = [
 {
  q: 'Why does GEO change by industry?',
  text: 'GEO is one method, but each industry changes what goes into it. A clinic needs reviewed health pages and trusted directory listings. A software company needs current docs and honest comparisons. We map those inputs for your category first, then build the plan around them.',
 },
 {
  q: 'Which industries does Nakama Growth work with today?',
  text: 'Healthcare, ecommerce, real estate, fintech, law firms, automotive, EdTech, travel and hospitality and manufacturing each have their own page. Healthcare covers clinics, hospitals, healthtech and wellness brands. Ecommerce covers DTC, Shopify and online store brands. Real estate covers residential brokerages and agent teams. Fintech covers payments, lending, neobank, wealth, insurtech, crypto and embedded finance brands. The law firms page covers firms with several attorneys, including personal injury, family, immigration, criminal defense, estate planning and employment firms. The automotive page covers car dealer groups and single-rooftop car dealerships, including franchise and independent dealers. The EdTech page covers certification, upskilling, online course, test prep and higher education brands. The travel and hospitality page covers hotel chains and groups, independent and boutique resorts, OTAs, airlines, and tour and experience operators. The manufacturing page covers MSMEs, OEM suppliers, industrial exporters, and B2B manufacturers. SaaS, tech and AI companies work through our GEO and AEO services, which cover how those buyers ask and which sources engines cite. Other categories can still start with a prompt and source check before any commitment.',
 },
 {
  q: 'Should I start with an industry page or a service page?',
  text: 'Start with your industry page if one exists. It shows the prompts, sources and claim rules for your category. If not, GEO services cover being named in AI answers, and AEO services cover answer-first pages and FAQs. We can set the order together on a call.',
 },
 {
  q: 'My industry is not listed. Can you still help?',
  text: 'Often, yes. We start by running the prompts your buyers ask and checking which sources the engines cite. That shows quickly whether the work fits your category. If it does not, we will tell you plainly instead of selling you a program.',
 },
 {
  q: 'How do you measure AI visibility for an industry?',
  text: 'We run a prompt set in your buyers\' words on dated checks. Each check lists the prompts, the engine, the date and how many runs, because answers vary run to run. Mentions, citations and recommendations are reported separately for each engine. We do not roll them into a single visibility score. Prompts change by industry; reporting rules do not.',
 },
];

const robots: Metadata['robots'] = PREVIEW
 ? {index: false, follow: true, googleBot: {index: false, follow: true}}
 : {index: true, follow: true, googleBot: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1}};

export const metadata: Metadata = {
 ...pageMeta(SLUG, {title: TITLE, description: META}),
 robots,
};

const faqLd = {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 mainEntity: FAQ.map(({q, text}) => ({
  '@type': 'Question',
  name: q,
  acceptedAnswer: {'@type': 'Answer', text},
 })),
};

const collectionLd = {
 '@context': 'https://schema.org',
 '@type': 'CollectionPage',
 '@id': abs(`${SLUG}#webpage`),
 name: 'Industries we serve',
 url: abs(SLUG),
 description: META,
 isPartOf: {'@id': `${SITE_URL}/#website`},
 publisher: {'@id': `${SITE_URL}/#organization`},
 mainEntity: {
  '@type': 'ItemList',
  itemListOrder: 'https://schema.org/ItemListOrderAscending',
  numberOfItems: 9,
  itemListElement: [
   {'@type': 'ListItem', position: 1, name: 'Healthcare', url: abs('/industries/healthcare')},
   {'@type': 'ListItem', position: 2, name: 'Ecommerce', url: abs('/industries/ecommerce')},
   {'@type': 'ListItem', position: 3, name: 'Real estate', url: abs('/industries/real-estate')},
   {'@type': 'ListItem', position: 4, name: 'Fintech', url: abs('/industries/fintech')},
   {'@type': 'ListItem', position: 5, name: 'Law firms', url: abs('/industries/law-firms')},
   {'@type': 'ListItem', position: 6, name: 'Automotive', url: abs('/industries/automotive')},
   {'@type': 'ListItem', position: 7, name: 'EdTech', url: abs('/industries/edtech')},
   {'@type': 'ListItem', position: 8, name: 'Travel and hospitality', url: abs('/industries/travel-hospitality')},
   {'@type': 'ListItem', position: 9, name: 'Manufacturing', url: abs('/industries/manufacturing')},
  ],
 },
};

function Compass() {
 return (
  <span className="ih-heart" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" stroke="#f3f1ed" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
    <circle cx="24" cy="24" r="17" />
    <path d="M31 17l-4.5 10.5L17 31l4.5-10.5z" />
   </svg>
  </span>
 );
}

function Cap() {
 return (
  <span className="ih-heart" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" stroke="#f3f1ed" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
    <path d="M4 18L24 9l20 9-20 9z" />
    <path d="M13 22v10c0 3 5 5 11 5s11-2 11-5V22" />
    <path d="M44 18v11" />
   </svg>
  </span>
 );
}

function Heart() {
 return (
  <span className="ih-heart" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" stroke="#f3f1ed" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
    <path d="M24 40S6 29 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 12-18 23-18 23z" />
    <path d="M12 24h7l3-5 4 10 3-5h7" />
   </svg>
  </span>
 );
}

function Bag() {
 return (
  <span className="ih-heart" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" stroke="#f3f1ed" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
    <path d="M10 16h28l-2.4 22.4a2 2 0 0 1-2 1.6H14.4a2 2 0 0 1-2-1.6z" />
    <path d="M18 16v-3a6 6 0 0 1 12 0v3" />
   </svg>
  </span>
 );
}

function Key() {
 return (
  <span className="ih-heart" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" stroke="#f3f1ed" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
    <path d="M27.50 29.75a10.22 10.22 0 1 1-20.45 0 10.22 10.22 0 0 1 20.45 0z" />
    <path d="M20.12 29.75a2.84 2.84 0 1 1-5.68 0 2.84 2.84 0 0 1 5.68 0z" />
    <path d="M24.51 22.52L40.58 6.45M35.76 11.27L40.58 16.09M39.77 7.26L43.79 11.27" />
   </svg>
  </span>
 );
}

function Card() {
 return (
  <span className="ih-heart" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" stroke="#f3f1ed" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
    <rect x="6" y="12" width="36" height="24" rx="3" />
    <path d="M6 19h36M12 29h8M28 29h8" />
   </svg>
  </span>
 );
}

function Columns() {
 return (
  <span className="ih-heart" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" stroke="#f3f1ed" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
    <path d="M6 18L24 8l18 10H6z" />
    <path d="M10 22v14M19 22v14M29 22v14M38 22v14M6 40h36" />
   </svg>
  </span>
 );
}

function Car() {
 return (
  <span className="ih-heart" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" stroke="#f3f1ed" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
    <path d="M8 30h32l-3 8H11z" />
    <path d="M12 30l4-9h16l4 9" />
    <circle cx="16" cy="38" r="3" />
    <circle cx="32" cy="38" r="3" />
   </svg>
  </span>
 );
}

function Factory() {
 return (
  <span className="ih-heart" aria-hidden="true">
   <svg viewBox="0 0 48 48" fill="none" stroke="#f3f1ed" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
    <path d="M6 40V22l12 6V22l12 6V16h12v24z" />
    <path d="M14 40v-6M24 40v-6M34 40v-6" />
   </svg>
  </span>
 );
}

export default function IndustriesHub() {
 return (
  <Shell className="ih-page shell-cinema">
   <Crumbs trail={[{name: 'Industries', path: SLUG}]} />
   <JsonLd data={[collectionLd, faqLd]} />
   <div className="ih-atmos" aria-hidden="true">
    <i className="a1" />
    <i className="a2" />
    <i className="a3" />
    <i className="a4" />
   </div>
   <div className="ih-wrap">
    <nav className="ih-crumb" aria-label="Breadcrumb">
     <Link href="/">Home</Link>
     <span aria-hidden="true"> › </span>
     <span aria-current="page">Industries</span>
    </nav>
    <div className="ih-hero">
     <p className="ih-eye"><span className="ih-dot" aria-hidden="true" />Industries</p>
     <h1>Industries <em className="ih-grad">we serve</em></h1>
     <p className="ih-lead">{LEAD}</p>
     <p className="ih-entity">{ENTITY}</p>
     <div className="ih-ctas">
      <Link className="ih-btn" href="/pricing#quote">
       Book a call
       <span className="ih-arr" aria-hidden="true">→</span>
      </Link>
      <Link className="ih-ghost" href="/services/ai-visibility-audit">AI visibility audit</Link>
     </div>
    </div>

    <section className="ih-hall" aria-label="Industries index">
     <span className="ih-num ih-n1" aria-hidden="true">01</span>
     <article className="ih-door ih-door-f">
      <div>
       <Heart />
       <p className="ih-lab">Industry</p>
       <h2 id="ih-healthcare">Healthcare</h2>
       <p>AI answers in healthcare are held to a higher trust bar, so assistants cite reviewed, accountable sources over marketing claims.</p>
      </div>
      <Link className="ih-go" href="/industries/healthcare">View healthcare →</Link>
     </article>
     <article className="ih-door ih-door-f">
      <span className="ih-num ih-n2" aria-hidden="true">02</span>
      <div>
       <Bag />
       <p className="ih-lab">Industry</p>
       <h2 id="ih-ecommerce">Ecommerce</h2>
       <p>AI shopping answers name a few products, so catalog facts, policies and proof have to match the live store.</p>
      </div>
      <Link className="ih-go" href="/industries/ecommerce">View ecommerce →</Link>
     </article>
     <article className="ih-door ih-door-f">
      <span className="ih-num ih-n2" aria-hidden="true">03</span>
      <div>
       <Key />
       <p className="ih-lab">Industry</p>
       <h2 id="ih-real-estate">Real estate</h2>
       <p>People check a brokerage in AI answers before they call, so agent, team and office facts have to match everywhere.</p>
      </div>
      <Link className="ih-go" href="/industries/real-estate">View real estate →</Link>
     </article>
     <article className="ih-door ih-door-f">
      <span className="ih-num ih-n2" aria-hidden="true">04</span>
      <div>
       <Card />
       <p className="ih-lab">Industry</p>
       <h2 id="ih-fintech">Fintech</h2>
       <p>AI answers repeat fees, licences and markets, so fintech facts need a source and a date wherever they appear.</p>
      </div>
      <Link className="ih-go" href="/industries/fintech">View fintech →</Link>
     </article>
     <article className="ih-door ih-door-f">
      <span className="ih-num ih-n2" aria-hidden="true">05</span>
      <div>
       <Columns />
       <p className="ih-lab">Industry</p>
       <h2 id="ih-law-firms">Law firms</h2>
       <p>AI answers name attorneys, offices and bar admissions, so firm facts have to match on every profile and directory.</p>
      </div>
      <Link className="ih-go" href="/industries/law-firms">View law firms →</Link>
     </article>
     <article className="ih-door ih-door-f">
      <span className="ih-num ih-n2" aria-hidden="true">06</span>
      <div>
       <Car />
       <p className="ih-lab">Industry</p>
       <h2 id="ih-automotive">Automotive</h2>
       <p>AI answers name a dealer, rooftop and hours, so listing and inventory facts have to match on every profile.</p>
      </div>
      <Link className="ih-go" href="/industries/automotive">View automotive →</Link>
     </article>
     <article className="ih-door ih-door-f">
      <span className="ih-num ih-n2" aria-hidden="true">07</span>
      <div>
       <Cap />
       <p className="ih-lab">Industry</p>
       <h2 id="ih-edtech">EdTech</h2>
       <p>Learners ask AI tools which course or institute to choose, so course facts, proof and third-party sources have to agree.</p>
      </div>
      <Link className="ih-go" href="/industries/edtech">View EdTech →</Link>
     </article>
     <article className="ih-door ih-door-f">
      <span className="ih-num ih-n2" aria-hidden="true">08</span>
      <div>
       <Compass />
       <p className="ih-lab">Industry</p>
       <h2 id="ih-travel-hospitality">Travel and hospitality</h2>
       <p>Travelers ask AI engines where to stay and book, so room facts, policies and OTA listings have to agree.</p>
      </div>
      <Link className="ih-go" href="/industries/travel-hospitality">View travel and hospitality →</Link>
     </article>
     <article className="ih-door ih-door-f">
      <span className="ih-num ih-n2" aria-hidden="true">09</span>
      <div>
       <Factory />
       <p className="ih-lab">Industry</p>
       <h2 id="ih-manufacturing">Manufacturing</h2>
       <p>Buyers ask AI engines which supplier can meet a spec, so capability, certification and plant facts have to match.</p>
      </div>
      <Link className="ih-go" href="/industries/manufacturing">View manufacturing →</Link>
     </article>
     <article className="ih-door ih-door-c">
      <p className="ih-lab">Via services</p>
      <h2 id="ih-saas">SaaS, tech and AI</h2>
      <p>AI answers here lean on comparisons, docs, and community threads, not your homepage.</p>
      <div className="ih-links">
       <Link className="ih-go" href="/services/geo">GEO services →</Link>
       <Link className="ih-go" href="/services/aeo">AEO services →</Link>
      </div>
     </article>
    </section>

    <section className="ih-why" aria-labelledby="ih-why-title">
     <div className="ih-why-head">
      <p className="ih-eye"><span className="ih-dot" aria-hidden="true" />Why it differs</p>
      <h2 id="ih-why-title">Why GEO changes by industry</h2>
      <p className="ih-why-lead">{WHY_LEAD}</p>
     </div>
     <div className="ih-why-table" role="table" aria-label="How GEO differs by industry">
      <div className="ih-why-tr ih-why-th" role="row">
       <span className="ih-why-td ih-why-lab" role="columnheader" />
       <span className="ih-why-td" role="columnheader" data-col="Healthcare">Healthcare</span>
       <span className="ih-why-td" role="columnheader" data-col="Ecommerce">Ecommerce</span>
       <span className="ih-why-td" role="columnheader" data-col="Real estate">Real estate</span>
       <span className="ih-why-td" role="columnheader" data-col="Fintech">Fintech</span>
       <span className="ih-why-td" role="columnheader" data-col="Law firms">Law firms</span>
       <span className="ih-why-td" role="columnheader" data-col="Automotive">Automotive</span>
       <span className="ih-why-td" role="columnheader" data-col="SaaS, tech and AI">SaaS, tech and AI</span>
      </div>
      {WHY_ROWS.map(([label, healthcare, ecommerce, realEstate, fintech, lawFirms, automotive, saas]) => (
       <div className="ih-why-tr" role="row" key={label}>
        <span className="ih-why-td ih-why-lab" role="rowheader">{label}</span>
        <span className="ih-why-td" role="cell" data-col="Healthcare">{healthcare}</span>
        <span className="ih-why-td" role="cell" data-col="Ecommerce">{ecommerce}</span>
        <span className="ih-why-td" role="cell" data-col="Real estate">{realEstate}</span>
        <span className="ih-why-td" role="cell" data-col="Fintech">{fintech}</span>
        <span className="ih-why-td" role="cell" data-col="Law firms">{lawFirms}</span>
        <span className="ih-why-td" role="cell" data-col="Automotive">{automotive}</span>
        <span className="ih-why-td" role="cell" data-col="SaaS, tech and AI">{saas}</span>
       </div>
      ))}
     </div>
    </section>

    <section className="ih-faq ip-section ip-faq" aria-labelledby="ih-faq-title">
     <div className="ip-faq-grid">
      <div className="ip-head">
       <p className="ih-eye"><span className="ih-dot" aria-hidden="true" />Questions</p>
       <h2 id="ih-faq-title">Questions about industries we serve</h2>
       <p>Something else on your mind? Write to <a href="mailto:contact@nakama.in">contact@nakama.in</a>.</p>
      </div>
      <div className="ip-faq-list">
       {FAQ.map((item, i) => (
        <details className="ip-faq-item" key={item.q} open={i === 0}>
         <summary><span>{item.q}</span><i aria-hidden="true" /></summary>
         <p>{faqAnswer(item.q)}</p>
        </details>
       ))}
      </div>
     </div>
    </section>

    <section className="ip-svc-band" aria-label="Book a call">
     <p>Not sure where your industry fits?<span>We will map the prompts and sources with you.</span></p>
     <div className="ip-svc-band-actions">
      <Link className="ip-svc-btn svc-next-btn-primary" href="/pricing#quote">Book a call</Link>
      <Link className="ip-svc-btn ip-svc-btn-line" href="/services/ai-visibility-audit">AI visibility audit</Link>
     </div>
    </section>
   </div>
  </Shell>
 );
}

function faqAnswer(q: string) {
 if (q.startsWith('Which industries')) {
  return (
   <>
    <Link href="/industries/healthcare">Healthcare</Link>
    {', '}
    <Link href="/industries/ecommerce">ecommerce</Link>
    {', '}
    <Link href="/industries/real-estate">real estate</Link>
    {', '}
    <Link href="/industries/fintech">fintech</Link>
    {', '}
    <Link href="/industries/law-firms">law firms</Link>
    {', '}
    <Link href="/industries/automotive">automotive</Link>
    {', '}
    <Link href="/industries/edtech">EdTech</Link>
    {', '}
    <Link href="/industries/travel-hospitality">travel and hospitality</Link>
    {' and '}
    <Link href="/industries/manufacturing">manufacturing</Link>
    {' each have their own page. Healthcare covers clinics, hospitals, healthtech and wellness brands. Ecommerce covers DTC, Shopify and online store brands. Real estate covers residential brokerages and agent teams. Fintech covers payments, lending, neobank, wealth, insurtech, crypto and embedded finance brands. The law firms page covers firms with several attorneys, including personal injury, family, immigration, criminal defense, estate planning and employment firms. The automotive page covers car dealer groups and single-rooftop car dealerships, including franchise and independent dealers. The EdTech page covers certification, upskilling, online course, test prep and higher education brands. The travel and hospitality page covers hotel chains and groups, independent and boutique resorts, OTAs, airlines, and tour and experience operators. The manufacturing page covers MSMEs, OEM suppliers, industrial exporters, and B2B manufacturers. SaaS, tech and AI companies work through our '}
    <Link href="/services/geo">GEO</Link>
    {' and '}
    <Link href="/services/aeo">AEO</Link>
    {' services, which cover how those buyers ask and which sources engines cite. Other categories can still start with a prompt and source check before any commitment.'}
   </>
  );
 }
 if (q.startsWith('Should I start')) {
  return (
   <>
    {'Start with your industry page if one exists. It shows the prompts, sources and claim rules for your category. If not, '}
    <Link href="/services/geo">GEO services</Link>
    {' cover being named in AI answers, and '}
    <Link href="/services/aeo">AEO services</Link>
    {' cover answer-first pages and FAQs. We can set the order together on a call.'}
   </>
  );
 }
 return FAQ.find(item => item.q === q)?.text;
}
