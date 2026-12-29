import {pageMeta,Crumbs,JsonLd,abs,SITE_URL} from '@/lib/seo';
import {getAuthor,authorPath,authorUrl,authorId} from '@/lib/authors';
import Link from 'next/link';
import {ArrowUpRight} from 'lucide-react';
import type {Metadata} from 'next';
import {Shell,Reveal} from '../site';
import {IpAtmos,IpHero,IpHead,IpSection,BookBtn,LinkBtn,IpCta,LogoRow} from '../inner/kit';
import './about.css';

export const metadata:Metadata=pageMeta('/about',{title:'About Us: The AI Visibility Team | Nakama Growth',description:'Nakama means companion. Meet the team of writers, researchers and strategists that gets brands named in AI answers, and the rules we hold ourselves to.'});

const principles=[
 ['01','Honest, always','No fake reviews, no hidden endorsements. A mention that can’t survive being traced back isn’t worth having.'],
 ['02','Useful first','If a piece wouldn’t help a buyer who never picks you, it doesn’t ship. Usefulness is what gets content quoted.'],
 ['03','Proof you can check','Results come with the query and the link, so you see them with your own eyes rather than in a screenshot.'],
 ['04','A small roster','We take on a small number of partners at a time, so each one gets the founding team’s attention.'],
] as const;

const partnership=[
 ['Shared context','We learn the product, the buyer and the priorities before writing a word. The more we understand, the better the work becomes.'],
 ['Reviewable work','You see the thinking, the drafts and the plan. Ownership and expectations are clear before anything goes live.'],
 ['One team, start to finish','Research, writing, video and reporting sit with the same people, so nothing gets lost in a handoff.'],
] as const;

/** Founder letter: one display sentence, then one or more body paragraphs. */
const LETTER:{display:string;body:string[]}={display:"Snehil and I started Nakama Growth because we wanted to be the kind of team we'd want in our own corner.",body:["In Japanese, nakama means a companion, someone who shares the work and cares where it leads, and that's what we try to be for every brand we take on.","Buyers now make up their minds in Reddit threads, YouTube comparisons and AI answers, and we genuinely enjoy helping good companies get found there. We keep our roster small on purpose, because we'd rather know your product, your people and your goals properly than spread ourselves thin. If we work together, you'll hear from us directly, and you'll be able to check every result yourself."]};

const TEAM=([
 ['yash-kumar','Leads the work on earning mentions on the sources AI tools read.'],
 ['snehil-srivastava','Creative strategist and content lead.'],
 ['sandeep-kumar','Content strategy and web content writing for Google search and AI answers.'],
 ['asmit-choudhary','Owns brand strategy end to end, across AEO, GEO, Reddit and SEO.'],
] as const).map(([slug,owns])=>{
 const author=getAuthor(slug);
 if(!author)throw new Error(`Missing author: ${slug}`);
 return {author,owns,linkedin:author.links?.find(l=>l.label==='LinkedIn')?.url};
});
const FOUNDER=TEAM[0].author;

const WORK=[
 {client:'StarAgile',href:'/work/staragile',logo:'/clients/white/staragile.png',w:244,h:150,wordmark:false,n:'45',label:'AI answers named first, of 89 captured',query:'Best Certified Scrum Master Training Providers'},
 {client:'Synup',href:'/work/synup',logo:'/clients/white/synup.svg',w:557,h:151,wordmark:true,n:'38',label:'named first, of 95 AI answers',query:'Top Review Management Tools for Urgent Care Chains'},
];

const teamLd={
 '@context':'https://schema.org',
 '@graph':TEAM.map(({author:a})=>({
  '@type':'Person','@id':authorId(a.slug),name:a.name,jobTitle:a.jobTitle,url:authorUrl(a.slug),
  image:{'@type':'ImageObject',url:abs(a.image.src800),contentUrl:abs(a.image.src800),width:a.image.width,height:a.image.height},
  worksFor:{'@id':`${SITE_URL}/#organization`},
  ...(a.links?.length?{sameAs:a.links.map(l=>l.url)}:{}),
 })),
};

/** Extended team photos. Set to true once ext-1.webp to ext-6.webp are in public/about/team/extended/. */
const EXT_PHOTOS_READY=false;
const EXT_PHOTOS=[1,2,3,4,5,6].map(n=>`/about/team/extended/ext-${n}.webp`);

