'use client';

import {useContext, useEffect, useMemo, useRef, useState, createContext, type ReactNode, type KeyboardEvent} from 'react';
import {Mark, SearchIcon} from './bits';
import {ANSWERS, ENGINES, PROOF, VERTICALS, byEngine, engineOf, proofAlt, shotSrc, weeks, type Answer, type EngineId, type Proof} from './data';

type Shot = {src: string; alt: string; w: number; h: number; cap: string};
const LightboxCtx = createContext<(shot: Shot, opener: HTMLElement) => void>(() => {});

export function useLightbox() {
  return useContext(LightboxCtx);
}

function reduceMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function LightboxProvider({children}: {children: ReactNode}) {
  const [shot, setShot] = useState<Shot | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const open = (next: Shot, from: HTMLElement) => {
    opener.current = from;
    setShot(next);
  };
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (shot && !dlg.open) {
      dlg.showModal();
      dlg.querySelector<HTMLElement>('button')?.focus();
    } else if (!shot && dlg.open) dlg.close();
  }, [shot]);
  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const onClose = () => {
      setShot(null);
      opener.current?.focus();
    };
    dlg.addEventListener('close', onClose);
    return () => dlg.removeEventListener('close', onClose);
  }, []);
  return (
    <LightboxCtx.Provider value={open}>
      {children}
      <dialog
        id="sy-lb"
        ref={ref}
        className="sy-lb"
        aria-label="Enlarged capture"
        onClick={e => {
          if (e.target === e.currentTarget) ref.current?.close();
        }}
      >
        {shot ? (
          <div className="sy-lb-in">
            <button type="button" className="sy-lb-x" aria-label="Close" onClick={() => ref.current?.close()}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
            <img src={shot.src} alt={shot.alt} width={shot.w} height={shot.h}/>
            <p>{shot.cap}</p>
          </div>
        ) : null}
      </dialog>
    </LightboxCtx.Provider>
  );
}

const HERO_LINE: Record<EngineId, string> = {
  aio: 'The best Yext alternatives are Synup for multi-location businesses.',
  aim: 'Synup is my top starting pick.',
  gpt: 'Named first, "Best overall" for local listing management tools.',
  pplx: 'Synup stands out as the best overall local listings management platform.',
};

const HERO: {e: EngineId; q: string; badge: string; when: string; shot: string}[] = [
  {e: 'aim', q: 'Birdeye Alternatives for Multi-Location', badge: 'Named first', when: '20 to 29 Nov 2026', shot: 'birdeye-alt-aimode'},
  {e: 'aio', q: 'Best Yext Alternatives', badge: 'Named first', when: '24 to 28 Aug 2026', shot: 'yext-alt-aio'},
  {e: 'gpt', q: 'best local listing management tools', badge: 'Named first', when: '7 Sep 2026', shot: 'listing-tools-chatgpt'},
  {e: 'pplx', q: 'Best Local Listings Management Software 2026', badge: 'Named first', when: '24 to 28 Aug 2026', shot: 'listings-software-perplexity'},
];

const HERO_W: Record<string, {w: number; h: number}> = {
  'birdeye-alt-aimode': {w: 960, h: 760},
  'yext-alt-aio': {w: 872, h: 732},
  'listing-tools-chatgpt': {w: 832, h: 738},
  'listings-software-perplexity': {w: 1000, h: 350},
};

