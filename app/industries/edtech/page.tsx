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

function Label({children}: {children: string}) {
 return <p className="et-lbl">{children}</p>;
}

function HeroCtas() {
 return (
  <div className="et-btns">
   <Link className="et-btn et-btn-p" href={C.CTA_PRIMARY_HREF}>{C.CTA_PRIMARY}</Link>
   <Link className="et-btn et-btn-s" href={C.CTA_SECONDARY_HREF}>{C.CTA_SECONDARY}</Link>
  </div>
 );
}

/** Static stack of all 3 example answers. No tabs, no cycling, no JS. */
function HeroMock() {
 return (
  <figure className="et-mock" aria-labelledby="et-mock-h">
   <div className="et-mock-head">
    <h2 id="et-mock-h" className="et-mock-h">{C.MOCK_H}</h2>
    <span className="et-badge">{C.MOCK_BADGE}</span>
   </div>
   <ol className="et-mock-list" role="list">
    {C.MOCK_ITEMS.map(item => (
     <li className="et-mock-item" key={item.tag}>
      <p className="et-mock-tag">{item.tag}</p>
      <p className="et-mock-q"><span className="et-cue" aria-hidden="true">›</span>{item.prompt}</p>
      <ol className="et-sl" role="list">
       <li className="et-sl-row is-brand">
        <span className="et-rank" aria-hidden="true">[1]</span>
        <span className="et-sl-txt"><span className="et-slot">{C.MOCK_SLOT}</span> {item.reason}</span>
       </li>
       {C.MOCK_OTHERS.map((other, i) => (
        <li className="et-sl-row is-other" key={other}>
         <span className="et-rank" aria-hidden="true">[{i + 2}]</span>
         <span className="et-sl-txt">{other}</span>
        </li>
       ))}
      </ol>
      <ul className="et-chips" role="list">
       {item.chips.map(chip => <li className="et-chip" key={chip}><i aria-hidden="true" />{chip}</li>)}
      </ul>
     </li>
    ))}
   </ol>
   <figcaption className="et-mock-cap">{C.MOCK_CAPTION}</figcaption>
  </figure>
 );
}

function ProofStrip() {
 return (
  <aside className="et-proof" aria-labelledby="et-proof-h">
   <div className="et-proof-top">
    <p id="et-proof-h" className="et-proof-name">{C.PROOF_NAME}</p>
    <span className="et-pill">{C.PROOF_WINDOW}</span>
   </div>
   <dl className="et-proof-figs">
    {C.PROOF_FIGS.map(([fig, label]) => (
     <div key={fig}><dt>{fig}</dt><dd>{label}</dd></div>
    ))}
   </dl>
   <Link className="et-proof-link" href={C.CASE_HREF}>{C.CASE_LINK}</Link>
  </aside>
 );
}

/**
 * Decorative connector paths, one per source row (01 to 06), drawn in the gutter between the 1x6 source list and the node.
 * Coordinates are percentages of the gutter box (preserveAspectRatio none), so each path starts at its row's centre at every desktop width.
 */
const ECO_PATHS = Array.from({length: 6}, (_, i) => {
 const y = ((i + 0.5) / 6) * 100;
 return `M0 ${y.toFixed(2)} C 55 ${y.toFixed(2)}, 45 50, 96 50`;
});

