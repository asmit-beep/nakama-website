import {PREVIEW as SYNUP_PREVIEW} from './work/synup/copy';

/** Preview builds show the case-study line. Production keeps the shipped line until PREVIEW is false. */
const synupYextDescription =
  !SYNUP_PREVIEW || process.env.VERCEL_ENV !== 'production'
    ? 'Google\'s AI Overview named Synup for this comparison search.'
    : 'Google\u2019s AI Overview drew on our content when answering this Synup comparison search.';

// Client query portfolio. Queries supplied by Nakama (client query sheet, 4 Nov 2026). Not live ranking data.
export const proofClients = [
 {name:'Synup',description:'Comparisons and videos placed where agencies and franchisors research local marketing platforms.',entries:[
 {platform:'Google · AI Overview',query:'Best yext alternative',description:synupYextDescription},
 {platform:'Google · AI Mode',query:'Best White-Label Local Marketing Platforms for Franchisors',description:'AI Mode cited our content in its answer on white-label platforms for franchisors.'},
 {platform:'ChatGPT · Sources',query:'Best Local SEO Platforms for Agencies',description:'ChatGPT listed our content among its sources for local SEO platforms for agencies.'},
 {platform:'YouTube · Search',query:'Best Local Listing Management Software',description:'Our video on listing management software surfaced in YouTube search.'}]},
 {name:'Inventive AI',description:'Comparisons and videos placed along the path a buyer takes to choose RFP software.',entries:[
 {platform:'Google · AI Overview',query:'Top RFP Software in 2026',description:'Google’s AI Overview cited our LinkedIn comparison right under its Inventive AI recommendation.'},
 {platform:'Google · AI Mode',query:'Best AI RFP Tools in 2026?',description:'AI Mode drew on our content when recommending AI RFP tools.'},
 {platform:'ChatGPT · Sources',query:'AI RFP Software for Healthcare',description:'ChatGPT listed our content among its sources for healthcare RFP software.'},
 {platform:'YouTube · Search',query:'loopio vs responsive',description:'Our Loopio vs Responsive video comparison, with Inventive AI in it, ranked in YouTube search.'}]},
 {name:'HubEngage',description:'Comparisons that put an internal comms platform in front of buyers researching with AI.',entries:[
 {platform:'Google · AI Overview',query:'Multilingual Employee Communications in 2026',description:'Google’s AI Overview drew on our content about multilingual employee communications.'},
 {platform:'Perplexity · Sources',query:'Best Employee SMS Communication Tools in 2026',description:'Perplexity listed our content among its sources for employee SMS tools.'},
 {platform:'Google · AI Mode',query:'Best AI Translation Tools for Employee Communications',description:'AI Mode cited our content in its answer on AI translation for employee comms.'},
 {platform:'ChatGPT · Sources',query:'Connecteam Alternatives',description:'ChatGPT listed our content among its sources for Connecteam alternatives.'}]},
 {name:'StarAgile',description:'Training-provider content for “alternatives” searches and certification shortlists.',entries:[
 {platform:'Google · AI Overview',query:'Best KnowledgeHut Alternatives',description:'An AI Overview on certification providers cited our alternatives article.'},
 {platform:'Perplexity · Sources',query:'Best Simpliaxis Alternatives',description:'Perplexity listed our content among its sources for Simpliaxis alternatives.'},
 {platform:'Google · AI Mode',query:'Top CSM Training Institutes',description:'AI Mode cited our content in its answer on CSM training institutes.'},
 {platform:'ChatGPT · Sources',query:'Best CSM Certification Providers for Career Switchers',description:'ChatGPT listed our content among its sources for CSM providers for career switchers.'}]},
 {name:'BacklinkOS',description:'Category content tying link-building workflows to the tool built for them.',entries:[
 {platform:'Google · AI Overview',query:'Best Backlink Management Software 2026',description:'An AI Overview cited our backlink software comparison, BacklinkOS included.'},
 {platform:'Google · AI Overview',query:'Top Link Building CRMs in 2026',description:'An AI Overview on link-building CRMs pulled from our piece on purpose-built tools.'},
 {platform:'Perplexity · Sources',query:'Link Building CRMs in 2026',description:'Perplexity sourced “Top 7 Link Building CRMs for Agencies in 2026”.'}]}
];
