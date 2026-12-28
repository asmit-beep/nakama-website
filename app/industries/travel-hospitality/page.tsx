import type {Metadata} from 'next';
import {Fragment, type ReactNode} from 'react';
import Link from 'next/link';
import {preload} from 'react-dom';
import {pageMeta, Crumbs, JsonLd, abs, SITE_URL} from '@/lib/seo';
import {Shell} from '../../site';
import {TravelHospitalityMotion} from './motion';
import {CitationFootprintSvg, EngineSplitSvg} from './svgs';
import {
 AI_P1, AI_P2, AI_P3, AUDIENCE, BIG_90, BREADCRUMB, CARD_ENG_H, CARD_ENGINES, CARD_PROMPT,
 CARD_PROMPT_LABEL, CARD_TAG, CHIP_90, CHIP_AI, CHIP_DEF, CHIP_FAQ, CHIP_FIT, CHIP_MAP, CHIP_NEXT,
 CHIP_OTA, CHIP_PROMPTS, CHIP_RULES, CHIP_SVC, CHIP_WHO, COVERS, COVERS_H, CTA_PRIMARY, CTA_PRIMARY_HREF,
 CTA_SECONDARY, CTA_SECONDARY_HREF, D90_LEAD, DEF_P1, DIFF_HEADS, DIFF_LEAD, DIFF_ROWS, EYEBROW, FAQ,
 FAQ_LEAD, FIT_LEAD, FIT_NO, FIT_NO_H, FIT_YES, FIT_YES_H, FRESHNESS, GO_LIVE_DATE, H1, H2_90, H2_AI,
 H2_DEF, H2_FAQ, H2_FIT, H2_MAP, H2_NEXT, H2_OTA, H2_PROMPTS, H2_RULES, H2_SVC, H2_WHO, H3_DIFF,
 HERO_ANSWER_LABEL, HERO_BACK_TAGS, HERO_PROMPT, HERO_PROMPT_LABEL, HERO_ROWS, HERO_TAG, LEAD, LOGOS,
 LOGOS_LABEL, MAP_CHIPS, MAP_CTA, MAP_LEAD, MAP_STEPS, META, MID_CTA, MODIFIED_DATE, NEXT_LEAD, OTA_LEAD,
 PREVIEW, PROMPTS, PROMPTS_LEAD, RAIL, RELATED, RELATED_LABEL, RULES, RULES_LEAD, SEGMENT_CARDS,
 SERVICE_NAME, SERVICE_TYPE, SERVICES, SLUG, SUBLINE, SVC_LEAD, T1_CAPTION, T1_HEADS, T1_NOTE, T1_ROWS,
 T2_CAPTION, T2_HEADS, T2_ROWS, T3_CAPTION, T3_HEADS, T3_ROWS, T4_CAPTION, T4_HEADS, T4_ROWS, TITLE,
 WHO_LEAD,
} from './copy';
import './travel-hospitality.css';

const robots: Metadata['robots'] = PREVIEW
 ? {index: false, follow: true, googleBot: {index: false, follow: true}}
 : {index: true, follow: true, googleBot: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1}};

export const metadata: Metadata = {
 ...pageMeta(SLUG, {
  title: TITLE,
  description: META,
  image: {url: '/opengraph-image.png', width: 1200, height: 630, alt: 'Nakama Growth'},
 }),
 alternates: {
  canonical: SLUG,
  types: {'application/rss+xml': [{url: '/rss.xml', title: 'Nakama Growth field notes'}]},
 },
 robots,
};

/** Strip markdown links for 1:1 plain-text FAQPage JSON-LD parity. */
function plain(s: string): string {
 return s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}

/** Part D4 external link rel rules: blog.google & business-standard.com dofollow (noopener);
 *  milestoneinternet.com & localfalcon.com nofollow noopener. */
const NOFOLLOW_HOSTS = new Set(['www.milestoneinternet.com', 'milestoneinternet.com', 'www.localfalcon.com', 'localfalcon.com']);

