"use client";
import {useCallback,useEffect,useId,useLayoutEffect,useRef,useState,type CSSProperties} from 'react';
import Link from 'next/link';
import {ChevronDown,ArrowRight} from 'lucide-react';
import {SheetClose} from '@/components/ui/sheet';
import './industries-nav.css';

/* Alphabetical, page-local to the Industries menu. Routes verified against app/industries/*. */
export const industryMenu=[
 ['Automotive','/industries/automotive','Dealerships and auto groups'],
 ['Ecommerce','/industries/ecommerce','DTC, Shopify and online retail'],
 ['EdTech','/industries/edtech','Courses and learning platforms'],
 ['Fintech','/industries/fintech','Payments, banking and wealth'],
 ['Healthcare','/industries/healthcare','Clinics, hospitals and health brands'],
 ['Law firms','/industries/law-firms','Practice groups and legal counsel'],
 ['Manufacturing','/industries/manufacturing','Suppliers, exporters and industrial brands'],
 ['Real estate','/industries/real-estate','Brokerages and agent teams'],
 ['Travel and hospitality','/industries/travel-hospitality','Hotels, resorts and travel brands'],
] as const;

const isCurrent=(path:string,href:string)=>href==='/industries'?path==='/industries':path===href||path.startsWith(href+'/');
const fineHover=()=>typeof window!=='undefined'&&window.matchMedia('(hover: hover) and (pointer: fine)').matches;

export function IndustriesDropdown({path}:{path:string}){
  const [open,setOpenState]=useState(false);
  const openRef=useRef(false);
  const setOpen=(v:boolean)=>{openRef.current=v;setOpenState(v);};
  const [shift,setShift]=useState(0);
  const wrap=useRef<HTMLDivElement>(null);
  const btn=useRef<HTMLButtonElement>(null);
  const panel=useRef<HTMLDivElement>(null);
  const closeTimer=useRef<number|undefined>(undefined);
  const hoverOpened=useRef(false);
  const panelId=useId();
  const cancelClose=()=>{if(closeTimer.current){window.clearTimeout(closeTimer.current);closeTimer.current=undefined;}};
  const close=useCallback(()=>{cancelClose();hoverOpened.current=false;setOpen(false);},[]);

  /* Close on route change (adjust state during render, per React guidance). */
  const [seenPath,setSeenPath]=useState(path);
  if(seenPath!==path){setSeenPath(path);setOpenState(false);}
  useEffect(()=>{openRef.current=open;},[open]);

  /* Outside click / tap closes. */
  useEffect(()=>{
    if(!open)return;
    const onDown=(e:PointerEvent)=>{if(wrap.current&&!wrap.current.contains(e.target as Node))close();};
    document.addEventListener('pointerdown',onDown);
    return()=>document.removeEventListener('pointerdown',onDown);
  },[open,close]);

  /* Escape closes and returns focus to the trigger. */
  useEffect(()=>{
    if(!open)return;
    const onKey=(e:KeyboardEvent)=>{
      if(e.key!=='Escape')return;
      const inside=wrap.current?.contains(document.activeElement);
      close();
      if(inside)btn.current?.focus();
    };
    document.addEventListener('keydown',onKey);
    return()=>document.removeEventListener('keydown',onKey);
  },[open,close]);

  /* Centre the 540px panel under the trigger, clamped >= 16px from viewport edges. */
  useLayoutEffect(()=>{
    if(!open)return;
    const place=()=>{
      const w=wrap.current,p=panel.current;
      if(!w||!p)return;
      const r=w.getBoundingClientRect();
      const width=p.offsetWidth||540;
      let left=r.left+r.width/2-width/2;
      left=Math.max(16,Math.min(left,window.innerWidth-16-width));
      setShift(Math.round(left-r.left));
    };
    place();
    window.addEventListener('resize',place);
    return()=>window.removeEventListener('resize',place);
  },[open]);

  useEffect(()=>()=>cancelClose(),[]);

  return <div
    ref={wrap}
    className={`nav-drop ind-drop${path.startsWith('/industries')?' is-current':''}${open?' is-open':''}`}
    onPointerEnter={e=>{if(e.pointerType!=='mouse'||!fineHover())return;cancelClose();if(!openRef.current){hoverOpened.current=true;setOpen(true);}}}
    onPointerLeave={e=>{if(e.pointerType!=='mouse'||!fineHover())return;cancelClose();closeTimer.current=window.setTimeout(()=>{closeTimer.current=undefined;hoverOpened.current=false;setOpen(false);},220);}}
    onBlur={e=>{if(open&&e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget as Node))close();}}
  >
    <button
      ref={btn}
      type="button"
      className="nav-drop-btn"
      aria-haspopup="true"
      aria-expanded={open}
      aria-controls={panelId}
      onClick={()=>{
        cancelClose();
        if(openRef.current&&hoverOpened.current){hoverOpened.current=false;return;} /* hover already opened it: keep it open */
        hoverOpened.current=false;
        setOpen(!openRef.current);
      }}
      onKeyDown={e=>{
        if(e.key==='ArrowDown'){e.preventDefault();hoverOpened.current=false;setOpen(true);window.setTimeout(()=>panel.current?.querySelector<HTMLAnchorElement>('a')?.focus(),0);}
      }}
    >Industries<ChevronDown size={14}/></button>
    <div ref={panel} id={panelId} className="nav-drop-panel ind-panel" style={{'--ind-left':`${shift}px`} as CSSProperties}>
      <div className="ind-panel-inner">
        <div className="ind-grid">
          {industryMenu.map(([label,href,sub])=>{const cur=isCurrent(path,href);return <Link key={href} href={href} className="ind-item" aria-current={cur?'page':undefined} onClick={close}>
            <span className="ind-title">{label}{cur&&<i className="ind-dot" aria-hidden="true"/>}</span>
            <small className="ind-sub">{sub}</small>
          </Link>;})}
        </div>
        <Link href="/industries" className="ind-all" aria-current={path==='/industries'?'page':undefined} onClick={close}>
          <span className="ind-all-text"><b>All industries</b><small>Every sector we serve</small></span>
          <ArrowRight className="ind-all-arrow" size={16} aria-hidden="true"/>
        </Link>
      </div>
    </div>
  </div>;
}

/* Mobile drawer: collapsible Industries section, titles only, All industries last. */
export function MobileIndustries({path}:{path:string}){
  const onIndustry=path==='/industries'||path.startsWith('/industries/');
  const [open,setOpen]=useState(onIndustry);
  const listId=useId();
  return <div className={`mob-ind${open?' is-open':''}${onIndustry?' is-current':''}`}>
    <button type="button" className="mob-ind-btn" aria-expanded={open} aria-controls={listId} onClick={()=>setOpen(o=>!o)}>
      <span>Industries</span><ChevronDown size={18} aria-hidden="true"/>
    </button>
    <div id={listId} className="mob-ind-list" hidden={!open}>
      {industryMenu.map(([label,href])=><SheetClose asChild key={href}><Link href={href} aria-current={isCurrent(path,href)?'page':undefined}>{label}</Link></SheetClose>)}
      <SheetClose asChild><Link href="/industries" className="mob-ind-all" aria-current={path==='/industries'?'page':undefined}>All industries<ArrowRight size={18} aria-hidden="true"/></Link></SheetClose>
    </div>
  </div>;
}