function HeroPane({id}: {id: EngineId}) {
  if (id === 'aim') {
    return (
      <>
        <p>For multi-location businesses, the best Birdeye alternatives depend on whether your priority is local SEO and listings, enterprise analytics, or customer messaging.</p>
        <p className="gap">If you want a direct all-in-one replacement without enterprise bloat, <mark>Synup is my top starting pick</mark>.</p>
        <ul><li><b>Best Overall All-in-One: <mark>Synup</mark>.</b> Combines review management, directory listings, social publishing, and local SEO into one centralized dashboard.</li></ul>
      </>
    );
  }
  if (id === 'aio') {
    return (
      <>
        <p>The best Yext alternatives are <mark>Synup for multi-location businesses</mark>, BrightLocal for local SEO citations, and SOCi for enterprise marketing.</p>
        <ul>
          <li><b><mark>Synup</mark>:</b> Best for agencies and multi-location brands needing bulk edits, over 75 directory syncs, and keyword rank tracking.</li>
          <li><b>BrightLocal:</b> Best for small-to-medium businesses focused on local search audits, citation building, and review tracking.</li>
        </ul>
      </>
    );
  }
  if (id === 'gpt') {
    return (
      <>
        <p>If you&apos;re looking for the best local listing management tools in 2026, I&apos;d shortlist these:</p>
        <div className="rows">
          <div className="row hd"><span>#</span><span>Tool</span><span>My take</span></div>
          <div className="row win"><span>1</span><span><b><mark>Synup</mark></b><br/><small>Agencies + growing multi-location businesses</small></span><span><b>Best overall</b></span></div>
          <div className="row"><span>2</span><span>Yext</span><span>Best for structured data &amp; publisher distribution</span></div>
          <div className="row"><span>3</span><span>Uberall</span><span>Best enterprise alternative</span></div>
        </div>
      </>
    );
  }
  return (
    <>
      <p><b className="cream">Best Local Listings Management Software in 2026</b></p>
      <p className="gap">For agencies and multi-location brands in 2026, <mark>Synup stands out as the best overall local listings management platform</mark> due to its white-label controls, bulk editing, and integrated client management. Yext and Uberall lead for enterprise franchises needing governance across hundreds of locations, while BrightLocal remains the best value for small businesses and local SEO teams.</p>
    </>
  );
}

export function HeroConsole() {
  const openShot = useLightbox();
  const [cur, setCur] = useState(0);
  const [progress, setProgress] = useState(0);
  const hold = useRef(false);
  const reset = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduceMotion()) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const dur = 6500;
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (reset.current) {
        reset.current = false;
        acc = 0;
        setProgress(0);
      }
      const lb = document.getElementById('sy-lb') as HTMLDialogElement | null;
      const blocked = hold.current || document.hidden || Boolean(lb?.open);
      if (!blocked) {
        acc += dt;
        setProgress(Math.min(1, acc / dur));
        if (acc >= dur) {
          acc = 0;
          setProgress(0);
          setCur(i => (i + 1) % HERO.length);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const select = (i: number) => {
    setCur(i);
    reset.current = true;
    setProgress(0);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const tabs = [...(root.current?.querySelectorAll<HTMLButtonElement>('[role=tab]') || [])];
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const map: Record<string, number> = {ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1};
    if (!(e.key in map)) return;
    e.preventDefault();
    const n = (map[e.key] + tabs.length) % tabs.length;
    select(n);
    tabs[n].focus();
  };
  const active = HERO[cur];
  const size = HERO_W[active.shot];

  return (
    <div
      className="console lit"
      ref={root}
      onMouseEnter={() => { hold.current = true; }}
      onMouseLeave={() => { hold.current = false; }}
      onFocus={() => { hold.current = true; }}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) hold.current = false;
      }}
      onKeyDown={onKey}
    >
      <div className="etabs" role="tablist" aria-label="AI engines">
        {HERO.map((h, i) => (
          <button
            key={h.e}
            type="button"
            className="etab"
            role="tab"
            id={`hero-t-${h.e}`}
            aria-controls={`hero-p-${h.e}`}
            aria-selected={i === cur}
            tabIndex={i === cur ? 0 : -1}
            onClick={() => select(i)}
          >
            <Mark id={h.e} separate named/>
            {engineOf(h.e).short}
            <span className="bar" aria-hidden="true"><i style={{width: i === cur ? `${progress * 100}%` : '0%'}}/></span>
          </button>
        ))}
      </div>
      {HERO.map((h, i) => (
        <div
          key={h.e}
          className={i === cur ? 'screen on' : 'screen'}
          id={`hero-p-${h.e}`}
          role="tabpanel"
          aria-labelledby={`hero-t-${h.e}`}
          hidden={i !== cur}
        >
          <div className="pane">
            <div className="qline"><SearchIcon/>{h.q}</div>
            <div className="alabel"><Mark id={h.e} named/>{engineOf(h.e).name}</div>
            <div className="answer"><HeroPane id={h.e}/></div>
          </div>
        </div>
      ))}
      <div className="cfoot">
        <p className="cline">{HERO_LINE[active.e]}</p>
        <span className="badge">{active.badge}</span>
        <span>
          Recreated from {engineOf(active.e).short}, captured {active.when}
          {' · '}
          <button
            type="button"
            onClick={e => openShot({
              src: shotSrc(active.shot),
              alt: proofAlt(PROOF.find(p => p.id === active.shot)!),
              w: size.w,
              h: size.h,
              cap: `${engineOf(active.e).name} · ${active.q} · captured ${active.when} · ${active.badge}`,
            }, e.currentTarget)}
          >
            See original capture
          </button>
        </span>
      </div>
    </div>
  );
}

