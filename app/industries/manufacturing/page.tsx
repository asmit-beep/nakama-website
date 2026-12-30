import type {Metadata} from 'next';
import type {ReactNode} from 'react';
import Link from 'next/link';
import {preload} from 'react-dom';
import {pageMeta, Crumbs, JsonLd, abs} from '@/lib/seo';
import {Shell} from '../../site';
import {IndustryTable} from '../_shared/IndustryTable';
import schema from './schema.json';
import {
 BREADCRUMB, BUYERS_AFTER, BUYERS_LEAD, BUYERS_STEPS, CHANNELS, CHANNELS_LEAD, CHOOSE, CHOOSE_AFTER,
 CHOOSE_LEAD, CTA_PRIMARY, CTA_PRIMARY_HREF, CTA_SECONDARY, CTA_SECONDARY_HREF, DEF, DIRS_LEAD,
 DIRS_NOTE, DIRS_NOTE_LABEL, EXPORT_ITEMS, EXPORT_LEAD, EYEBROW, FAQ, FIT_NO, FIT_NO_H, FIT_YES,
 FIT_YES_H, GOOGLE_CHECKS, GOOGLE_LEAD, GO_LIVE_DATE, H1, H2_90, H2_BUYERS, H2_CHANNELS, H2_CHOOSE, H2_DEF,
 H2_DIRS, H2_FAQ, H2_GOOGLE, H2_NEXT, H2_PROMPTS, H2_PUBLISH, H2_RFQ, H2_SEGMENTS, H2_SVC,
 H3_EXPORT, H3_FIT, H3_OEM, LEAD, LEAD_90, LOGOS, LOGOS_LABEL, META, MODIFIED_DATE, NEXT_LEAD, OEM_AFTER, OEM_LEAD,
 PHASES, PREVIEW, PROMPTS, PROMPTS_AFTER, PROMPTS_LEAD, PUBLISH_AFTER, PUBLISH_LEAD, RELATED,
 RELATED_LABEL, RFQ_LEAD, SEGMENTS_LEAD, SERVICES, SLUG, SPEC_LABEL, SPEC_PROMPT, SPEC_ROWS,
 SVC_LEAD, T1_HEADS, T1_ROWS, T2_HEADS, T2_ROWS, T3_HEADS, T3_ROWS, T4_HEADS, T4_ROWS, TITLE,
} from './copy';
import '../automotive/automotive.css';
import './manufacturing.css';

/** Preview stays indexable: canonical and robots are index, follow, as specified for this page. */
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

const [, baseWebPageLd, serviceLd, faqLd] = schema;
const webPageLd = {
 ...baseWebPageLd,
 ...(GO_LIVE_DATE ? {datePublished: GO_LIVE_DATE, dateModified: MODIFIED_DATE || GO_LIVE_DATE} : {}),
};

