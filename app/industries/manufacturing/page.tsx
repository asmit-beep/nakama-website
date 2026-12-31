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
 CHOOSE_LEAD, CTA_PRIMARY, CTA_PRIMARY_HREF, DEF, DIRS_LEAD,
 DIRS_NOTE, DIRS_NOTE_AFTER, DIRS_NOTE_LABEL, EXPORT_ITEMS, EXPORT_LEAD, EYEBROW, FAQ, FIT_NO, FIT_NO_H, FIT_YES,
 FIT_YES_H, GOOGLE_CHECKS, GOOGLE_INDIA, GOOGLE_INDIA_H3, GOOGLE_LEAD, GO_LIVE_DATE, H1, H2_90, H2_BUYERS, H2_CHANNELS, H2_CHOOSE, H2_DEF,
 H2_DIRS, H2_FAQ, H2_GOOGLE, H2_NEXT, H2_PROMPTS, H2_PUBLISH, H2_RFQ, H2_SEGMENTS, H2_SVC,
 H3_EXPORT, H3_FIT, H3_OEM, LEAD, LEAD_90, LOGOS, LOGOS_LABEL, META, MODIFIED_DATE, NEXT_LEAD, OEM_AFTER, OEM_ANSWER, OEM_LEAD,
 PHASES, PREVIEW, PROMPTS, PROMPTS_AFTER, PROMPTS_LEAD, PUBLISH_AFTER, PUBLISH_LEAD, RELATED,
 RELATED_LABEL, RFQ_LEAD, SEGMENTS_LEAD, SERVICES, SLUG, SPEC_LABEL, SPEC_PROMPT, SPEC_ROWS,
 SVC_LEAD, T1_HEADS, T1_ROWS, T2_HEADS, T2_ROWS, T3_HEADS, T3_ROWS, T4_HEADS, T4_ROWS, TITLE,
} from './copy';
import {AutomotiveMotion} from '../automotive/motion';
import {ChapterBar, type Chapter} from './ChapterBar';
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
const num = (i: number) => String(i + 1).padStart(2, '0');

