'use client';

import {useEffect, useRef, useState} from 'react';

export type Chapter = {id: string; label: string};

export function ChapterBar({chapters}: {chapters: Chapter[]}) {
 const [active, setActive] = useState(0);
 const [open, setOpen] = useState(false);
 const [hidden, setHidden] = useState(false);
 const nav = useRef<HTMLElement>(null);
 const toggle = useRef<HTMLButtonElement>(null);
 const opened = useRef(false);
 opened.current = open;

 useEffect(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rail = [...document.querySelectorAll<HTMLAnchorElement>('main.au-page .au.mf .au-rail a')];
  const syncRail = () => rail.forEach(link => {
   if (link.classList.contains('on')) link.setAttribute('aria-current', 'location');
   else link.removeAttribute('aria-current');
  });
  const observer = new MutationObserver(syncRail);
  rail.forEach(link => observer.observe(link, {attributes: true, attributeFilter: ['class']}));
  syncRail();

  const mobile = window.matchMedia('(max-width: 1100px)');
  const targets = chapters.map(chapter => document.getElementById(chapter.id));
  let offsets: number[] = [];
  const narrow = window.matchMedia('(max-width: 800px)');
  let barTop = narrow.matches ? 70 : 82;
  let frame = 0;
  let last = window.scrollY;
  const cacheMargins = () => {
   barTop = narrow.matches ? 70 : 82;
   const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
   offsets = targets.map(el => padding + (el ? parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0) + 2);
  };
  const update = () => {
   frame = 0;
   if (!mobile.matches) return;
   const y = window.scrollY;
   const container = nav.current?.parentElement;
   if (nav.current && container) {
    nav.current.toggleAttribute('data-stuck', container.getBoundingClientRect().top <= barTop + 1);
   }
   let index = 0;
   targets.forEach((el, i) => {
    if (el && el.getBoundingClientRect().top <= offsets[i]) index = i;
   });
   setActive(index);
   if (reduce.matches || opened.current || y <= 0) {
    setHidden(false);
    last = y;
   } else if (Math.abs(y - last) >= 6) {
    setHidden(y > last && !nav.current?.matches(':focus-within'));
    last = y;
   }
  };
  const schedule = () => {
   if (!mobile.matches || frame) return;
   frame = window.requestAnimationFrame(update);
  };
  const onResize = () => {
   if (!mobile.matches) return;
   cacheMargins();
   schedule();
  };
  const detach = () => {
   window.removeEventListener('scroll', schedule);
   window.removeEventListener('resize', onResize);
   reduce.removeEventListener('change', schedule);
   if (frame) window.cancelAnimationFrame(frame);
   frame = 0;
  };
  const configure = () => {
   detach();
   if (!mobile.matches) return;
   last = window.scrollY;
   cacheMargins();
   window.addEventListener('scroll', schedule, {passive: true});
   window.addEventListener('resize', onResize);
   reduce.addEventListener('change', schedule);
   schedule();
  };
  const onKey = (event: KeyboardEvent) => {
   if (event.key === 'Escape' && opened.current) {
    setOpen(false);
    toggle.current?.focus({preventScroll: true});
   }
  };
  configure();
  mobile.addEventListener('change', configure);
  document.addEventListener('keydown', onKey);
  return () => {
   observer.disconnect();
   detach();
   mobile.removeEventListener('change', configure);
   document.removeEventListener('keydown', onKey);
  };
 }, [chapters]);

 return (
  <nav ref={nav} className={hidden ? 'mf-chapter-bar is-hidden' : 'mf-chapter-bar'} aria-label="Page chapters">
   <div className="mf-chapter-bar-row">
    <span className="mf-chapter-current">{chapters[active].label}</span>
    <button
     ref={toggle}
     type="button"
     className="mf-chapter-toggle"
     aria-label="On this page"
     aria-expanded={open}
     aria-controls="mf-chapter-list"
     onClick={() => setOpen(value => !value)}
    >
     <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" focusable="false">
      <path d={open ? 'm6 15 6-6 6 6' : 'm6 9 6 6 6-6'} />
     </svg>
    </button>
   </div>
   <noscript>
    <style>{`@media (max-width:1100px){
main.au-page .au.mf .mf-chapter-bar{height:auto;position:static}
main.au-page .au.mf .mf-chapter-bar-row{height:44px}
main.au-page .au.mf .mf-chapter-toggle{display:none}
@layer base{main.au-page .au.mf .mf-chapter-list[hidden]{display:block!important}}
main.au-page .au.mf .mf-chapter-list[hidden]{position:static;max-height:none;overflow:visible}
}`}</style>
   </noscript>
   <ul id="mf-chapter-list" className="mf-chapter-list" hidden={!open}>
    {chapters.map((chapter, i) => (
     <li key={chapter.id}>
      <a href={'#' + chapter.id} aria-current={i === active ? 'location' : undefined} onClick={() => setOpen(false)}>{chapter.label}</a>
     </li>
    ))}
   </ul>
  </nav>
 );
}