function Rich({text}: {text: string}) {
 const out: ReactNode[] = [];
 const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`/g;
 let last = 0;
 let match: RegExpExecArray | null;
 let key = 0;
 while ((match = re.exec(text)) !== null) {
  if (match.index > last) out.push(text.slice(last, match.index));
  if (match[1] !== undefined) {
   const label = match[1];
   const href = match[2];
   if (href.startsWith('http://') || href.startsWith('https://')) {
    out.push(<a key={key++} href={href} target="_blank" rel="noopener">{label}</a>);
   } else {
    out.push(<Link key={key++} href={href}>{label}</Link>);
   }
  } else if (match[3] !== undefined) {
   out.push(<strong key={key++}>{match[3]}</strong>);
  } else if (match[4] !== undefined) {
   out.push(<em key={key++}>{match[4]}</em>);
  } else if (match[5] !== undefined) {
   out.push(<code key={key++}>{match[5]}</code>);
  }
  last = match.index + match[0].length;
 }
 if (last < text.length) out.push(text.slice(last));
 return <>{out}</>;
}

function LabeledList({items, className}: {items: readonly (readonly [string, string])[]; className: string}) {
 return (
  <ul className={className} role="list">
   {items.map(([label, text]) => (
    <li key={label}><b>{label}</b> <Rich text={text} /></li>
   ))}
  </ul>
 );
}

export default function ManufacturingIndustry() {
 preload('/fonts/manrope-700.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-600.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-500.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 preload('/fonts/manrope-400.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
 return (
  <Shell className="au-page shell-cinema">
   <Crumbs trail={[{name: 'Industries', path: '/industries'}, {name: BREADCRUMB, path: SLUG}]} />
   <JsonLd data={[webPageLd, serviceLd, faqLd]} />
   <div className="au mf">
    <section className="au-hero" id="mf-top" aria-labelledby="h1">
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
       <p className="au-lead">{LEAD}</p>
      </div>
      <div className="au-ctas">
       <Link className="au-btn au-btn-ember" href={CTA_PRIMARY_HREF}>{CTA_PRIMARY}</Link>
      </div>
     </div>
    </section>

    <section className="au-sec au-proof" id="proof" aria-labelledby="proof-l">
     <p className="mf-lgh" id="proof-l">{LOGOS_LABEL}</p>
     <ul className="au-lr" aria-labelledby="proof-l">
      {LOGOS.map(logo => (
       <li key={logo.name} className={[logo.word ? 'is-word' : '', 'lockup' in logo && logo.lockup ? 'is-lockup' : ''].filter(Boolean).join(' ') || undefined}>
        {/* eslint-disable-next-line @next/next/no-img-element -- existing client marks, fixed size */}
        <img src={logo.src} alt={logo.alt} width={logo.w} height={logo.h} loading="lazy" decoding="async" />
        {logo.word ? null : <span aria-hidden="true">{logo.name}</span>}
       </li>
      ))}
     </ul>
    </section>

    <section className="au-sec mf-readsec" id="what-it-is" aria-labelledby="def-h">
     <h2 id="def-h">{H2_DEF}</h2>
     {DEF.map((p, i) => <p className={i === 0 ? 'mf-read mf-read-first' : 'mf-read'} key={p}>{p}</p>)}
    </section>

    <section className="au-sec mf-readsec" id="buyers" aria-labelledby="buyers-h">
     <h2 id="buyers-h">{H2_BUYERS}</h2>
     <p className="mf-read mf-read-first">{BUYERS_LEAD}</p>
     <div className="mf-buyers-grid">
      <figure className="mf-spec">
       <figcaption className="mf-spec-h"><i className="mf-dot" aria-hidden="true" />{SPEC_LABEL}</figcaption>
       <p className="mf-spec-q">{SPEC_PROMPT}</p>
       <dl>
        {SPEC_ROWS.map(([label, value]) => (
         <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
       </dl>
      </figure>
      <ol className="au-start" role="list">
       {BUYERS_STEPS.map(([label, text], i) => (
        <li key={label}><span>{i + 1}</span><div><b>{label}</b><p>{text}</p></div></li>
       ))}
      </ol>
     </div>
     <p className="mf-read mf-after">{BUYERS_AFTER}</p>
    </section>

    <section className="au-sec mf-band-card" id="segments" aria-labelledby="seg-h">
     <h2 id="seg-h">{H2_SEGMENTS}</h2>
     <p className="mf-read mf-read-first">{SEGMENTS_LEAD}</p>
     <IndustryTable headers={T1_HEADS} rows={T1_ROWS} widths={['20%', '26%', '30%', '24%']} layout="stack" />
    </section>

    <section className="au-sec" id="publish" aria-labelledby="pub-h">
     <h2 id="pub-h">{H2_PUBLISH}</h2>
     <p className="mf-read mf-read-first">{PUBLISH_LEAD}</p>
     <IndustryTable headers={T2_HEADS} rows={T2_ROWS} widths={['26%', '41%', '33%']} layout="stack" codesInFirstColumn />
     <p className="mf-read mf-after">{PUBLISH_AFTER}</p>
    </section>

    <section className="au-sec mf-band-card2" id="directories" aria-labelledby="dir-h">
     <h2 id="dir-h">{H2_DIRS}</h2>
     <p className="mf-read mf-read-first">{DIRS_LEAD}</p>
     <IndustryTable headers={T3_HEADS} rows={T3_ROWS} widths={['18%', '37%', '45%']} layout="stack" sentenceHeaders />
     <p className="mf-note"><b>{DIRS_NOTE_LABEL}</b> {DIRS_NOTE}</p>
    </section>

    <section className="au-sec mf-readsec" id="google" aria-labelledby="g-h">
     <h2 id="g-h">{H2_GOOGLE}</h2>
     <p className="mf-read mf-read-first"><Rich text={GOOGLE_LEAD} /></p>
     <ul className="au-dash mf-dash mf-checks" role="list">
      {GOOGLE_CHECKS.map(([label, text]) => (
       <li key={label}><b>{label}</b> <Rich text={text} /></li>
      ))}
     </ul>
    </section>

    <section className="au-sec mf-band-card mf-readsec" id="rfq" aria-labelledby="rfq-h">
     <h2 id="rfq-h">{H2_RFQ}</h2>
     <p className="mf-read mf-read-first">{RFQ_LEAD}</p>
     <h3>{H3_EXPORT}</h3>
     <p className="mf-read">{EXPORT_LEAD}</p>
     <LabeledList items={EXPORT_ITEMS} className="au-dash mf-dash" />
     <h3>{H3_OEM}</h3>
     <p className="mf-read"><Rich text={OEM_LEAD} /></p>
     <IndustryTable headers={T4_HEADS} rows={T4_ROWS} widths={['40%', '60%']} layout="pair" />
     <p className="mf-read mf-after">{OEM_AFTER}</p>
    </section>

    <section className="au-sec mf-readsec" id="channels" aria-labelledby="ch-h">
     <h2 id="ch-h">{H2_CHANNELS}</h2>
     <p className="mf-read mf-read-first">{CHANNELS_LEAD}</p>
     <LabeledList items={CHANNELS} className="au-dash mf-dash" />
    </section>

    <section className="au-sec" id="services" aria-labelledby="svc-h">
     <h2 id="svc-h">{H2_SVC}</h2>
     <p className="mf-read mf-read-first">{SVC_LEAD}</p>
     <div className="au-fits mf-fits">
      {SERVICES.map(([h, href, p]) => (
       <Link className="au-fit" href={href} key={href}>
        <b>{h}</b>
        <p>{p}</p>
        <span aria-hidden="true">→</span>
       </Link>
      ))}
     </div>
    </section>

    <section className="au-sec" id="prompts" aria-labelledby="pr-h">
     <h2 id="pr-h">{H2_PROMPTS}</h2>
     <p className="mf-read mf-read-first">{PROMPTS_LEAD}</p>
     <ol className="au-plist mf-plist" role="list">
      {PROMPTS.map(([label, text], i) => (
       <li key={label}><span className="au-ix">{i + 1}</span><span className="au-pt"><b>{label}</b> <Rich text={text} /></span></li>
      ))}
     </ol>
     <p className="mf-read mf-after"><Rich text={PROMPTS_AFTER} /></p>
    </section>

    <section className="au-sec mf-band-card" id="first-90-days" aria-labelledby="d90-h">
     <h2 id="d90-h">{H2_90}</h2>
     <p className="mf-read mf-read-first">{LEAD_90}</p>
     <ol className="mf-roadmap" role="list">
      {PHASES.map(phase => {
       const cut = phase.title.indexOf(': ');
       const when = cut >= 0 ? phase.title.slice(0, cut + 1) : phase.title;
       const name = cut >= 0 ? phase.title.slice(cut + 2) : '';
       return (
        <li key={phase.title}>
         <h3><span className="mf-phase">{when} </span><span>{name}</span></h3>
         <ul role="list">
          {phase.items.map(item => <li key={item}><Rich text={item} /></li>)}
         </ul>
        </li>
       );
      })}
     </ol>
    </section>

    <section className="au-sec mf-readsec" id="choose" aria-labelledby="choose-h">
     <h2 id="choose-h">{H2_CHOOSE}</h2>
     <p className="mf-read mf-read-first">{CHOOSE_LEAD}</p>
     <LabeledList items={CHOOSE} className="au-dash mf-dash" />
     <p className="mf-read mf-after"><Rich text={CHOOSE_AFTER} /></p>
    </section>

    <section className="au-sec mf-band-card2" id="fit" aria-labelledby="fit-h">
     <h2 id="fit-h">{H3_FIT}</h2>
     <div className="au-fls mf-fls">
      <div className="au-fl au-fl-yes">
       <h3 id="fit-yes">{FIT_YES_H}</h3>
       <ul aria-labelledby="fit-yes" role="list">{FIT_YES.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="au-fl au-fl-no">
       <h3 id="fit-no">{FIT_NO_H}</h3>
       <ul aria-labelledby="fit-no" role="list">{FIT_NO.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
     </div>
    </section>

    <section className="au-sec" id="faq" aria-labelledby="faq-h">
     <h2 id="faq-h">{H2_FAQ}</h2>
     <div className="au-faq mf-faq">
      {FAQ.map((item, i) => (
       <details key={item.q} open={i === 0 ? true : undefined}>
        <summary><h3>{item.q}</h3></summary>
        <p><Rich text={item.a} /></p>
       </details>
      ))}
     </div>
    </section>

    <section className="au-band" id="book" aria-labelledby="book-h">
     <i className="au-key" aria-hidden="true" />
     <h2 id="book-h">{H2_NEXT}</h2>
     <p className="au-lead">{NEXT_LEAD}</p>
     <div className="au-ctas">
      <Link className="au-btn au-btn-cream" href={CTA_PRIMARY_HREF}>{CTA_PRIMARY}</Link>
      <Link className="au-btn au-btn-ghost" href={CTA_SECONDARY_HREF}>{CTA_SECONDARY}</Link>
     </div>
    </section>

    <div className="au-relw">
     <nav className="au-rel" aria-label="Related industries and reading">
      <span className="au-rel-l">{RELATED_LABEL}</span>
      <ul>
       {RELATED.map(link => (
        <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
       ))}
      </ul>
     </nav>
    </div>
   </div>
  </Shell>
 );
}
