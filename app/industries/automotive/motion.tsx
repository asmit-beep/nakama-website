'use client';

import {useEffect} from 'react';

/** Rail, Map index and hero row reveal. Text stays in the server HTML.
 *  Rows animate only after this adds .au-reveal, and only when motion is allowed. */
export function AutomotiveMotion() {
 useEffect(() => {
  const root = document.querySelector('main.au-page .au');
  if (!root) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ios: IntersectionObserver[] = [];

  const marks = root.querySelectorAll('.au-rv');
  if (reduce) {
   marks.forEach(el => el.classList.add('au-in'));
  } else {
   const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
     if (!entry.isIntersecting) return;
     entry.target.classList.add('au-in');
     io.unobserve(entry.target);
    });
   }, {threshold: 0.12});
   marks.forEach(el => io.observe(el));
   ios.push(io);
   root.querySelector('.au-ws--hero')?.classList.add('au-reveal');
  }

  const links = [...root.querySelectorAll<HTMLAnchorElement>('.au-rail a')];
  const railIo = new IntersectionObserver(entries => {
   entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    links.forEach(link => link.classList.toggle('on', link.getAttribute('href') === `#${id}`));
   });
  }, {rootMargin: '-45% 0px -50% 0px'});
  links.forEach(link => {
   const id = link.getAttribute('href')?.slice(1);
   const section = id ? document.getElementById(id) : null;
   if (section) railIo.observe(section);
  });
  ios.push(railIo);

  const steps = [...root.querySelectorAll('.au-map-step')];
  const idx = [...root.querySelectorAll('.au-map-idx li')];
  const onScroll = () => {
   let act = 0;
   steps.forEach((step, i) => {
    if (step.getBoundingClientRect().top < window.innerHeight * 0.55) act = i;
   });
   steps.forEach((step, i) => step.classList.toggle('on', i === act));
   idx.forEach((item, i) => item.classList.toggle('on', i === act));
  };
  onScroll();
  window.addEventListener('scroll', onScroll, {passive: true});

  return () => {
   ios.forEach(io => io.disconnect());
   window.removeEventListener('scroll', onScroll);
  };
 }, []);
 return null;
}
