import type {Metadata} from 'next';
import {Fragment} from 'react';
import Link from 'next/link';
import {preload} from 'react-dom';
import {pageMeta, Crumbs, JsonLd, abs, SITE_URL} from '@/lib/seo';
import {Shell} from '../../site';
import {AutomotiveMotion} from './motion';
import {
 AUDIENCE, BREADCRUMB, BIG_90, CARD_ENG_H, CARD_ENGINES, CARD_PROMPT, CARD_PROMPT_LABEL, CARD_ROOF,
 CARD_ROOF_LABEL, CARD_TAG, CHIP_90, CHIP_DEF, CHIP_FAQ, CHIP_FIT, CHIP_LISTINGS, CHIP_MAP, CHIP_NEXT,
 CHIP_PROMPTS, CHIP_RULES, CHIP_SVC, CHIP_WHO, COVERS, COVERS_H, CTA_PRIMARY, CTA_PRIMARY_HREF,
 CTA_SECONDARY, CTA_SECONDARY_HREF, DEF_P1, DEF_P2, DIFF_HEADS, DIFF_LEAD, DIFF_ROWS, DMS_NOTE, EYEBROW,
 FAQ, FIT_LEAD, FIT_NO, FIT_NO_H, FIT_YES, FIT_YES_H, GO_LIVE_DATE, H1, H2_90, H2_DEF, H2_FAQ, H2_FIT, H2_LISTINGS,
 H2_MAP, H2_NEXT, H2_PROMPTS, H2_RULES, H2_SVC, H2_WHO, H3_DIFF, HERO_ANSWER_LABEL, HERO_BACK_TAGS,
 HERO_PROMPT, HERO_PROMPT_LABEL, HERO_ROWS, HERO_TAG, LEAD, LISTING_CARDS, LISTINGS_P1, LISTINGS_P2,
 LOGOS, LOGOS_LABEL, MAP_CHIPS, MAP_CTA, MAP_LEAD, MAP_STEPS, META, MODIFIED_DATE, NEXT_LEAD, PHASES, PREVIEW,
 PROMPTS, PROMPTS_LEAD, RAIL, RELATED, RELATED_LABEL, RULES, RULES_LEAD, SEGMENTS, SERVICE_NAME,
 SERVICE_TYPE, SERVICES, SLUG, SUBLINE, SVC_LEAD, TITLE, WHO_LEAD,
} from './copy';
import './automotive.css';

/** PREVIEW false: index, follow with the max-* tokens, as the other live industry pages. */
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
  {'@type': 'Country', name: 'United States'},
  {'@type': 'Country', name: 'United Kingdom'},
  {'@type': 'AdministrativeArea', name: 'European Union'},
  {'@type': 'Place', name: 'Middle East'},
  {'@type': 'Place', name: 'APAC'},
  {'@type': 'Country', name: 'India'},
 ],
};

/** WebPage (law firms pattern). Dates only once GO_LIVE_DATE is set at the flip. */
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
 mainEntity: FAQ.map(({q, a}) => ({
  '@type': 'Question',
  name: q,
  acceptedAnswer: {'@type': 'Answer', text: a},
 })),
};

function Ctas({band = false}: {band?: boolean}) {
 return (
  <div className="au-ctas">
   <Link className={band ? 'au-btn au-btn-cream' : 'au-btn au-btn-ember'} href={CTA_PRIMARY_HREF}>{CTA_PRIMARY}</Link>
   <Link className="au-btn au-btn-ghost" href={CTA_SECONDARY_HREF}>{CTA_SECONDARY}</Link>
  </div>
 );
}

/** Last match, so the cost answer links "See pricing" and not the earlier "pricing call". */
function FaqBody({a, href, linkLabel}: {a: string; href?: string; linkLabel?: string}) {
 if (!href || !linkLabel) return a;
 const at = a.lastIndexOf(linkLabel);
 if (at < 0) return a;
 return (
  <>
   {a.slice(0, at)}
   <Link href={href}>{linkLabel}</Link>
   {a.slice(at + linkLabel.length)}
  </>
 );
}

function Chip({children}: {children: string}) {
 const [num, ...rest] = children.split(' · ');
 return <p className="au-chip"><span>{num}</span>{rest.join(' · ')}</p>;
}