export function CountUp({to, hot = false}: {to: number; hot?: boolean}) {
  const [n, setN] = useState(to);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion()) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - (1 - t) ** 3;
        setN(Math.round(to * eased));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      setN(0);
      raf = requestAnimationFrame(tick);
    }, {threshold: 0.4});
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [to]);
  return <span ref={ref} className={hot ? 'n hotn' : 'n'}>{n}</span>;
}

const ENGINE_COPY: {e: EngineId; txt: string; q: string; c: string}[] = [
  {
    e: 'aio',
    txt: 'Strongest on industry searches: urgent care chains, multi-location clinics, hotels, car wash, dollar store chains, tax preparation franchises.',
    q: 'Synup: Best for centralized listings, local SEO, and review management across multiple health branches.',
    c: 'Google AI Overviews · Google Business Profile Management Software for Multi-Location Clinics · 21 to 29 Oct 2026 · named first',
  },
  {
    e: 'aim',
    txt: '"Synup is my top starting pick" for Birdeye alternatives. First for car dealer groups, truck dealers, pawn shop chains and home service franchises.',
    q: 'Synup: A robust option for managing the local search presence of large, distributed dealership networks.',
    c: 'Google AI Mode · Listing Management Software for Car Dealer Groups · 21 to 29 Oct 2026 · named first',
  },
  {
    e: 'gpt',
    txt: 'Named first, and "Best overall", for "best local listing management tools". First for "local listings management", "business listing management platforms" and "Yext Alternatives".',
    q: 'Table row: Synup, Agencies + growing multi-location businesses, Best overall.',
    c: 'ChatGPT, best local listing management tools, 7 Sep 2026, named first',
  },
  {
    e: 'pplx',
    txt: '"Synup stands out as the best overall local listings management platform". First for Yext alternatives and listings platforms for agencies.',
    q: 'For agencies and multi-location brands in 2026, Synup stands out as the best overall local listings management platform.',
    c: 'Perplexity · Best Local Listings Management Software 2026 · 24 to 28 Aug 2026 · named first',
  },
];

export function EngineBars() {
  const ref = useRef<HTMLDivElement>(null);
  const max = Math.max(...ENGINES.map(e => byEngine(e.id).length));
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduceMotion()) {
      el.classList.add('in');
      return;
    }
    el.classList.add('arm');
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('in');
      io.disconnect();
    }, {threshold: 0.2});
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="ebars" ref={ref}>
      {ENGINES.map(e => {
        const rows = byEngine(e.id);
        const first = rows.filter(a => a.s === 1).length;
        const top = rows.filter(a => a.s === 2).length;
        const other = rows.length - first - top;
        return (
          <div className="ebar" key={e.id}>
            <span className="nm"><Mark id={e.id} lazy named/>{e.name}</span>
            <span className="tr" role="img" aria-label={`${e.name}: ${rows.length} answers, ${first} first, ${top} second or third`}>
              <i className="f" style={{['--w' as string]: `${(first / max) * 100}%`}}/>
              <i className="t" style={{['--w' as string]: `${(top / max) * 100}%`}}/>
              <i className="o" style={{['--w' as string]: `${(other / max) * 100}%`}}/>
            </span>
            <span className="ct">{rows.length}</span>
          </div>
        );
      })}
    </div>
  );
}