/** Six-source citation ecosystem. Static cards; connectors are a decorative inline SVG (desktop only). */
function Ecosystem() {
 const ys = [50, 150, 250];
 return (
  <figure className="et-eco">
   <ol className="et-eco-src" role="list">
    {C.ECO_SOURCES.map(src => (
     <li className="et-eco-card" key={src.n}>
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
   <svg className="et-eco-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    {ECO_PATHS.map((d, i) => <path d={d} pathLength={1} key={d} style={{['--i' as string]: i}} />)}
    
   </svg>
   <div className="et-eco-out">
    <p className="et-eco-node">{C.ECO_NODE}</p>
    <div className="et-eco-sl" aria-hidden="true"><span /><span /><span /></div>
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
    <section className="et-hero" id="et-hero">
     <div className="et-vap" aria-hidden="true" />
     <div className="et-w">
      <nav className="et-crumb" aria-label="Breadcrumb">
       <Link href="/">Home</Link>
       <span className="et-sep" aria-hidden="true">›</span>
       <Link href="/industries">Industries</Link>
       <span className="et-sep" aria-hidden="true">›</span>
       <Link href={C.SLUG} aria-current="page">{C.BREADCRUMB}</Link>
      </nav>
      <div className="et-hg">
       <div className="et-hero-copy">
        <p className="et-eye">{C.EYEBROW}</p>
        <h1>{C.H1}</h1>
        <p className="et-lead">{C.LEAD}</p>
        <HeroCtas />
        <ProofStrip />
       </div>
       <HeroMock />
      </div>
     </div>
    </section>

    <section className="et-dal" id="et-answer" aria-label="Summary">
     <div className="et-w">
      <p className="et-ans et-dal-p"><strong>{C.DAL_LEAD_BEFORE}</strong>{C.DAL_LEAD_MID}<strong>{C.DAL_LEAD_KW}</strong>{C.DAL_LEAD_AFTER}</p>
      <p className="et-fresh">{C.FRESHNESS}</p>
     </div>
    </section>

    <section className="et-sec et-alt" id="et-why" aria-labelledby="et-why-h">
     <div className="et-w">
      <Label>{C.LBL_WHY}</Label>
      <h2 id="et-why-h">{C.H2_WHY}</h2>
      <p className="et-ans">{C.WHY_P1}</p>
      <p className="et-sub">
       {C.WHY_P2_BEFORE}
       <a href={C.WHY_P2_LINK.href}>{C.WHY_P2_LINK.label}</a>
       {C.WHY_P2_AFTER}
      </p>

      <div className="et-with-side et-included">
       <div className="et-included-txt">
        <h3 className="et-h3-gap">{C.H3_INCLUDED}</h3>
       </div>
       <div className="et-side-card">
        <p className="et-side-lab" id="et-covers">{C.COVERS_LABEL}</p>
        <ul aria-labelledby="et-covers" role="list">
         <li><span className="et-side-dot is-ring" aria-hidden="true" />{C.COVERS}</li>
        </ul>
        <p className="et-side-lab" id="et-out">{C.NOT_COVERED_LABEL}</p>
        <ul aria-labelledby="et-out" role="list">
         <li><span className="et-side-dot is-ring" aria-hidden="true" />{C.NOT_COVERED}</li>
        </ul>
       </div>
      </div>

      <h3 className="et-h3-gap">{C.H3_ECO}</h3>
      <Ecosystem />

      <div className="et-stbl et-t1">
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
     </div>
    </section>

    <section className="et-sec" id="et-who" aria-labelledby="et-who-h">
     <div className="et-w">
      <Label>{C.LBL_WHO}</Label>
      <h2 id="et-who-h">{C.H2_WHO}</h2>
      <p className="et-ans">{C.WHO_LEAD}</p>
      <ul className="et-segs" role="list">
       {C.SEGMENTS.map(seg => (
        <li className="et-card et-seg" key={seg.title}>
         <h3>{seg.title}</h3>
         <p>{seg.line}</p>
         <div className="et-pbox">
          <p className="et-pbox-lab">{C.SEG_PROMPT_LABEL}</p>
          <p className="et-pbox-q">{seg.prompt}</p>
         </div>
        </li>
       ))}
      </ul>
      <p className="et-note">{C.SEG_FOOT}</p>
     </div>
    </section>

    <section className="et-sec et-alt" id="et-framework" aria-labelledby="et-fw-h">
     <div className="et-w">
      <Label>{C.LBL_FW}</Label>
      <h2 id="et-fw-h">{C.H2_FW}</h2>
      <p className="et-ans">{C.FW_LEAD_BEFORE}<Link href={C.FW_LEAD_LINK.href}>{C.FW_LEAD_LINK.label}</Link>{C.FW_LEAD_AFTER}</p>
      <ol className="et-map-ol" role="list">
       {C.STEPS.map(([title, line], i) => (
        <li className="et-st" key={title}>
         <div className="et-ring" aria-hidden="true">{i + 1}</div>
         <h3>{title}</h3>
         <p>{line}</p>
        </li>
       ))}
      </ol>

      <h3 className="et-h3-gap">{C.H3_SVC}</h3>
      <ul className="et-g3 et-svcs" role="list">
       {C.SERVICES.map(svc => (
        <li className="et-card" key={svc.href}>
         <p><Link className="et-svc-link" href={svc.href}>{svc.label}</Link>: {svc.line}</p>
        </li>
       ))}
      </ul>

      <h3 className="et-h3-gap">{C.H3_DIFF}</h3>
      <p className="et-ans">{C.DIFF_LEAD}</p>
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
     <div className="et-w">
      <Label>{C.LBL_PROOF}</Label>
      <h2 id="et-sa-h">{C.H2_PROOF}</h2>
      <p className="et-ans">{C.PROOF_INTRO}</p>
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
       <div className="et-engine">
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
       <div className="et-btns">
        <Link className="et-btn et-btn-p" href={C.CTA_PRIMARY_HREF}>{C.CTA_PRIMARY}</Link>
        <Link className="et-textlink" href={C.CASE_HREF}>{C.CASE_LINK}</Link>
       </div>
      </div>
     </div>
    </section>

    <section className="et-sec et-alt" id="et-prompts" aria-labelledby="et-prompts-h">
     <div className="et-w">
      <Label>{C.LBL_PROMPTS}</Label>
      <h2 id="et-prompts-h">{C.H2_PROMPTS}</h2>
      <p className="et-ans">{C.PROMPTS_LEAD}</p>
      <div className="et-pgroups">
       {C.PROMPT_GROUPS.map(group => (
        <div className="et-pgroup" key={group.name}>
         <h3>{group.name}</h3>
         <ul role="list">
          {group.items.map(item => <li key={item}><span className="et-cue" aria-hidden="true">›</span><span>{item}</span></li>)}
         </ul>
        </div>
       ))}
      </div>
      <div className="et-legend">
       <p className="et-legend-lab" id="et-legend-h">{C.LEGEND_LABEL}</p>
       <ul role="list" aria-labelledby="et-legend-h">
        {C.LEGEND_STATES.map(([label, cls]) => <li key={label}><span className={`et-state ${cls}`}>{label}</span></li>)}
       </ul>
      </div>
     </div>
    </section>

    <section className="et-sec" id="et-90" aria-labelledby="et-90-h">
     <div className="et-w">
      <Label>{C.LBL_90}</Label>
      <h2 id="et-90-h">{C.H2_90}</h2>
      <p className="et-ans">{C.NINETY_LEAD}</p>
      <ol className="et-90" role="list">
       {C.PHASES.map((phase, i) => (
        <li className="et-card et-90-item" key={phase.title}>
         <span className={`et-90-rail r${i + 1}`} aria-hidden="true" />
         <p className="et-90-when">{phase.when}</p>
         <h3>{phase.title}</h3>
         <p>{phase.body}</p>
        </li>
       ))}
      </ol>
     </div>
    </section>

    <section className="et-sec et-alt" id="et-fit" aria-labelledby="et-fit-h">
     <div className="et-w">
      <Label>{C.LBL_FIT}</Label>
      <h2 id="et-fit-h">{C.H2_FIT}</h2>
      <div className="et-split et-fit">
       <div className="et-card et-good">
        <h3>{C.FIT_YES_H}</h3>
        <ul role="list">{C.FIT_YES.map(item => <li key={item}>{item}</li>)}</ul>
       </div>
       <div className="et-card et-bad">
        <h3>{C.FIT_NO_H}</h3>
        <ul role="list">{C.FIT_NO.map(item => <li key={item}>{item}</li>)}</ul>
       </div>
      </div>
      <p className="et-note">{C.FIT_FEE_BEFORE}<Link href={C.PRICING_LINK.href}>{C.PRICING_LINK.label}</Link>{C.FIT_FEE_AFTER}</p>
     </div>
    </section>

    <section className="et-sec" id="et-faq" aria-labelledby="et-faq-h">
     <div className="et-w">
      <Label>{C.LBL_FAQ}</Label>
      <h2 id="et-faq-h">{C.H2_FAQ}</h2>
      <div className="et-faq">
       {C.FAQS.map((item, i) => (
        <details className="et-fq" key={item.q} open={i === 0}>
         <summary>
          <h3>{item.q}<span className="et-pm" aria-hidden="true" /></h3>
         </summary>
         <p><LinkedText text={item.a} links={item.links} /></p>
        </details>
       ))}
      </div>
     </div>
    </section>

    <section className="et-sec et-final" id="et-final" aria-labelledby="et-fin-h">
     <div className="et-w">
      <div className="et-fin">
       <div className="et-vap et-vap-fin" aria-hidden="true" />
       <div className="et-fin-copy">
        <Label>{C.LBL_FIN}</Label>
        <h2 id="et-fin-h">{C.H2_FIN}</h2>
        <p className="et-lead et-lead-fin">{C.FIN_LEAD}</p>
       </div>
       <HeroCtas />
      </div>
      <nav className="et-relrow" aria-label="Related services and industries">
       <ul className="et-rel" role="list">
        {C.RELATED.map(link => <li key={link.href}><Link href={link.href}>{link.label}</Link></li>)}
       </ul>
      </nav>
     </div>
    </section>
   </div>
  </Shell>
 );
}