export default function AutomotiveIndustry() {
 preload('/fonts/manrope-700.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-600.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-500.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-400.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 return (
  <Shell className="au-page shell-cinema">
   <Crumbs trail={[{name: 'Industries', path: '/industries'}, {name: BREADCRUMB, path: SLUG}]} />
   <JsonLd data={[webPageLd, serviceLd, faqLd]} />
   <AutomotiveMotion />
   <div className="au">
    <section className="au-hero" id="au-top" aria-labelledby="h1">
     <i className="au-cool" aria-hidden="true" />
     <div className="au-hero-in">
      <div className="au-hero-top">
       <nav aria-label="Breadcrumb">
        <p className="au-crumb">
         <Link href="/">Home</Link><span className="au-sep" aria-hidden="true">›</span>
         <Link href="/industries">Industries</Link><span className="au-sep" aria-hidden="true">›</span>
         <Link href={SLUG} aria-current="page">{BREADCRUMB}</Link>
        </p>
       </nav>
       <p className="au-eyebrow"><i className="au-rec" aria-hidden="true" />{EYEBROW}</p>
      </div>
      <div className="au-hero-copy">
       <h1 id="h1">{H1}</h1>
       <p className="au-sub">{SUBLINE}</p>
       <p className="au-lead">{LEAD}</p>
      </div>
      <Ctas />
      <div className="au-hero-card">
       <div className="au-ws-stack">
        <span className="au-ws-sheet au-ws-sheet--3" data-tag={HERO_BACK_TAGS[1]} aria-hidden="true" />
        <span className="au-ws-sheet au-ws-sheet--2" data-tag={HERO_BACK_TAGS[0]} aria-hidden="true" />
        <figure className="au-ws au-ws--hero" data-tag={HERO_TAG}>
         <dl className="au-ws-rows">
          <dt>{HERO_PROMPT_LABEL}</dt>
          <dd className="au-ws-q">{HERO_PROMPT}</dd>
         </dl>
         <p className="au-ws-eh"><span>{HERO_ANSWER_LABEL}</span></p>
         <dl className="au-ws-eng">
          {HERO_ROWS.map(row => (
           <Fragment key={row.name}>
            <dt className={row.mute ? 'au-ws-mute' : undefined}>{row.name}</dt>
            <dd className={row.mute ? 'au-ws-mute' : undefined}>{row.state}</dd>
           </Fragment>
          ))}
         </dl>
        </figure>
       </div>
      </div>
     </div>
    </section>

    <section className="au-sec au-proof" id="proof" aria-labelledby="proof-l">
     <p className="au-chip"><span>02</span>Proof</p>
     <p className="au-lgh" id="proof-l">{LOGOS_LABEL}</p>
     <ul className="au-lr" aria-labelledby="proof-l">
      {LOGOS.map(logo => (
       <li key={logo.name} className={[logo.word ? 'is-word' : '', 'lockup' in logo && logo.lockup ? 'is-lockup' : ''].filter(Boolean).join(' ') || undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element -- existing client marks, fixed size */}
        <img src={logo.src} alt={logo.word ? logo.name : ''} width={logo.w} height={logo.h} loading="lazy" decoding="async" />
        {logo.word ? null : <span>{logo.name}</span>}
       </li>
      ))}
     </ul>
    </section>

    <section className="au-sec au-split au-rv" id="what-it-is" aria-labelledby="def-h">
     <Chip>{CHIP_DEF}</Chip>
     <div>
      <h2 id="def-h">{H2_DEF}</h2>
      <p className="au-lead">{DEF_P1}</p>
      <p className="au-lead au-lead2">{DEF_P2}</p>
     </div>
     <div>
      <p className="au-rows-h">{COVERS_H}</p>
      <ul className="au-dash">
       {COVERS.map(item => <li key={item}>{item}</li>)}
      </ul>
      <p className="au-note">{DMS_NOTE}</p>
     </div>
     <div className="au-cmp-wrap">
      <h3 id="cmp-h">{H3_DIFF}</h3>
      <p className="au-lead">{DIFF_LEAD}</p>
      <div className="au-cmp">
       <p className="au-cmp-h" aria-hidden="true">
        <span>{DIFF_HEADS[0]}</span>
        <span>{DIFF_HEADS[1]}</span>
        <span className="au-cmp-geo">{DIFF_HEADS[2]}</span>
       </p>
       <ul aria-labelledby="cmp-h">
        {DIFF_ROWS.map(row => (
         <li className="au-cmp-r" key={row[0]}>
          <p className="au-cmp-k">{row[0]}</p>
          <p className="au-cmp-seo" aria-label={`${DIFF_HEADS[1]}: ${row[1]}`}>{row[1]}</p>
          <p className="au-cmp-geo" aria-label={`${DIFF_HEADS[2]}: ${row[2]}`}>{row[2]}</p>
         </li>
        ))}
       </ul>
      </div>
     </div>
    </section>

    <section className="au-sec au-split au-rv" id="listing-rules" aria-labelledby="list-h">
     <Chip>{CHIP_LISTINGS}</Chip>
     <div>
      <h2 id="list-h">{H2_LISTINGS}</h2>
      <p className="au-lead">{LISTINGS_P1}</p>
      <p className="au-lead au-lead2">{LISTINGS_P2}</p>
     </div>
     <ol className="au-lrds">
      {LISTING_CARDS.map(([n, h, p]) => (
       <li key={n}><span className="au-n">{n}</span><h3>{h}</h3><p>{p}</p></li>
      ))}
     </ol>
    </section>

    <section className="au-sec au-rv" id="who" aria-labelledby="who-h">
     <div className="au-sh">
      <Chip>{CHIP_WHO}</Chip>
      <h2 id="who-h">{H2_WHO}</h2>
      <p className="au-lead">{WHO_LEAD}</p>
     </div>
     <ul className="au-cut">
      {SEGMENTS.map(([tag, prompt, facts]) => (
       <li className="au-seg" key={tag}>
        <p className="au-tag">{tag}</p>
        <h3>{prompt}</h3>
        <p>{facts}</p>
       </li>
      ))}
     </ul>
    </section>

    <section className="au-sec au-rv" id="map" aria-labelledby="map-h">
     <div className="au-pgrid">
      <div className="au-psticky">
       <Chip>{CHIP_MAP}</Chip>
       <h2 id="map-h">{H2_MAP}</h2>
       <p className="au-lead">{MAP_LEAD}</p>
       <ol className="au-map-idx" aria-hidden="true">
        {MAP_STEPS.map(([n, h], i) => (
         <li className={i === 0 ? 'on' : undefined} key={n}><span>{n}</span>{h}</li>
        ))}
       </ol>
      </div>
      <div className="au-map-cards">
       {MAP_STEPS.map(([n, h, p], i) => (
        <article className={i === 0 ? 'au-map-step on' : 'au-map-step'} key={n}>
         <span className="au-bar-top">{n} / 06</span>
         <h3>{h}</h3>
         <p>{p}</p>
         {i === MAP_STEPS.length - 1 ? (
          <ul className="au-map-chips">{MAP_CHIPS.map(chip => <li key={chip}>{chip}</li>)}</ul>
         ) : null}
        </article>
       ))}
       <p className="au-map-cta"><Link href={CTA_PRIMARY_HREF}>{MAP_CTA}</Link></p>
      </div>
     </div>
    </section>

    <section className="au-sec au-svc au-rv" id="services" aria-labelledby="svc-h">
     <div className="au-sh">
      <Chip>{CHIP_SVC}</Chip>
      <h2 id="svc-h">{H2_SVC}</h2>
      <p className="au-lead">{SVC_LEAD}</p>
     </div>
     <div className="au-fits">
      {SERVICES.map(([h, href, p]) => (
       <Link className="au-fit" href={href} key={href}>
        <b>{h}</b>
        <p>{p}</p>
        <span aria-hidden="true">→</span>
       </Link>
      ))}
     </div>
    </section>

    <section className="au-sec au-split au-rv" id="rules" aria-labelledby="rules-h">
     <Chip>{CHIP_RULES}</Chip>
     <div>
      <h2 id="rules-h">{H2_RULES}</h2>
      <p className="au-lead">{RULES_LEAD}</p>
     </div>
     <ol className="au-start">
      {RULES.map(([n, h, p]) => (
       <li key={n}><span>{n}</span><div><b>{h}</b><p>{p}</p></div></li>
      ))}
     </ol>
    </section>

    <section className="au-sec au-rv" id="prompts" aria-labelledby="pr-h">
     <div className="au-sh">
      <Chip>{CHIP_PROMPTS}</Chip>
      <h2 id="pr-h">{H2_PROMPTS}</h2>
      <p className="au-lead">{PROMPTS_LEAD}</p>
     </div>
     <div className="au-pr">
      <ol className="au-plist">
       {PROMPTS.map((prompt, i) => (
        <li key={prompt}><span className="au-ix">{String(i + 1).padStart(2, '0')}</span><span className="au-pt">{prompt}</span></li>
       ))}
      </ol>
      <figure className="au-ws au-ws--prompts" data-tag={CARD_TAG}>
       <dl className="au-ws-rows">
        <dt>{CARD_PROMPT_LABEL}</dt>
        <dd className="au-ws-q">{CARD_PROMPT}</dd>
        <dt>{CARD_ROOF_LABEL}</dt>
        <dd>{CARD_ROOF}</dd>
       </dl>
       <p className="au-ws-eh" aria-hidden="true"><span>{CARD_ENG_H[0]}</span><span>{CARD_ENG_H[1]}</span></p>
       <dl className="au-ws-eng">
        {CARD_ENGINES.map(([engine, state]) => (
         <Fragment key={engine}><dt>{engine}</dt><dd>{state}</dd></Fragment>
        ))}
       </dl>
      </figure>
     </div>
    </section>

    <section className="au-sec au-split au-rv" id="first-90-days" aria-labelledby="d90-h">
     <Chip>{CHIP_90}</Chip>
     <div>
      <h2 id="d90-h">{H2_90}</h2>
      <p className="au-big" aria-hidden="true">{BIG_90}</p>
     </div>
     <div>
      <ol className="au-cad">
       {PHASES.map(([when, name, body]) => (
        <li key={when}><small>{when}</small><b>{name}</b><p>{body}</p></li>
       ))}
      </ol>
     </div>
    </section>

    <section className="au-sec au-split au-rv" id="fit" aria-labelledby="fit-h">
     <Chip>{CHIP_FIT}</Chip>
     <div>
      <h2 id="fit-h">{H2_FIT}</h2>
      <p className="au-lead">{FIT_LEAD}</p>
     </div>
     <div className="au-fls">
      <div className="au-fl au-fl-yes">
       <h3 id="fit-yes">{FIT_YES_H}</h3>
       <ul aria-labelledby="fit-yes">{FIT_YES.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="au-fl au-fl-no">
       <h3 id="fit-no">{FIT_NO_H}</h3>
       <ul aria-labelledby="fit-no">{FIT_NO.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
     </div>
    </section>

    <section className="au-sec au-split au-rv" id="faq" aria-labelledby="faq-h">
     <Chip>{CHIP_FAQ}</Chip>
     <h2 className="au-faqh" id="faq-h">{H2_FAQ}</h2>
     <div className="au-faq">
      {FAQ.map((item, i) => (
       <details id={item.id} key={item.id} open={i === 0 ? true : undefined}>
        <summary><h3>{item.q}</h3></summary>
        <p><FaqBody a={item.a} href={item.href} linkLabel={item.linkLabel} /></p>
       </details>
      ))}
     </div>
    </section>

    <section className="au-band au-rv" id="book" aria-labelledby="book-h">
     <i className="au-key" aria-hidden="true" />
     <Chip>{CHIP_NEXT}</Chip>
     <h2 id="book-h">{H2_NEXT}</h2>
     <p className="au-lead">{NEXT_LEAD}</p>
     <Ctas band />
    </section>

    <div className="au-relw">
     <nav className="au-rel" aria-label="Related services and industries">
      <span className="au-rel-l">{RELATED_LABEL}</span>
      <ul>
       {RELATED.map(link => (
        <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
       ))}
      </ul>
     </nav>
    </div>

    <nav className="au-rail" aria-label="Chapters">
     <i className="au-rail-bar" aria-hidden="true" />
     {RAIL.map(([id, label], i) => (
      <a className={i === 0 ? 'on' : undefined} href={`#${id}`} key={id}><b /><span>{label}</span></a>
     ))}
    </nav>
   </div>
  </Shell>
 );
}