function externalRel(href: string): string {
 try {
  const host = new URL(href).hostname.toLowerCase();
  return NOFOLLOW_HOSTS.has(host) ? 'nofollow noopener' : 'noopener';
 } catch {
  return 'noopener';
 }
}

function Rich({text}: {text: string}) {
 const out: ReactNode[] = [];
 const re = /\[([^\]]+)\]\(([^)]+)\)/g;
 let last = 0;
 let match: RegExpExecArray | null;
 while ((match = re.exec(text)) !== null) {
  if (match.index > last) out.push(text.slice(last, match.index));
  const [, label, href] = match;
  if (href.startsWith('http://') || href.startsWith('https://')) {
   out.push(
    <a key={match.index} href={href} target="_blank" rel={externalRel(href)}>
     {label}
    </a>
   );
  } else {
   out.push(<Link key={match.index} href={href}>{label}</Link>);
  }
  last = match.index + match[0].length;
 }
 if (last < text.length) out.push(text.slice(last));
 return <>{out}</>;
}

const serviceLd = {
 '@context': 'https://schema.org',
 '@type': 'Service',
 '@id': abs(`${SLUG}#service`),
 name: SERVICE_NAME,
 serviceType: SERVICE_TYPE,
 url: abs(SLUG),
 description: META,
 provider: {'@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Nakama Growth'},
 audience: {'@type': 'BusinessAudience', audienceType: AUDIENCE},
 areaServed: [
  {'@type': 'Country', name: 'India'},
  {'@type': 'Country', name: 'United States'},
  {'@type': 'Country', name: 'United Kingdom'},
  {'@type': 'Country', name: 'United Arab Emirates'},
  {'@type': 'Country', name: 'Singapore'},
  {'@type': 'Place', name: 'Worldwide'},
 ],
};

const webPageLd = {
 '@context': 'https://schema.org',
 '@type': 'WebPage',
 '@id': abs(`${SLUG}#webpage`),
 url: abs(SLUG),
 name: TITLE,
 description: META,
 inLanguage: 'en',
 isPartOf: {'@id': `${SITE_URL}/#website`},
 publisher: {'@id': `${SITE_URL}/#organization`},
 about: {'@id': abs(`${SLUG}#service`)},
 ...(GO_LIVE_DATE ? {datePublished: GO_LIVE_DATE, dateModified: MODIFIED_DATE || GO_LIVE_DATE} : {}),
};

const faqLd = {
 '@context': 'https://schema.org',
 '@type': 'FAQPage',
 '@id': abs(`${SLUG}#faq`),
 mainEntity: FAQ.map(({q, a}) => ({
  '@type': 'Question',
  name: q,
  acceptedAnswer: {'@type': 'Answer', text: plain(a)},
 })),
};

function Ctas({band = false}: {band?: boolean}) {
 return (
  <div className="tr-ctas">
   <Link className={band ? 'tr-btn tr-btn-cream' : 'tr-btn tr-btn-ember'} href={CTA_PRIMARY_HREF}>{CTA_PRIMARY}</Link>
   <Link className="tr-btn tr-btn-ghost" href={CTA_SECONDARY_HREF}>{CTA_SECONDARY}</Link>
  </div>
 );
}

function Chip({children}: {children: string}) {
 const [num, ...rest] = children.split(' · ');
 return <p className="tr-chip"><span>{num}</span>{rest.join(' · ')}</p>;
}