function sentences(text: string): string[] {
 return text.split(/(?<=[.!?])\s+(?=[A-Z"[(])/);
}

function rest(text: string, from: number) {
 return sentences(text).slice(from).join(' ');
}

function Lead({text, takeaway = false}: {text: string; takeaway?: boolean}) {
 const first = sentences(text)[0];
 const plain = first.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*]/g, '');
 const long = plain.trim().split(/\s+/).length > 34;
 return <p className={[long ? 'mf-lead mf-long' : 'mf-lead', takeaway ? 'mf-takeaway' : ''].filter(Boolean).join(' ')}><Rich text={first} /></p>;
}

function Num({i, className = 'num'}: {i: number; className?: string}) {
 return <span className={className} aria-hidden="true">{num(i)}</span>;
}

function Head({id, title, text, split = false, after}: {id: string; title: string; text: string; split?: boolean; after?: string}) {
 return (
  <div className={split ? 'mf-head mf-head-split au-split' : 'mf-head au-sh'}>
   <div><h2 id={id}>{title}</h2></div>
   <div>
    <Lead text={text} />
    {after ? <p className="mf-text"><Rich text={after} /></p> : null}
   </div>
  </div>
 );
}

const CHAPTERS: Chapter[] = [
 {id: 'ch-def', label: 'Generative engine optimization'},
 {id: 'ch-buyers', label: 'B2B buyers'},
 {id: 'ch-publish', label: 'Website for AI engines'},
 {id: 'ch-rfq', label: 'Exporters and OEM suppliers'},
 {id: 'ch-services', label: 'GEO and AEO'},
 {id: 'ch-90days', label: 'First 90 days'},
 {id: 'ch-faq', label: 'FAQ'},
];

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
          <div className="au-hero-in">
      <div className="au-hero-top">
       <nav aria-label="Breadcrumb">
        <p className="au-crumb">
         <Link href="/">Home</Link><span className="au-sep" aria-hidden="true">›</span>
         <Link href="/industries">Industries</Link><span className="au-sep" aria-hidden="true">›</span>
         <Link href={SLUG} aria-current="page">{BREADCRUMB}</Link>
        </p>
       </nav>
       <p className="au-eyebrow" aria-hidden="true"><i className="au-rec" aria-hidden="true" />{EYEBROW}</p>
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
     <p className="au-lgh" id="proof-l">{LOGOS_LABEL}</p>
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


    <nav className="mf-path" id="buyer-path" aria-label="Buyer path">
     <div className="mf-in">
      <ol className="mf-path-list">
       <li><a className="mf-path-link" href="#buyers"><span className="mf-node" aria-hidden="true">01</span><span className="mf-path-title">B2B buyers use AI search</span></a></li>
       <li className="is-ember"><a className="mf-path-link" href="#publish"><span className="mf-node" aria-hidden="true">02</span><span className="mf-path-title">Publish technical facts on your website</span></a></li>
       <li><a className="mf-path-link" href="#directories"><span className="mf-node" aria-hidden="true">03</span><span className="mf-path-title">IndiaMART, TradeIndia, and Thomasnet</span></a></li>
       <li><a className="mf-path-link" href="#rfq"><span className="mf-node" aria-hidden="true">04</span><span className="mf-path-title">RFQ-style AI prompts</span></a></li>
      </ol>
     </div>
    </nav>

    <div className="mf-chapters">
     <ChapterBar chapters={CHAPTERS} />
     <div className="mf-rail-track">
      <nav className="au-rail" aria-label="Page chapters">
       <i className="au-rail-bar" aria-hidden="true" />
       <a className="on" href="#ch-def" aria-current="location"><b /><span>Generative engine optimization</span></a>
       <a href="#ch-buyers"><b /><span>B2B buyers</span></a>
       <a href="#ch-publish"><b /><span>Website for AI engines</span></a>
       <a href="#ch-rfq"><b /><span>Exporters and OEM suppliers</span></a>
       <a href="#ch-services"><b /><span>GEO and AEO</span></a>
       <a href="#ch-90days"><b /><span>First 90 days</span></a>
       <a href="#ch-faq"><b /><span>FAQ</span></a>
      </nav>
     </div>
     <div className="mf-ch is-ink" id="ch-def">
    <section id="what-it-is" className="au-sec mf-sec" aria-labelledby="what-it-is-h">
     <div className="mf-chapter-code" aria-hidden="true">01</div>
     <div className="au-split mf-side mf-defsplit">
      <div>
       <h2 id="what-it-is-h">{H2_DEF}</h2>
       <p className="mf-lead mf-long"><Rich text={DEF[0]} /></p>
      </div>
      <div className="au-ws mf-aeo">
       <p className="mf-mid">{sentences(DEF[1])[0]}</p>
       <p className="mf-text">{rest(DEF[1], 1)}</p>
      </div>
     </div>
     <ul className="mf-grid2 mf-defcards" role="list">
      {DEF.slice(2).flatMap(p => sentences(p)).map((p, i) => <li className="au-seg" key={p}><p className={i === 1 ? 'mf-takeaway' : undefined}>{p}</p></li>)}
     </ul>
    </section>

     </div>
     <div className="mf-ch is-card2" id="ch-buyers">
    <section id="buyers" className="au-sec mf-sec band1" aria-labelledby="buyers-h">
     <div className="mf-chapter-code" aria-hidden="true">02</div>
     <div className="mf-buyerhead">
      <h2 id="buyers-h">{H2_BUYERS}</h2>
      <p className="mf-lead mf-long"><Rich text={BUYERS_LEAD} /></p>
      <figure className="au-ws mf-spec">
       <figcaption className="au-tag">{SPEC_LABEL}</figcaption>
       <p className="mf-spec-q">{SPEC_PROMPT}</p>
       <dl className="au-ws-rows">
        {SPEC_ROWS.map(([label, value]) => (
         <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
       </dl>
      </figure>
     </div>
     <ol className="au-lrds mf-buyer" role="list">
      {BUYERS_STEPS.map(([label, text], i) => (
       <li key={label}><Num i={i} className="au-n num" /><div><h3>{label}</h3><p>{text}</p></div></li>
      ))}
     </ol>
     <div className="au-ws mf-callout mf-ba">
      <p className="mf-cream">{sentences(BUYERS_AFTER)[0]}</p>
      <p>{rest(BUYERS_AFTER, 1)}</p>
     </div>
    </section>

    <section id="segments" className="au-sec mf-sec" aria-labelledby="segments-h">
     <Head id="segments-h" title={H2_SEGMENTS} text={SEGMENTS_LEAD} />
     <IndustryTable headers={T1_HEADS} rows={T1_ROWS} widths={['20%', '26%', '30%', '24%']} layout="cards" labelledBy="segments-h" className="mf-frame mf-t1" />
    </section>

     </div>
     <div className="mf-ch is-ink" id="ch-publish">
    <section id="publish" className="au-sec mf-sec band2" aria-labelledby="publish-h">
     <div className="mf-chapter-code" aria-hidden="true">03</div>
     <div className="mf-head mf-head-split au-split"><div><h2 id="publish-h">{H2_PUBLISH}</h2></div><div><p className="mf-lead mf-long mf-takeaway"><Rich text={PUBLISH_LEAD} /></p></div></div>
     <IndustryTable headers={T2_HEADS} rows={T2_ROWS} widths={['24%', '44%', '32%']} layout="stack" labelledBy="publish-h" repeatedHeaders codesInFirstColumn className="mf-frame mf-t2 lines" />
     <div className="au-ws mf-callout"><p>{PUBLISH_AFTER}</p></div>
    </section>

    <section id="directories" className="au-sec mf-sec" aria-labelledby="directories-h">
     <div className="mf-head au-sh">
      <div><h2 id="directories-h">{H2_DIRS}</h2></div>
      <div><p className="mf-lead mf-long"><Rich text={DIRS_LEAD} /></p></div>
     </div>
     <IndustryTable headers={T3_HEADS} rows={T3_ROWS} widths={['20%', '38%', '42%']} layout="stack" labelledBy="directories-h" repeatedHeaders sentenceHeaders className="mf-frame mf-t3 compare" />
     <div className="au-ws mf-callout mf-msme">
      <h3>{DIRS_NOTE_LABEL}</h3>
      <p>{DIRS_NOTE}</p>
      <p><Rich text={DIRS_NOTE_AFTER} /></p>
     </div>
    </section>

    <section id="google" className="au-sec mf-sec band1" aria-labelledby="google-h">
     <div className="mf-head mf-head-split au-split">
      <div><h2 id="google-h">{H2_GOOGLE}</h2></div>
      <div><p className="mf-lead mf-long"><Rich text={GOOGLE_LEAD} /></p></div>
     </div>
     <ol className="au-start mf-numbered mf-check" role="list">
      {GOOGLE_CHECKS.map(([label, text], i) => (
       <li key={label}><Num i={i} /><div><b>{label}</b><p><Rich text={text} /></p></div></li>
      ))}
     </ol>
     <div className="mf-sub">
      <h3>{GOOGLE_INDIA_H3}</h3>
      <p className="mf-text"><Rich text={GOOGLE_INDIA} /></p>
     </div>
    </section>

     </div>
     <div className="mf-ch is-card2" id="ch-rfq">
    <section id="rfq" className="au-sec mf-sec band2" aria-labelledby="rfq-h">
     <div className="mf-chapter-code" aria-hidden="true">04</div>
     <Head id="rfq-h" title={H2_RFQ} text={RFQ_LEAD} />
     <div className="mf-sub">
      <div className="mf-subhead">
       <h3>{H3_EXPORT}</h3>
       <p className="mf-text">{EXPORT_LEAD}</p>
      </div>
      <ul className="mf-grid5" role="list">
       {EXPORT_ITEMS.map(([label, text], i) => (
        <li className="au-seg" key={label}><Num i={i} className="au-tag num" /><h4>{label}</h4><p>{text}</p></li>
       ))}
      </ul>
     </div>
     <div className="mf-sub">
      <h3 id="oem-h">{H3_OEM}</h3>
      <p className="mf-text">{OEM_ANSWER}</p>
      <div className="au-ws mf-quote"><p><Rich text={OEM_LEAD} /></p></div>
      <IndustryTable headers={T4_HEADS} rows={T4_ROWS} widths={['42%', '58%']} layout="pair" labelledBy="oem-h" repeatedHeaders className="mf-frame mf-t4 lines rfq" />
      <p className="au-note mf-after">{OEM_AFTER}</p>
     </div>
    </section>

    <section id="channels" className="au-sec mf-sec" aria-labelledby="channels-h">
     <Head id="channels-h" title={H2_CHANNELS} text={CHANNELS_LEAD} split />
     <ul className="mf-grid2" role="list">
      {CHANNELS.map(([label, text], i) => (
       <li className="au-seg" key={label}><Num i={i} /><h3>{label}</h3><p><Rich text={text} /></p></li>
      ))}
     </ul>
    </section>

     </div>
     <div className="mf-ch is-ink" id="ch-services">
    <section id="services" className="au-sec mf-sec band1" aria-labelledby="services-h">
     <div className="mf-chapter-code" aria-hidden="true">05</div>
     <Head id="services-h" title={H2_SVC} text={SVC_LEAD} after={rest(SVC_LEAD, 1)} split />
     <div className="au-fits mf-services">
      {SERVICES.map(([h, href, p], i) => (
       <Link className="au-fit" href={href} key={href}>
        <Num i={i} />
        <b><span>{h}:</span></b>
        <p>{p}</p>
        <span className="arrow" aria-hidden="true">→</span>
       </Link>
      ))}
     </div>
     <p className="au-map-cta"><Link className="au-btn au-btn-cream" href={CTA_PRIMARY_HREF}>{CTA_PRIMARY}</Link></p>
    </section>

    <section id="prompts" className="au-sec mf-sec" aria-labelledby="prompts-h">
     <Head id="prompts-h" title={H2_PROMPTS} text={PROMPTS_LEAD} split />
     <ol className="au-plist mf-prompts" role="list">
      {PROMPTS.map(([label, text], i) => (
       <li key={label}>
        <Num i={i} className="au-ix num" />
        <div><b className="mf-plabel">{label}</b><span className="au-pt"><Rich text={text} /></span></div>
       </li>
      ))}
     </ol>
     <div className="au-ws mf-callout"><p><Rich text={PROMPTS_AFTER} /></p></div>
    </section>

     </div>
     <div className="mf-ch is-card2" id="ch-90days">
    <section id="first-90-days" className="au-sec mf-sec band2" aria-labelledby="first-90-days-h">
     <div className="mf-chapter-code" aria-hidden="true">06</div>
     <div className="au-split mf-side mf-roadside">
      <div>
       <h2 id="first-90-days-h">{H2_90}</h2>
       <Lead text={LEAD_90} takeaway />
       <p className="au-big" aria-hidden="true">90 days</p>
      </div>
      <ol className="au-cad mf-cad" role="list">
       {PHASES.map(phase => {
        const cut = phase.title.indexOf(': ');
        const when = cut >= 0 ? phase.title.slice(0, cut + 1) : phase.title;
        const name = cut >= 0 ? phase.title.slice(cut + 2) : '';
        return (
         <li key={phase.title}>
          <h3><small className="au-big">{when}</small>{' '}<b>{name}</b></h3>
          <ul role="list">
           {phase.items.map(item => <li key={item}><Rich text={item} /></li>)}
          </ul>
         </li>
        );
       })}
      </ol>
     </div>
    </section>

    <section id="choose" className="au-sec mf-sec" aria-labelledby="choose-h">
     <div className="au-split mf-side">
      <div className="mf-sticky">
       <h2 id="choose-h">{H2_CHOOSE}</h2>
       <Lead text={CHOOSE_LEAD} />
      </div>
      <div>
       <ul className="au-start mf-numbered mf-eval" role="list">
        {CHOOSE.map(([label, text], i) => (
         <li key={label}><Num i={i} /><div><b>{label}</b><p>{text}</p></div></li>
        ))}
       </ul>
       <p className="mf-after au-note"><Rich text={CHOOSE_AFTER} /></p>
      </div>
     </div>
    </section>

    <section id="fit" className="au-sec mf-sec band1" aria-labelledby="fit-h">
     <h2 className="mf-fit-h" id="fit-h">{H3_FIT}</h2>
     <div className="au-fls mf-fit">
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

     </div>
     <div className="mf-ch is-ink" id="ch-faq">
    <section id="faq" className="au-sec mf-sec" aria-labelledby="faq-h">
     <div className="mf-chapter-code" aria-hidden="true">07</div>
     <div className="au-split mf-side">
      <div className="mf-sticky"><h2 className="au-faqh" id="faq-h">{H2_FAQ}</h2></div>
      <div className="au-faq">
       {FAQ.map((item, i) => (
        <details key={item.q} id={`faq-${i + 1}`} open={i === 0 ? true : undefined}>
         <summary><h3>{item.q}</h3></summary>
         <p><Rich text={item.a} /></p>
        </details>
       ))}
      </div>
     </div>
    </section>

     </div>
    </div>
    <section className="au-band" id="book" aria-labelledby="book-h">
     <i className="au-key" aria-hidden="true" />
     <h2 id="book-h">{H2_NEXT}</h2>
     <p className="au-lead mf-closelead">{sentences(NEXT_LEAD)[0]}</p>
     <p className="au-lead2">{rest(NEXT_LEAD, 1)}</p>
     <div className="au-ctas">
      <Link className="au-btn au-btn-cream" href={CTA_PRIMARY_HREF}>{CTA_PRIMARY}</Link>
     </div>
    </section>

    <div className="au-relw mf-relw">
     <nav className="au-rel" aria-label="Related industries">
      <span className="au-rel-l">{RELATED_LABEL}</span>
      {[RELATED.slice(0, 4), RELATED.slice(4)].filter(group => group.length > 0).map((group, g) => (
       <ul className={g === 0 ? 'mf-relgroup mf-rel0' : 'mf-relgroup mf-rel1'} key={g}>
        {group.map(link => (
         <li key={link.href}><Link href={link.href}>{link.label}<span aria-hidden="true">→</span></Link></li>
        ))}
       </ul>
      ))}
     </nav>
    </div>
    <AutomotiveMotion />
   </div>
  </Shell>
 );
}