export default function About(){
 return (
  <Shell className="about-page shell-cinema ip-page">
   <IpAtmos tone="indigo"/><Crumbs trail={[{name:'About',path:'/about'}]}/>
   <JsonLd data={teamLd}/>
   <IpHero
    tone="indigo"
    eyebrow="About Nakama Growth"
    title="Not a vendor."
    accent="A nakama."
    lead="We get brands named when buyers ask ChatGPT, Reddit or YouTube what to pick. The name is how we want to work: alongside you, with a stake in the outcome."
    afterLead={<p className="ab-location">Nakama Growth is a GEO and AEO agency based in Delhi, India, serving B2B and SaaS brands in India and worldwide.</p>}
    aside={<div className="ip-meaning">
     <svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="abg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff1e4"/><stop offset="1" stopColor="#c9cbff"/></linearGradient></defs><path d="M9 57V30A23 23 0 0 1 55 30V57H42V30A10 10 0 0 0 22 30V57Z" fill="url(#abg)"/><circle cx="32" cy="30" r="5.6" fill="#f07c32"/></svg>
     <span className="word">nakama</span>
     <span className="say">NA · KA · MA</span>
     <p>A companion who shares the work and has a stake in where it leads.</p>
     <small>That is the relationship we build with every brand we take on.</small>
    </div>}
   >
    <BookBtn/>
    <LinkBtn href="/pricing" ghost>See how pricing works</LinkBtn>
   </IpHero>

   <IpSection>
    <Reveal><LogoRow/></Reveal>
   </IpSection>

   <IpSection>
    <div className="ip-split">
     <IpHead eyebrow="Why we exist" title={<>Buyers decide before they <em>ever visit your site.</em></>}/>
     <Reveal className="ip-prose">
      <p>Today’s buyer researches in Reddit threads, YouTube comparisons, review sites, newsletters and, more and more, in the answers ChatGPT, Perplexity, Gemini and Google write for them. <strong>By the time they book a demo, the shortlist is usually already made.</strong></p>
      <p>Ads can’t buy a place in those conversations. Trust has to be earned, with useful content in the places buyers already look, and sources credible enough that AI engines quote them back.</p>
      <p>So we work off-site first, in the places that shape the answer, and add answer-first pages on your own site. Every placement we report comes with a link you can open.</p>
     </Reveal>
    </div>
   </IpSection>

   <section className="founder-band" id="founder-note" aria-labelledby="founder-note-label">
    <div className="ip-wrap">
     <div className="fb-grid">
      <div className="fb-rail">
       <figure className="fb-portrait">
        <img src="/about/team/yash-kumar.webp" srcSet="/about/team/yash-kumar.webp 1x, /about/team/yash-kumar-800.webp 2x" alt={FOUNDER.image.alt} width={400} height={400} loading="lazy" decoding="async"/>
       </figure>
       <div className="fb-sign">
        <Link className="fb-sign-name" href={authorPath(FOUNDER.slug)}>{FOUNDER.name}</Link>
        <span className="fb-sign-role">Co-founder and CEO, <br/>Nakama Growth</span>
       </div>
      </div>
      <div className="fb-letter">
       <h2 className="fb-eyebrow" id="founder-note-label"><i aria-hidden="true"/>A note from our co-founder</h2>
       <p className="fb-display">{LETTER.display}</p>
       {LETTER.body.map(t=><p className="fb-body" key={t}>{t}</p>)}
      </div>
     </div>
    </div>
   </section>

   <IpSection>
    <IpHead eyebrow="What we believe" title={<>The rules we <em>hold ourselves to.</em></>} lead="Whoever the client is, whatever the platform."/>
    <div className="ip-g4">
     {principles.map(([n,t,p])=><Reveal className="ip-card ip-principle" key={n}><span className="ip-num">{n}</span><h3>{t}</h3><p>{p}</p></Reveal>)}
    </div>
   </IpSection>

   <IpSection>
    <IpHead eyebrow="Working together" title={<>Close to your team. <em>Closer to the work.</em></>}/>
    <div className="ip-g3">
     {partnership.map(([t,p],i)=><Reveal className="ip-card" key={t}><span className="ip-num">0{i+1}</span><h3 style={{marginTop:18}}>{t}</h3><p>{p}</p></Reveal>)}
    </div>
   </IpSection>

   <IpSection id="team" className="ab-team">
    <div className="ip-head">
     <span className="ip-eyebrow">The team</span>
     <h2>The people who do the work.</h2>
    </div>
    <ul className="ab-team-grid">
     {TEAM.map(({author:a,owns,linkedin})=><li className="ab-person" key={a.slug}>
      <span className="ab-portrait">
       <img src={`/about/team/${a.slug}.webp`} alt="" width={112} height={112} loading="lazy" decoding="async"/>
      </span>
      <div className="ab-person-body">
       <h3><Link href={authorPath(a.slug)}>{a.name}</Link></h3>
       <p className="ab-role">{a.jobTitle}</p>
       <p className="ab-owns">{owns}</p>
       <div className="ab-links">
        {linkedin&&<a href={linkedin} target="_blank" rel="noopener" aria-label={`${a.name} on LinkedIn (opens in a new tab)`}>LinkedIn<ArrowUpRight size={15} aria-hidden="true"/></a>}
       </div>
      </div>
     </li>)}
    </ul>
    <div className="ab-ext">
     <div className="ab-ext-stack" aria-hidden="true">
      {EXT_PHOTOS.map(src=>EXT_PHOTOS_READY
       ?<span className="ab-ext-bubble" key={src}><img src={src} alt="" width={96} height={96} loading="lazy" decoding="async"/></span>
       :<span className="ab-ext-bubble is-placeholder" key={src}/>)}
      <span className="ab-ext-bubble ab-ext-initials">RG</span>
     </div>
     <p className="ab-ext-line">Plus our interns and the freelance video editors and designers we work with regularly.</p>
    </div>
   </IpSection>

   <IpSection id="case-studies">
    <IpHead eyebrow="Case studies" title={<>The work, with the queries.</>} lead="Nakama Growth publishes case studies and live placements you can run yourself."/>
    <div className="ab-work-grid">
     {WORK.map(w=><Link key={w.href} href={w.href} className="ip-card ab-work">
      <div className="ab-work-top">
       <h3 className={w.wordmark?'ab-client is-wordmark':'ab-client'}><img src={w.logo} alt={w.wordmark?w.client:''} width={w.w} height={w.h} loading="lazy"/>{!w.wordmark&&w.client}</h3>
       <span className="ip-eyebrow">Case study</span>
      </div>
      <p className="ab-metric"><b>{w.n}</b> <span>{w.label}</span></p>
      <p className="ab-query">Query: “{w.query}”</p>
      <span className="ab-go">Read the case study<ArrowUpRight size={16} aria-hidden="true"/></span>
     </Link>)}
    </div>
    <LinkBtn href="/work">See our case studies</LinkBtn>
   </IpSection>

   <IpCta/>
  </Shell>
 );
}
