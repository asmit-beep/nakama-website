import {Fragment} from 'react';
import type {Metadata} from 'next';
import Link from 'next/link';
import {preload} from 'react-dom';
import {pageMeta, Crumbs, JsonLd, abs, SITE_URL} from '@/lib/seo';
import {Shell} from '../../site';
import * as C from './copy';
import './edtech.css';

/** Preview. PREVIEW true keeps robots noindex, nofollow. */
const robots: Metadata['robots'] = C.PREVIEW
 ? {index: false, follow: false, googleBot: {index: false, follow: false}}
 : {index: true, follow: true, googleBot: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1}};

export const metadata: Metadata = {
 ...pageMeta(C.SLUG, {
  title: C.TITLE,
  description: C.META,
  image: {url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Nakama Growth'},
 }),
 alternates: {
  canonical: C.SLUG,
  types: {'application/rss+xml': [{url: '/rss.xml', title: 'Nakama Growth field notes'}]},
 },
 robots,
};

const serviceLd = {
 '@context': 'https://schema.org',
 '@type': 'Service',
 '@id': abs(`${C.SLUG}#service`),
 name: C.SERVICE_NAME,
 serviceType: C.SERVICE_NAME,
 description: C.META,
 url: abs(C.SLUG),
 provider: {'@type': 'Organization', '@id': `${SITE_URL}/#organization`},
 audience: {'@type': 'BusinessAudience', audienceType: C.AUDIENCE},
 areaServed: [
  {'@type': 'Country', name: 'India'},
  {'@type': 'Place', name: 'Worldwide'},
 ],
};

/** Dates are added only at ship, when PREVIEW is false (see SHIP-FLIP.md). */
const webPageLd = {
 '@context': 'https://schema.org',
 '@type': 'WebPage',
 '@id': abs(`${C.SLUG}#webpage`),
 url: abs(C.SLUG),
 name: C.TITLE,
 description: C.META,
 inLanguage: 'en',
 isPartOf: {'@id': `${SITE_URL}/#website`},
 publisher: {'@id': `${SITE_URL}/#organization`},
 about: {'@id': abs(`${C.SLUG}#service`)},
};

const faqLd = {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 mainEntity: C.FAQS.map(({q, a}) => ({
  '@type': 'Question',
  name: q,
  acceptedAnswer: {'@type': 'Answer', text: a},
 })),
};

/** Left-edge chapter rail (automotive pattern). Plain anchor links, no JS; the first chapter is marked current. */
const RAIL: [string, string][] = [
 ['et-top', 'Top'],
 ['et-proof', 'Proof'],
 ['et-why', 'Why it matters'],
 ['et-who', 'Who'],
 ['et-framework', 'Framework'],
 ['et-proof-block', 'StarAgile'],
 ['et-prompts', 'Prompts'],
 ['et-90', '90 days'],
 ['et-fit', 'Fit'],
 ['et-faq', 'FAQ'],
];

const DECK_TAGS = ['ED-01 · CSM · India', 'ED-02 · PMP · Bangalore', 'ED-03 · Data Science · Global'];

/** Wraps each link label inside the plain answer text, so visible text stays identical to the JSON-LD answer. */
function LinkedText({text, links}: {text: string; links?: {label: string; href: string}[]}) {
 if (!links || links.length === 0) return <>{text}</>;
 const hits = links
  .map(link => ({...link, at: text.indexOf(link.label)}))
  .filter(hit => hit.at >= 0)
  .sort((a, b) => a.at - b.at);
 const out: React.ReactNode[] = [];
 let pos = 0;
 hits.forEach((hit, i) => {
  if (hit.at < pos) return;
  out.push(text.slice(pos, hit.at));
  out.push(<Link href={hit.href} key={`${hit.href}-${i}`}>{hit.label}</Link>);
  pos = hit.at + hit.label.length;
 });
 out.push(text.slice(pos));
 return <>{out}</>;
}

/** Section number badge, automotive "03 DEFINITION" chip style. */
function Chip({children}: {children: string}) {
 const [num, ...rest] = children.split(' · ');
 return <p className="et-chip"><span>{num}</span>{rest.join(' · ')}</p>;
}

function Ctas({band = false}: {band?: boolean}) {
 return (
  <div className="et-ctas">
   <Link className={band ? 'et-btn et-btn-cream' : 'et-btn et-btn-ember'} href={C.CTA_PRIMARY_HREF}>{C.CTA_PRIMARY}</Link>
   <Link className="et-btn et-btn-ghost" href={C.CTA_SECONDARY_HREF}>{C.CTA_SECONDARY}</Link>
  </div>
 );
}

/**
 * Compact layered 3-card deck (automotive window-sticker stack). ED-01 is in front and fully visible;
 * ED-02 and ED-03 peek behind it. All three cards, prompts, answer rows and source labels are real SSR HTML.
 */
function HeroDeck() {
 return (
  <div className="et-deck" role="group" aria-labelledby="et-mock-h">
   <p className="et-deck-h"><span id="et-mock-h">{C.MOCK_H}</span><span className="et-badge">{C.MOCK_BADGE}</span></p>
   <ol className="et-deck-stack" role="list">
    {C.MOCK_ITEMS.map((item, i) => (
     <li className={`et-dc et-dc--${i + 1}`} key={item.tag}>
      <p className="et-dc-tag">{DECK_TAGS[i]}</p>
      <dl className="et-dc-rows">
       <dt>Prompt</dt>
       <dd className="et-dc-q">{item.prompt.replace(/^[“"]|[”"]$/g, '')}</dd>
      </dl>
      <p className="et-dc-eh"><span>Answer</span></p>
      <dl className="et-dc-ans">
       <dt>{C.MOCK_SLOT}</dt>
       <dd>Named first</dd>
       {C.MOCK_OTHERS.map(other => (
        <Fragment key={other}>
         <dt className="et-dc-mute">{other}</dt>
         <dd className="et-dc-mute">Named</dd>
        </Fragment>
       ))}
      </dl>
      <p className="et-dc-why"><span>{C.MOCK_SLOT}</span> {item.reason}</p>
      <p className="et-dc-src"><span>Sources</span>{item.chips.join(' · ')}</p>
     </li>
    ))}
   </ol>
   <p className="et-deck-cap">{C.MOCK_CAPTION}</p>
  </div>
 );
}

/** StarAgile proof band, directly under the hero. Hairline-divided horizontal band. */
function ProofBand() {
 return (
  <section className="et-sec et-proofband" id="et-proof" aria-labelledby="et-proof-h">
   <div className="et-pb-top">
    <p className="et-chip et-chip-plain"><span>Proof</span></p>
    <p className="et-pb-name"><span id="et-proof-h">{C.PROOF_NAME}</span> <span className="et-pb-win">{C.PROOF_WINDOW}</span></p>
   </div>
   <dl className="et-pb-figs">
    {C.PROOF_FIGS.map(([fig, label]) => (
     <div key={fig}><dt>{fig}</dt><dd>{label}</dd></div>
    ))}
   </dl>
   <Link className="et-textlink" href={C.CASE_HREF}>{C.CASE_LINK}</Link>
  </section>
 );
}

/** Six-source citation list, automotive hairline rows, with the AI answer shortlist node beside it. */
function Ecosystem() {
 return (
  <figure className="et-eco">
   <ol className="et-eco-src" role="list">
    {C.ECO_SOURCES.map(src => (
     <li className="et-eco-row" key={src.n}>
      <span className="et-eco-n">{src.n}</span>
      <div className="et-eco-body">
       <strong className="et-eco-name">{src.name}</strong>
       <p>
        {src.n === '06' ? (
         <>{src.body}<Link href="/services/youtube">YouTube</Link>{C.ECO_06_MID}<Link href={C.ECO_06_LINK2.href}>{C.ECO_06_LINK2.label}</Link>{C.ECO_06_END}</>
        ) : src.body}
       </p>
      </div>
     </li>
    ))}
   </ol>
   <div className="et-eco-out">
    <p className="et-eco-node">{C.ECO_NODE}</p>
    <div className="et-eco-sl" aria-hidden="true"><span className="is-slot" /><span /><span /></div>
   </div>
   <figcaption className="et-eco-cap">{C.ECO_CAPTION}</figcaption>
  </figure>
 );
}

export default function EdtechIndustry() {
 preload('/fonts/manrope-700.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-600.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-500.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-400.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 return (
  <Shell className="et-page shell-cinema">
   <Crumbs trail={[{name: 'Industries', path: '/industries'}, {name: C.BREADCRUMB, path: C.SLUG}]} />
   <JsonLd data={[serviceLd, webPageLd, faqLd]} />
   <div className="et" id="et-root">
    <section className="et-hero" id="et-top" aria-labelledby="et-h1">
     <i className="et-cool" aria-hidden="true" />
     <div className="et-hero-in">
      <div className="et-hero-top">
       <nav aria-label="Breadcrumb">
        <p className="et-crumb">
         <Link href="/">Home</Link><span className="et-sep" aria-hidden="true">›</span>
         <Link href="/industries">Industries</Link><span className="et-sep" aria-hidden="true">›</span>
         <Link href={C.SLUG} aria-current="page">{C.BREADCRUMB}</Link>
        </p>
       </nav>
       <p className="et-eyebrow">{C.EYEBROW}</p>
      </div>
      <div className="et-hero-copy">
       <h1 id="et-h1">{C.H1}</h1>
       <p className="et-lead">{C.LEAD}</p>
      </div>
      <Ctas />
      <div className="et-hero-card">
       <HeroDeck />
      </div>
     </div>
    </section>

    <ProofBand />

    <section className="et-sec et-dal" id="et-answer" aria-label="Summary">
     <p className="et-dal-p"><strong>{C.DAL_LEAD_BEFORE}</strong>{C.DAL_LEAD_MID}<strong>{C.DAL_LEAD_KW}</strong>{C.DAL_LEAD_AFTER}</p>
     <p className="et-fresh">{C.FRESHNESS}</p>
    </section>

    <section className="et-sec" id="et-why" aria-labelledby="et-why-h">
     <div className="et-split">
      <Chip>{C.LBL_WHY}</Chip>
      <div>
       <h2 id="et-why-h">{C.H2_WHY}</h2>
       <p className="et-lead">{C.WHY_P1}</p>
       <p className="et-lead et-lead2">
        {C.WHY_P2_BEFORE}
        <a href={C.WHY_P2_LINK.href}>{C.WHY_P2_LINK.label}</a>
        {C.WHY_P2_AFTER}
       </p>
      </div>
      <div className="et-covers">
       <h3 className="et-subh">{C.H3_INCLUDED}</h3>
       <p className="et-rows-h" id="et-covers">{C.COVERS_LABEL}</p>
       <ul className="et-dash" aria-labelledby="et-covers" role="list">
        <li>{C.COVERS}</li>
       </ul>
       <p className="et-rows-h et-rows-h2" id="et-out">{C.NOT_COVERED_LABEL}</p>
       <ul className="et-dash et-dash-no" aria-labelledby="et-out" role="list">
        <li>{C.NOT_COVERED}</li>
       </ul>
      </div>
     </div>

     <div className="et-block">
      <h3 className="et-subh">{C.H3_ECO}</h3>
      <Ecosystem />
     </div>

     <div className="et-block et-stbl et-t1">
      <table>
       <caption>{C.T1_CAPTION}</caption>
       <thead>
        <tr>{C.T1_HEADS.map(head => <th scope="col" key={head}>{head}</th>)}</tr>
       </thead>
       <tbody>
        {C.T1_ROWS.map(row => (
         <tr key={row[0]}>
          <th scope="row" data-l={C.T1_HEADS[0]}>{row[0]}</th>
          <td data-l={C.T1_HEADS[1]} className="et-q">{row[1]}</td>
          <td data-l={C.T1_HEADS[2]}>{row[2]}</td>
          <td data-l={C.T1_HEADS[3]}>{row[3]}</td>
         </tr>
        ))}
       </tbody>
      </table>
     </div>
    </section>

    <section className="et-sec" id="et-who" aria-labelledby="et-who-h">
     <div className="et-sh">
      <Chip>{C.LBL_WHO}</Chip>
      <h2 id="et-who-h">{C.H2_WHO}</h2>
      <p className="et-lead">{C.WHO_LEAD}</p>
     </div>
     <ul className="et-segs" role="list">
      {C.SEGMENTS.map(seg => (
       <li className="et-seg" key={seg.title}>
        <h3>{seg.title}</h3>
        <p>{seg.line}</p>
        <p className="et-seg-q"><span className="et-seg-lab">{C.SEG_PROMPT_LABEL}</span>{seg.prompt}</p>
       </li>
      ))}
     </ul>
     <p className="et-note">{C.SEG_FOOT}</p>
    </section>

    <section className="et-sec" id="et-framework" aria-labelledby="et-fw-h">
     <div className="et-split">
      <Chip>{C.LBL_FW}</Chip>
      <div>
       <h2 id="et-fw-h">{C.H2_FW}</h2>
       <p className="et-lead">{C.FW_LEAD_BEFORE}<Link href={C.FW_LEAD_LINK.href}>{C.FW_LEAD_LINK.label}</Link>{C.FW_LEAD_AFTER}</p>
      </div>
      <ol className="et-start" role="list">
       {C.STEPS.map(([title, line], i) => (
        <li key={title}>
         <span aria-hidden="true">{`0${i + 1}`}</span>
         <div><h3>{title}</h3><p>{line}</p></div>
        </li>
       ))}
      </ol>
     </div>

     <div className="et-block">
      <h3 className="et-subh">{C.H3_SVC}</h3>
      <ul className="et-svcs" role="list">
       {C.SERVICES.map(svc => (
        <li key={svc.href}>
         <Link className="et-svc" href={svc.href}>
          <b>{svc.label}</b>
          <p>{svc.line}</p>
          <span aria-hidden="true">→</span>
         </Link>
        </li>
       ))}
      </ul>
     </div>

     <div className="et-block">
      <h3 className="et-subh">{C.H3_DIFF}</h3>
      <p className="et-lead">{C.DIFF_LEAD}</p>
      <div className="et-stbl et-t2">
       <table>
        <caption>{C.T2_CAPTION}</caption>
        <thead>
         <tr>{C.T2_HEADS.map((head, i) => <th scope="col" key={head} className={i === 2 ? 'et-geo' : undefined}>{head}</th>)}</tr>
        </thead>
        <tbody>
         {C.T2_ROWS.map(row => (
          <tr key={row[0]}>
           <th scope="row" data-l={C.T2_HEADS[0]}>{row[0]}</th>
           <td data-l={C.T2_HEADS[1]}>{row[1]}</td>
           <td data-l={C.T2_HEADS[2]} className="et-geo">{row[2]}</td>
          </tr>
         ))}
        </tbody>
       </table>
      </div>
     </div>
    </section>

    <section className="et-sec" id="et-proof-block" aria-labelledby="et-sa-h">
     <div className="et-sh">
      <Chip>{C.LBL_PROOF}</Chip>
      <h2 id="et-sa-h">{C.H2_PROOF}</h2>
      <p className="et-lead">{C.PROOF_INTRO}</p>
     </div>
     <dl className="et-keys">
      {C.PROOF_KEYS.map(([fig, label]) => (
       <div key={fig}><dt>{fig}</dt><dd>{label}</dd></div>
      ))}
     </dl>
     <p className="et-body">{C.PROOF_QUERIES}</p>
     <p className="et-body">{C.PROOF_PLACEMENTS}</p>

     <ol className="et-tl" role="list" aria-label="StarAgile on ChatGPT, 3 August to 7 September 2026">
      {C.TL_ITEMS.map(item => (
       <li className={`et-tl-item is-${item.node}`} key={item.datetime}>
        <span className="et-tl-node" aria-hidden="true" />
        <time dateTime={item.datetime}>{item.date}</time>
        <p>{item.body}</p>
       </li>
      ))}
     </ol>

     <div className="et-lower">
      <div className="et-engine et-stbl">
       <table>
        <caption>{C.ENG_CAPTION}</caption>
        <thead>
         <tr>{C.ENG_HEADS.map(head => <th scope="col" key={head}>{head}</th>)}</tr>
        </thead>
        <tbody>
         {C.ENGINES.map(row => (
          <Fragment key={row.name}>
           <tr>
            <th scope="row" data-l={C.ENG_HEADS[0]}>{row.name}</th>
            <td data-l={C.ENG_HEADS[1]}>{row.first}</td>
            <td data-l={C.ENG_HEADS[2]}>{row.total}</td>
           </tr>
           <tr className="et-barrow" aria-hidden="true">
            <td colSpan={3}>
             <span className="et-bar"><span className="et-bar-fill" style={{width: `${((row.first / row.total) * 100).toFixed(2)}%`}} /></span>
            </td>
           </tr>
          </Fragment>
         ))}
        </tbody>
       </table>
      </div>
      <aside className="et-gap" aria-labelledby="et-gap-h">
       <p className="et-gap-lab" id="et-gap-h">{C.GAP_LABEL}</p>
       <p>{C.GAP_NOTE}</p>
      </aside>
     </div>

     <div className="et-midcta">
      <Link className="et-btn et-btn-ember" href={C.CTA_PRIMARY_HREF}>{C.CTA_PRIMARY}</Link>
      <Link className="et-textlink" href={C.CASE_HREF}>{C.CASE_LINK}</Link>
     </div>
    </section>

    <section className="et-sec" id="et-prompts" aria-labelledby="et-prompts-h">
     <div className="et-sh">
      <Chip>{C.LBL_PROMPTS}</Chip>
      <h2 id="et-prompts-h">{C.H2_PROMPTS}</h2>
      <p className="et-lead">{C.PROMPTS_LEAD}</p>
     </div>
     <div className="et-pgroups">
      {C.PROMPT_GROUPS.map(group => (
       <div className="et-pgroup" key={group.name}>
        <h3>{group.name}</h3>
        <ol className="et-plist" role="list">
         {group.items.map((item, i) => <li key={item}><span className="et-ix" aria-hidden="true">{`0${i + 1}`}</span><span>{item}</span></li>)}
        </ol>
       </div>
      ))}
     </div>
     <div className="et-legend">
      <p className="et-legend-lab" id="et-legend-h">{C.LEGEND_LABEL}</p>
      <ul role="list" aria-labelledby="et-legend-h">
       {C.LEGEND_STATES.map(([label, cls]) => <li key={label}><span className={`et-state ${cls}`}>{label}</span></li>)}
      </ul>
     </div>
    </section>

    <section className="et-sec et-split" id="et-90" aria-labelledby="et-90-h">
     <Chip>{C.LBL_90}</Chip>
     <div>
      <h2 id="et-90-h">{C.H2_90}</h2>
      <p className="et-lead">{C.NINETY_LEAD}</p>
     </div>
     <ol className="et-cad" role="list">
      {C.PHASES.map(phase => (
       <li key={phase.title}>
        <small>{phase.when}</small>
        <h3>{phase.title}</h3>
        <p>{phase.body}</p>
       </li>
      ))}
     </ol>
    </section>

    <section className="et-sec et-split" id="et-fit" aria-labelledby="et-fit-h">
     <Chip>{C.LBL_FIT}</Chip>
     <div>
      <h2 id="et-fit-h">{C.H2_FIT}</h2>
     </div>
     <div className="et-fls">
      <div className="et-fl et-fl-yes">
       <h3 id="et-fit-yes">{C.FIT_YES_H}</h3>
       <ul aria-labelledby="et-fit-yes" role="list">{C.FIT_YES.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="et-fl et-fl-no">
       <h3 id="et-fit-no">{C.FIT_NO_H}</h3>
       <ul aria-labelledby="et-fit-no" role="list">{C.FIT_NO.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <p className="et-note">{C.FIT_FEE_BEFORE}<Link href={C.PRICING_LINK.href}>{C.PRICING_LINK.label}</Link>{C.FIT_FEE_AFTER}</p>
     </div>
    </section>

    <section className="et-sec et-split et-faqsec" id="et-faq" aria-labelledby="et-faq-h">
     <Chip>{C.LBL_FAQ}</Chip>
     <h2 className="et-faqh" id="et-faq-h">{C.H2_FAQ}</h2>
     <div className="et-faq">
      {C.FAQS.map((item, i) => (
       <details key={item.q} open={i === 0}>
        <summary><h3>{item.q}</h3></summary>
        <p><LinkedText text={item.a} links={item.links} /></p>
       </details>
      ))}
     </div>
    </section>

    <section className="et-band" id="et-final" aria-labelledby="et-fin-h">
     <i className="et-key" aria-hidden="true" />
     <Chip>{C.LBL_FIN}</Chip>
     <h2 id="et-fin-h">{C.H2_FIN}</h2>
     <p className="et-lead">{C.FIN_LEAD}</p>
     <Ctas band />
    </section>

    <div className="et-relw">
     <nav className="et-rel" aria-label="Related services and industries">
      <ul role="list">
       {C.RELATED.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
      </ul>
     </nav>
    </div>

    <nav className="et-rail" aria-label="Chapters">
     <i className="et-rail-bar" aria-hidden="true" />
     {RAIL.map(([id, label], i) => (
      <a className={i === 0 ? 'on' : undefined} href={`#${id}`} key={id}><b /><span>{label}</span></a>
     ))}
    </nav>
   </div>
  </Shell>
 );
}