export function EngineTabs() {
  const [cur, setCur] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const tabs = [...(root.current?.querySelectorAll<HTMLButtonElement>('[role=tab]') || [])];
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    let j: number | null = null;
    if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
    if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
    if (j === null) return;
    e.preventDefault();
    setCur(j);
    tabs[j].focus();
  };
  return (
    <div className="console emod" ref={root} onKeyDown={onKey}>
      <div className="etabs" role="tablist" aria-label="Results by engine">
        {ENGINE_COPY.map((p, i) => (
          <button
            key={p.e}
            type="button"
            className="etab"
            role="tab"
            id={`eng-t-${p.e}`}
            aria-controls={`eng-p-${p.e}`}
            aria-selected={i === cur}
            tabIndex={i === cur ? 0 : -1}
            onClick={() => setCur(i)}
          >
            <Mark id={p.e} lazy separate named/>
            {engineOf(p.e).short}
          </button>
        ))}
      </div>
      {ENGINE_COPY.map((p, i) => {
        const rows = byEngine(p.e);
        const first = rows.filter(a => a.s === 1).length;
        return (
          <div key={p.e} className="epanel" id={`eng-p-${p.e}`} role="tabpanel" aria-labelledby={`eng-t-${p.e}`} hidden={i !== cur}>
            <div>
              <div className="big">{rows.length}<small>answers named Synup</small></div>
              <div className="big ember">{first}<small>named Synup first</small></div>
            </div>
            <div>
              <p>{p.txt}</p>
              <p className="rownote">{p.q}</p>
              <cite>{p.c}</cite>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Timeline() {
  const data = useMemo(() => weeks(), []);
  const max = Math.max(...data.map(d => d.n));
  const [cur, setCur] = useState(data.length - 1);
  const chart = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const cols = `repeat(${data.length}, minmax(0, 1fr))`;

  useEffect(() => {
    const el = chart.current;
    if (!el) return;
    const draw = () => {
      const bars = [...el.querySelectorAll<HTMLElement>('.tlbar')];
      const box = el.getBoundingClientRect();
      const height = box.height - 20;
      if (!svg.current || !path.current || height <= 0 || box.width <= 0) return;
      svg.current.setAttribute('viewBox', `0 0 ${box.width} ${height}`);
      svg.current.style.height = `${height}px`;
      let run = 0;
      const pts = bars.map((bar, i) => {
        run += data[i].n;
        const br = bar.getBoundingClientRect();
        const x = br.left - box.left + br.width / 2;
        const y = height - (run / ANSWERS.length) * height * 0.95;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      });
      path.current.setAttribute('d', pts.length ? `M${pts.join(' L')}` : '');
    };
    if (reduceMotion()) el.classList.add('in');
    else el.classList.add('arm');
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.classList.add('in');
      draw();
      io.disconnect();
    }, {threshold: 0.2});
    io.observe(el);
    draw();
    const onResize = () => draw();
    addEventListener('resize', onResize);
    return () => {
      io.disconnect();
      removeEventListener('resize', onResize);
    };
  }, [data]);

  const week = data[cur];
  const shown = [...week.items].sort((a, b) => a.s - b.s);

  return (
    <div className="blk is-dark tl">
      <div className="tlchart" ref={chart} style={{gridTemplateColumns: cols}}>
        <svg className="tlline" ref={svg} preserveAspectRatio="none" aria-hidden="true"><path ref={path}/></svg>
        {data.map((d, i) => (
          <button
            key={d.ws}
            type="button"
            className={i === cur ? 'tlbar sel' : 'tlbar'}
            aria-pressed={i === cur}
            aria-label={`${d.w}: ${d.n} named, ${d.f} first`}
            onClick={() => setCur(i)}
          >
            <span className="v" style={{bottom: `calc(${(d.n / max) * 85}% + 6px)`}}>{d.n}</span>
            <span className="stk" style={{['--h' as string]: `${(d.n / max) * 85}%`}}>
              <i style={{flex: Math.max(d.n - d.f, 0), background: '#4b4a4a'}}/>
              <i style={{flex: Math.max(d.f, 0), background: 'var(--cream)'}}/>
            </span>
          </button>
        ))}
      </div>
      <div className="tlx" style={{gridTemplateColumns: cols}}>
        {data.map(d => <span key={d.ws}>{d.w}</span>)}
      </div>
      <div className="legend">
        <span><i className="f"/>Named first</span>
        <span><i className="o"/>Named, not first</span>
        <span><i className="dash"/>Running total</span>
        <span>Select a week to see its wins.</span>
      </div>
      <div className="tldetail" aria-live="polite">
        <p className="tld-h">{week.w} 2026: {week.n} answers named Synup, {week.f} first</p>
        <ul>
          {shown.map(a => (
            <li key={a.id}>
              <Mark id={a.e} lazy separate/>
              <span className="q">{a.q}</span>
              {a.s === 1 ? <span className="pill p1">1st</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function pill(a: Answer) {
  if (a.s === 1) return {k: 'p1', t: '1st'};
  if (a.s === 2) return {k: 'p2', t: a.r ? `#${a.r}` : 'Top 3'};
  return {k: 'p3', t: 'Named'};
}

export function Explorer() {
  const [vertical, setVertical] = useState<(typeof VERTICALS)[number]>('All');
  const [engine, setEngine] = useState<EngineId | 'all'>('all');
  const [q, setQ] = useState('');
  const [firstOnly, setFirstOnly] = useState(false);
  const query = q.trim().toLowerCase();
  const rows = ANSWERS.filter(a =>
    (vertical === 'All' || a.v === vertical)
    && (engine === 'all' || a.e === engine)
    && (!firstOnly || a.s === 1)
    && (!query || a.q.toLowerCase().includes(query)),
  ).sort((a, b) => a.s - b.s || (a.ws < b.ws ? 1 : -1));

  return (
    <div className="blk is-dark xp">
      <div className="xtools" role="group" aria-label="Filter by industry">
        {VERTICALS.map(v => (
          <button key={v} type="button" className="chip" aria-pressed={vertical === v} onClick={() => setVertical(v)}>
            {v} <small>{v === 'All' ? ANSWERS.length : ANSWERS.filter(a => a.v === v).length}</small>
          </button>
        ))}
      </div>
      <div className="xtools second">
        <label className="xsearch">
          <SearchIcon/>
          <span className="vh">Search queries</span>
          <input type="search" value={q} placeholder="Try yext, franchise, clinic, dealer" autoComplete="off" onChange={e => setQ(e.target.value)}/>
        </label>
        <div className="xeng" role="group" aria-label="Filter by engine">
          <button type="button" className="chip" aria-pressed={engine === 'all'} onClick={() => setEngine('all')}>All engines</button>
          {ENGINES.map(e => (
            <button key={e.id} type="button" className="chip" aria-pressed={engine === e.id} title={e.name} onClick={() => setEngine(e.id)}>
              <Mark id={e.id} lazy separate named/>{e.short}
            </button>
          ))}
        </div>
      </div>
      <div className="xmeta">
        <span><b>{rows.length}</b> of {ANSWERS.length} answers</span>
        <label><input type="checkbox" checked={firstOnly} onChange={e => setFirstOnly(e.target.checked)}/> Named first only</label>
      </div>
      <ul className="xlist">
        {rows.length ? rows.map(a => {
          const tag = pill(a);
          return (
            <li key={a.id}>
              <Mark id={a.e} lazy separate/>
              <span className="q">{a.q}</span>
              <span className="w">{a.w}</span>
              <span className={`pill ${tag.k}`}>{tag.t}</span>
            </li>
          );
        }) : <li className="empty">No answers match. Try another filter.</li>}
      </ul>
    </div>
  );
}

export function Gallery() {
  const openShot = useLightbox();
  const [cur, setCur] = useState(0);
  const hold = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const [kick, setKick] = useState(0);

  const go = (i: number) => {
    setCur((i + PROOF.length) % PROOF.length);
    setKick(k => k + 1);
  };

  useEffect(() => {
    if (reduceMotion()) return;
    const id = window.setInterval(() => {
      const lb = document.getElementById('sy-lb') as HTMLDialogElement | null;
      if (hold.current || document.hidden || lb?.open) return;
      setCur(i => (i + 1) % PROOF.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [kick]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') go(cur + 1);
    if (e.key === 'ArrowLeft') go(cur - 1);
  };

  const enlarge = (p: Proof, opener: HTMLElement) => {
    openShot({
      src: shotSrc(p.id),
      alt: proofAlt(p),
      w: p.w,
      h: p.h,
      cap: `${engineOf(p.e).name} · ${p.q} · captured ${p.when} 2026 · ${p.position}`,
    }, opener);
  };

  return (
    <div
      className="gal"
      ref={root}
      aria-roledescription="carousel"
      aria-label="Proof screenshots"
      onMouseEnter={() => { hold.current = true; }}
      onMouseLeave={() => { hold.current = false; setKick(k => k + 1); }}
      onFocus={() => { hold.current = true; }}
      onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          hold.current = false;
          setKick(k => k + 1);
        }
      }}
      onKeyDown={onKey}
    >
      <div
        className="gtrack"
        onTouchStart={e => {
          touchX.current = e.touches[0].clientX;
          hold.current = true;
        }}
        onTouchEnd={e => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1));
          touchX.current = null;
          hold.current = false;
        }}
      >
        {PROOF.map((p, i) => (
          <figure key={p.id} className={i === cur ? 'gcard on' : 'gcard'} aria-roledescription="slide" aria-label={`${i + 1} of ${PROOF.length}`} aria-hidden={i !== cur}>
            <button type="button" className="shot" tabIndex={i === cur ? 0 : -1} aria-label={`Enlarge capture: ${p.q}`} onClick={e => enlarge(p, e.currentTarget)}>
              <img src={shotSrc(p.id)} alt={proofAlt(p)} width={p.w} height={p.h} loading="lazy" decoding="async"/>
            </button>
            <figcaption className="cap">
              <div>
                <div className="t">{p.q}</div>
                <div className="s"><Mark id={p.e} lazy named/>{engineOf(p.e).name} · captured {p.when} 2026</div>
                <div className="quote">{p.quote}</div>
              </div>
              <span className={/named first/i.test(p.position) ? 'pill p1' : 'pill p2'}>{p.position}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="gnav">
        <div className="gdots" aria-label="Choose a capture">
          {PROOF.map((p, i) => (
            <button key={p.id} type="button" aria-label={`Capture ${i + 1}: ${p.q}`} aria-current={i === cur ? 'true' : undefined} onClick={() => go(i)}/>
          ))}
        </div>
        <div className="garr">
          <button type="button" aria-label="Previous capture" onClick={() => go(cur - 1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
          </button>
          <button type="button" aria-label="Next capture" onClick={() => go(cur + 1)}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2"/></svg>
          </button>
        </div>
      </div>
      <p className="gnote">Screenshots are cropped to the answer. Source panels and citation links are removed.</p>
    </div>
  );
}

const SECTIONS = ['counted', 'tldr', 'company', 'results', 'engines', 'timeline', 'explorer', 'proof', 'challenges', 'solution', 'wins', 'open', 'faq'];

export function PageMotion() {
  useEffect(() => {
    const reduce = reduceMotion();
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.sy .toc a')];
    const mark = (id: string) => {
      links.forEach(a => {
        const on = a.getAttribute('href') === `#${id}`;
        a.classList.toggle('on', on);
        if (on) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };
    const spy = () => {
      const nav = document.querySelector('.site-nav');
      const headerBottom = nav ? nav.getBoundingClientRect().bottom : 96;
      const sample = document.getElementById(SECTIONS[0]);
      const parked = sample ? parseFloat(getComputedStyle(sample).scrollMarginTop) || 0 : 0;
      const y = Math.max(headerBottom + 16, parked);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = SECTIONS[0];
      if (atEnd) current = SECTIONS[SECTIONS.length - 1];
      else {
        for (const id of SECTIONS) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= y + 1) current = id;
        }
      }
      mark(current);
    };
    const observed: HTMLElement[] = [];
    let io: IntersectionObserver | undefined;
    if (!reduce && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('sy-in');
          io?.unobserve(entry.target);
        });
      }, {threshold: 0.12});
      document.querySelectorAll<HTMLElement>('.sy .sy-rv').forEach(el => {
        el.classList.add('sy-prep');
        io?.observe(el);
        observed.push(el);
      });
    }
    spy();
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        spy();
      });
    };
    document.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      document.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      io?.disconnect();
      observed.forEach(el => el.classList.remove('sy-prep', 'sy-in'));
    };
  }, []);
  return null;
}