export default function TravelHospitalityIndustry() {
 preload('/fonts/manrope-700.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-600.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-500.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-400.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 return (
  <Shell className="tr-page shell-cinema">
   <Crumbs trail={[{name: 'Industries', path: '/industries'}, {name: BREADCRUMB, path: SLUG}]} />
   <JsonLd data={[webPageLd, serviceLd, faqLd]} />
   <TravelHospitalityMotion />
   <div className="tr">
    <section className="tr-hero" id="th-top" aria-labelledby="h1">
     <i className="tr-cool" aria-hidden="true" />
     <div className="tr-hero-in">
      <div className="tr-hero-top">
       <nav aria-label="Breadcrumb">
        <p className="tr-crumb">
         <Link href="/">Home</Link><span className="tr-sep" aria-hidden="true">›</span>
         <Link href="/industries">Industries</Link><span className="tr-sep" aria-hidden="true">›</span>
         <Link href={SLUG} aria-current="page">{BREADCRUMB}</Link>
        </p>
       </nav>
       <p className="tr-eyebrow"><i className="tr-rec" aria-hidden="true" />{EYEBROW}</p>
      </div>
      <div className="tr-hero-copy">
       <h1 id="h1">{H1}</h1>
       <p className="tr-sub">{SUBLINE}</p>
      </div>
      <Ctas />
      <div className="tr-hero-card">
       <div className="tr-ws-stack">
        <span className="tr-ws-sheet tr-ws-sheet--3" data-tag={HERO_BACK_TAGS[1]} aria-hidden="true" />
        <span className="tr-ws-sheet tr-ws-sheet--2" data-tag={HERO_BACK_TAGS[0]} aria-hidden="true" />
        <figure className="tr-ws tr-ws--hero" data-tag={HERO_TAG} aria-label="AI answer for a traveler prompt">
         <dl className="tr-ws-rows">
          <dt>{HERO_PROMPT_LABEL}</dt>
          <dd className="tr-ws-q">{HERO_PROMPT}</dd>
         </dl>
         <p className="tr-ws-eh"><span>{HERO_ANSWER_LABEL}</span></p>
         <dl className="tr-ws-eng">
          {HERO_ROWS.map(row => (
           <Fragment key={row.name}>
            <dt className={row.mute ? 'tr-ws-mute' : undefined}>{row.name}</dt>
            <dd className={row.mute ? 'tr-ws-mute' : undefined}>{row.state}</dd>
           </Fragment>
          ))}
         </dl>
        </figure>
       </div>
      </div>
     </div>
    </section>

    <section className="tr-sec tr-proof" id="proof" aria-labelledby="proof-l">
     <p className="tr-chip"><span>02</span>Proof</p>
     <p className="tr-lgh" id="proof-l">{LOGOS_LABEL}</p>
     <ul className="tr-lr" aria-labelledby="proof-l">
      {LOGOS.map(logo => (
       <li key={logo.name} className={[logo.word ? 'is-word' : '', logo.lockup ? 'is-lockup' : ''].filter(Boolean).join(' ') || undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element -- existing client marks, fixed size */}
        <img src={logo.src} alt={logo.word ? logo.name : ''} width={logo.w} height={logo.h} loading="lazy" decoding="async" />
        {logo.word ? null : <span>{logo.name}</span>}
       </li>
      ))}
     </ul>
    </section>

    <section className="tr-sec tr-split tr-rv" id="what-it-is" aria-labelledby="def-h">
     <Chip>{CHIP_DEF}</Chip>
     <div>
      <h2 id="def-h">{H2_DEF}</h2>
      <p className="tr-lead tr-def-lead">{LEAD}</p>
      <p className="tr-lead"><Rich text={DEF_P1} /></p>
     </div>
     <div>
      <p className="tr-rows-h">{COVERS_H}</p>
      <ul className="tr-dash">
       {COVERS.map(item => <li key={item}>{item}</li>)}
      </ul>
     </div>
     <CitationFootprintSvg />
     <div className="tr-cmp-wrap">
      <h3 id="cmp-h">{H3_DIFF}</h3>
      <p className="tr-lead">{DIFF_LEAD}</p>
      <div className="tr-cmp">
       <p className="tr-cmp-h" aria-hidden="true">
        <span>{DIFF_HEADS[0]}</span>
        <span>{DIFF_HEADS[1]}</span>
        <span className="tr-cmp-geo">{DIFF_HEADS[2]}</span>
       </p>
       <ul aria-labelledby="cmp-h">
        {DIFF_ROWS.map(row => (
         <li className="tr-cmp-r" key={row[0]}>
          <p className="tr-cmp-k">{row[0]}</p>
          <p className="tr-cmp-seo" aria-label={`${DIFF_HEADS[1]}: ${row[1]}`}>{row[1]}</p>
          <p className="tr-cmp-geo" aria-label={`${DIFF_HEADS[2]}: ${row[2]}`}>{row[2]}</p>
         </li>
        ))}
       </ul>
      </div>
     </div>
    </section>

    <section className="tr-sec tr-split tr-band-card tr-rv" id="how-ai-search-works" aria-labelledby="ai-h">
     <Chip>{CHIP_AI}</Chip>
     <div>
      <h2 id="ai-h">{H2_AI}</h2>
      <p className="tr-lead">{AI_P1}</p>
     </div>
     <div>
      <p className="tr-lead">{AI_P2}</p>
      <p className="tr-lead tr-lead2"><Rich text={AI_P3} /></p>
     </div>
     <EngineSplitSvg />
     <div className="tr-full">
      <div className="tr-tbl tr-t1">
       <table role="table">
        <caption>{T1_CAPTION}</caption>
        <thead role="rowgroup">
         <tr role="row">
          {T1_HEADS.map(h => <th key={h} scope="col" role="columnheader">{h}</th>)}
         </tr>
        </thead>
        <tbody role="rowgroup">
         {T1_ROWS.map(row => (
          <tr key={row[0]} role="row">
           <th scope="row" role="rowheader" data-l={T1_HEADS[0]}>{row[0]}</th>
           <td role="cell" data-l={T1_HEADS[1]}>{row[1]}</td>
           <td role="cell" data-l={T1_HEADS[2]}><Rich text={row[2]} /></td>
           <td role="cell" className="tr-em" data-l={T1_HEADS[3]}>{row[3]}</td>
          </tr>
         ))}
        </tbody>
       </table>
      </div>
      <p className="tr-note">{T1_NOTE}</p>
     </div>
    </section>

    <section className="tr-sec tr-split tr-rv" id="otas-direct" aria-labelledby="ota-h">
     <Chip>{CHIP_OTA}</Chip>
     <div>
      <h2 id="ota-h">{H2_OTA}</h2>
     </div>
     <div>
      <p className="tr-lead">{OTA_LEAD}</p>
     </div>
     <div className="tr-full">
      <div className="tr-tbl tr-t2">
       <table role="table">
        <caption>{T2_CAPTION}</caption>
        <thead role="rowgroup">
         <tr role="row">
          {T2_HEADS.map(h => <th key={h} scope="col" role="columnheader">{h}</th>)}
         </tr>
        </thead>
        <tbody role="rowgroup">
         {T2_ROWS.map(row => (
          <tr key={row[0]} role="row">
           <th scope="row" role="rowheader" data-l={T2_HEADS[0]}>{row[0]}</th>
           <td role="cell" data-l={T2_HEADS[1]}>{row[1]}</td>
           <td role="cell" className="tr-direct" data-l={T2_HEADS[2]}>{row[2]}</td>
          </tr>
         ))}
        </tbody>
       </table>
      </div>
      <p className="tr-map-cta tr-mid-cta"><Link href={CTA_PRIMARY_HREF}>{MID_CTA}</Link></p>
     </div>
    </section>

    <section className="tr-sec tr-who tr-rv" id="who" aria-labelledby="who-h">
     <div className="tr-sh">
      <Chip>{CHIP_WHO}</Chip>
      <h2 id="who-h">{H2_WHO}</h2>
      <p className="tr-lead">{WHO_LEAD}</p>
     </div>
     <ul className="tr-segs" role="list">
      {SEGMENT_CARDS.map(([tag, title, blurb]) => (
       <li className="tr-seg" key={title}>
        <p className="tr-tag">{tag}</p>
        <h3>{title}</h3>
        <p>{blurb}</p>
       </li>
      ))}
     </ul>
     <div className="tr-tbl tr-t3">
      <table role="table">
       <caption>{T3_CAPTION}</caption>
       <thead role="rowgroup">
        <tr role="row">
         {T3_HEADS.map(h => <th key={h} scope="col" role="columnheader">{h}</th>)}
        </tr>
       </thead>
       <tbody role="rowgroup">
        {T3_ROWS.map(row => (
         <tr key={row[0]} role="row">
          <th scope="row" role="rowheader" data-l={T3_HEADS[0]}>{row[0]}</th>
          <td role="cell" className="tr-em" data-l={T3_HEADS[1]}>{row[1]}</td>
          <td role="cell" data-l={T3_HEADS[2]}>{row[2]}</td>
          <td role="cell" data-l={T3_HEADS[3]}>{row[3]}</td>
         </tr>
        ))}
       </tbody>
      </table>
     </div>
    </section>

    <section className="tr-sec tr-band-card2 tr-rv" id="framework" aria-labelledby="map-h">
     <div className="tr-pgrid">
      <div className="tr-psticky">
       <Chip>{CHIP_MAP}</Chip>
       <h2 id="map-h">{H2_MAP}</h2>
       <p className="tr-lead">{MAP_LEAD}</p>
       <ol className="tr-map-idx" aria-hidden="true">
        {MAP_STEPS.map(([n, h], i) => (
         <li className={i === 0 ? 'on' : undefined} key={n}><span>{n}</span>{h}</li>
        ))}
       </ol>
      </div>
      <div className="tr-map-cards">
       {MAP_STEPS.map(([n, h, p], i) => (
        <article className={i === 0 ? 'tr-map-step on' : 'tr-map-step'} key={n}>
         <span className="tr-bar-top">{n} / 06</span>
         <h3>{h}</h3>
         <p><Rich text={p} /></p>
         {i === MAP_STEPS.length - 1 ? (
          <ul className="tr-map-chips">{MAP_CHIPS.map(chip => <li key={chip}>{chip}</li>)}</ul>
         ) : null}
        </article>
       ))}
       <p className="tr-map-cta"><Link href={CTA_PRIMARY_HREF}>{MAP_CTA}</Link></p>
      </div>
     </div>
    </section>

    <section className="tr-sec tr-svc tr-rv" id="services" aria-labelledby="svc-h">
     <div className="tr-sh">
      <Chip>{CHIP_SVC}</Chip>
      <h2 id="svc-h">{H2_SVC}</h2>
      <p className="tr-lead"><Rich text={SVC_LEAD} /></p>
     </div>
     <div className="tr-fits">
      {SERVICES.map(([h, href, p]) => (
       <Link className="tr-fit" href={href} key={href}>
        <b>{h}</b>
        <p>{p}</p>
        <span aria-hidden="true">→</span>
       </Link>
      ))}
     </div>
    </section>

    <section className="tr-sec tr-split tr-rv" id="rules" aria-labelledby="rules-h">
     <Chip>{CHIP_RULES}</Chip>
     <div>
      <h2 id="rules-h">{H2_RULES}</h2>
      <p className="tr-lead">{RULES_LEAD}</p>
     </div>
     <ol className="tr-start">
      {RULES.map(([n, h, p]) => (
       <li key={n}><span>{n}</span><div><b>{h}</b><p>{p}</p></div></li>
      ))}
     </ol>
    </section>

    <section className="tr-sec tr-rv" id="prompts" aria-labelledby="pr-h">
     <div className="tr-sh">
      <Chip>{CHIP_PROMPTS}</Chip>
      <h2 id="pr-h">{H2_PROMPTS}</h2>
      <p className="tr-lead">{PROMPTS_LEAD}</p>
     </div>
     <div className="tr-pr">
      <ol className="tr-plist">
       {PROMPTS.map((prompt, i) => (
        <li key={prompt}><span className="tr-ix">{String(i + 1).padStart(2, '0')}</span><span className="tr-pt">{prompt}</span></li>
       ))}
      </ol>
      <figure className="tr-ws tr-ws--prompts" data-tag={CARD_TAG} aria-label="Per-engine AI answer check for a traveler prompt">
       <dl className="tr-ws-rows">
        <dt>{CARD_PROMPT_LABEL}</dt>
        <dd className="tr-ws-q">{CARD_PROMPT}</dd>
       </dl>
       <p className="tr-ws-eh" aria-hidden="true"><span>{CARD_ENG_H[0]}</span><span>{CARD_ENG_H[1]}</span></p>
       <dl className="tr-ws-eng">
        {CARD_ENGINES.map(([engine, state]) => (
         <Fragment key={engine}><dt>{engine}</dt><dd>{state}</dd></Fragment>
        ))}
       </dl>
      </figure>
     </div>
    </section>

    <section className="tr-sec tr-split tr-band-card tr-rv" id="first-90-days" aria-labelledby="d90-h">
     <Chip>{CHIP_90}</Chip>
     <div>
      <h2 id="d90-h">{H2_90}</h2>
      <p className="tr-big" aria-hidden="true">{BIG_90}</p>
     </div>
     <div>
      <p className="tr-lead">{D90_LEAD}</p>
     </div>
     <div className="tr-full">
      <div className="tr-tbl tr-t4">
       <table role="table">
        <caption>{T4_CAPTION}</caption>
        <thead role="rowgroup">
         <tr role="row">
          {T4_HEADS.map(h => <th key={h} scope="col" role="columnheader">{h}</th>)}
         </tr>
        </thead>
        <tbody role="rowgroup">
         {T4_ROWS.map(row => (
          <tr key={row[0]} role="row">
           <th scope="row" role="rowheader" data-l={T4_HEADS[0]}>{row[0]}</th>
           <td role="cell" data-l={T4_HEADS[1]}>{row[1]}</td>
           <td role="cell" data-l={T4_HEADS[2]}>{row[2]}</td>
           <td role="cell" data-l={T4_HEADS[3]}>{row[3]}</td>
          </tr>
         ))}
        </tbody>
       </table>
      </div>
     </div>
    </section>

    <section className="tr-sec tr-split tr-rv" id="fit" aria-labelledby="fit-h">
     <Chip>{CHIP_FIT}</Chip>
     <div>
      <h2 id="fit-h">{H2_FIT}</h2>
      <p className="tr-lead">{FIT_LEAD}</p>
     </div>
     <div className="tr-fls">
      <div className="tr-fl tr-fl-yes">
       <h3 id="fit-yes">{FIT_YES_H}</h3>
       <ul aria-labelledby="fit-yes">{FIT_YES.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="tr-fl tr-fl-no">
       <h3 id="fit-no">{FIT_NO_H}</h3>
       <ul aria-labelledby="fit-no">{FIT_NO.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
     </div>
    </section>

    <section className="tr-sec tr-split tr-rv" id="faq" aria-labelledby="faq-h">
     <Chip>{CHIP_FAQ}</Chip>
     <div className="tr-faq-side">
      <h2 className="tr-faqh" id="faq-h">{H2_FAQ}</h2>
      <p className="tr-lead">{FAQ_LEAD}</p>
      <p className="tr-fresh">{FRESHNESS}</p>
     </div>
     <div className="tr-faq">
      {FAQ.map((item, i) => (
       <details id={item.id} key={item.id} open={i === 0 ? true : undefined}>
        <summary><h3>{item.q}</h3></summary>
        <p><Rich text={item.a} /></p>
       </details>
      ))}
     </div>
    </section>

    <section className="tr-band tr-rv" id="book" aria-labelledby="book-h">
     <i className="tr-key" aria-hidden="true" />
     <Chip>{CHIP_NEXT}</Chip>
     <h2 id="book-h">{H2_NEXT}</h2>
     <p className="tr-lead">{NEXT_LEAD}</p>
     <Ctas band />
    </section>

    <div className="tr-relw">
     <nav className="tr-rel" aria-label="Related services and industries">
      <span className="tr-rel-l">{RELATED_LABEL}</span>
      <ul>
       {RELATED.map(link => (
        <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
       ))}
      </ul>
     </nav>
    </div>

    <nav className="tr-rail" aria-label="Chapters">
     <i className="tr-rail-bar" aria-hidden="true" />
     {RAIL.map((item, i) => (
      <a className={i === 0 ? 'on' : undefined} href={`#${item.id}`} key={item.id}>
       <b aria-hidden="true" /><span>{item.label}</span>
      </a>
     ))}
    </nav>
   </div>
  </Shell>
 );
}
