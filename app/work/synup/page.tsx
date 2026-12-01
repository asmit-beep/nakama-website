import type {Metadata} from 'next';
import {preload} from 'react-dom';
import {pageMeta, Crumbs, JsonLd, abs, SITE_URL} from '@/lib/seo';
import {Shell} from '../../site';
import {FAQ, H1, META, MODIFIED_AT, PREVIEW, PUBLISHED_AT, SLUG, TITLE} from './copy';
import {PROOF, engineOf, shotSrc} from './data';
import {CaseStudy} from './CaseStudy';
import './synup.css';

/** PREVIEW true keeps robots noindex,nofollow. */
const robots: Metadata['robots'] = PREVIEW
  ? {index: false, follow: false, googleBot: {index: false, follow: false}}
  : {index: true, follow: true, googleBot: {index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1}};

const OG = PROOF[0];

export const metadata: Metadata = {
  ...pageMeta(SLUG, {
    title: TITLE,
    description: META,
    type: 'article',
    publishedTime: PUBLISHED_AT,
    modifiedTime: MODIFIED_AT,
    image: {
      url: shotSrc(OG.id),
      width: OG.w,
      height: OG.h,
      alt: 'Recreated from Google AI Mode, captured 20 to 29 Nov 2026',
      type: 'image/webp',
    },
  }),
  robots,
};

const heroShots = PROOF.filter(p =>
  ['birdeye-alt-aimode', 'yext-alt-aio', 'listing-tools-chatgpt', 'listings-software-perplexity'].includes(p.id),
);

const articleLd = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': abs(`${SLUG}#article`),
  headline: H1,
  description: META,
  datePublished: PUBLISHED_AT,
  dateModified: MODIFIED_AT,
  articleSection: 'Case study',
  url: abs(SLUG),
  mainEntityOfPage: abs(SLUG),
  author: {'@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Nakama Growth'},
  publisher: {'@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Nakama Growth', url: SITE_URL},
  about: {
    '@type': 'Organization',
    name: 'Synup',
    foundingDate: '2013',
    url: 'https://synup.com',
  },
  mentions: ['ChatGPT', 'Perplexity', 'Google AI Overviews', 'Google AI Mode'].map(name => ({'@type': 'Thing', name})),
  image: heroShots.map(img => ({
    '@type': 'ImageObject',
    url: abs(shotSrc(img.id)),
    contentUrl: abs(shotSrc(img.id)),
    width: img.w,
    height: img.h,
    caption: `${engineOf(img.e).name}, ${img.q}, captured ${img.when} 2026`,
    encodingFormat: 'image/webp',
  })),
};

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(item => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {'@type': 'Answer', text: item.a},
  })),
};

export default function SynupCaseStudy() {
  preload('/fonts/manrope-700.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
  preload('/fonts/manrope-600.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
  preload('/fonts/manrope-500.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
  preload('/fonts/manrope-400.woff2', {as: 'font', type: 'font/woff2', crossOrigin: 'anonymous'});
  return (
    <Shell className="sy-page">
      <Crumbs trail={[{name: 'Case studies', path: '/work'}, {name: 'Synup', path: SLUG}]}/>
      <JsonLd data={[articleLd, faqLd]}/>
      <CaseStudy/>
    </Shell>
  );
}
