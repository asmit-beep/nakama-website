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

  let last = window.scrollY;
  const update = () => {
   const y = window.scrollY;
   let index = 0;
   const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
   chapters.forEach((chapter, i) => {
    const el = document.getElementById(chapter.id);
    if (el && el.getBoundingClientRect().top <= padding + (parseFloat(getComputedStyle(el).scrollMarginTop) || 0) + 2) index = i;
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
  const onKey = (event: KeyboardEvent) => {
   if (event.key === 'Escape' && opened.current) {
    setOpen(false);
    toggle.current?.focus({preventScroll: true});
   }
  };
  update();
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
  document.addEventListener('keydown', onKey);
  reduce.addEventListener('change', update);
  return () => {
   observer.disconnect();
   window.removeEventListener('scroll', update);
   window.removeEventListener('resize', update);
   document.removeEventListener('keydown', onKey);
   reduce.removeEventListener('change', update);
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
