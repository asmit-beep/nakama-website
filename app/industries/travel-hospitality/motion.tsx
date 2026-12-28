'use client';

import {useEffect} from 'react';

/** Rail, Map index and hero row reveal. Text stays in the server HTML.
 *  Rows animate only after this adds .tr-reveal, and only when motion is allowed. */
export function TravelHospitalityMotion() {
 useEffect(() => {
  const root = document.querySelector('main.tr-page .tr');
  if (!root) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ios: IntersectionObserver[] = [];

  const marks = root.querySelectorAll('.tr-rv');
  if (reduce) {
   marks.forEach(el => el.classList.add('tr-in'));
  } else {
   const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
     if (!entry.isIntersecting) return;
     entry.target.classList.add('tr-in');
     io.unobserve(entry.target);
    });
   }, {threshold: 0.12});
   marks.forEach(el => io.observe(el));
   ios.push(io);
   root.querySelector('.tr-ws--hero')?.classList.add('tr-reveal');
  }

  const links = [...root.querySelectorAll<HTMLAnchorElement>('.tr-rail a')];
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

  const steps = [...root.querySelectorAll('.tr-map-step')];
  const idx = [...root.querySelectorAll('.tr-map-idx li')];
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
