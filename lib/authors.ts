import {articles} from '@/app/journal/all';
import {abs} from '@/lib/seo';

/** Author profiles. Add a profile here and its page appears at /authors/<slug>, in the sitemap and in llms.txt.
 *  An article is listed on its author's page when its `authorName` matches `name` and it is not a preview (`noindex`). */
export type Author={
 slug:string,name:string,jobTitle:string,
 /** Bio paragraphs shown on the page. The first is also the schema description. */
 bio:string[],
 metaTitle:string,metaDescription:string,
 image:{src:string,src800:string,width:number,height:number,alt:string},
 /** Verified public profiles. Optional; rendered as links on the page and emitted as Person sameAs. */
 links?:{label:'LinkedIn'|'Instagram',url:string}[],
};

export const authors:Author[]=[
 {
  slug:'yash-kumar',
  name:'Yash Kumar',
  jobTitle:'Co-founder and CEO',
  metaTitle:'Yash Kumar, Co-founder and CEO of Nakama Growth',
  metaDescription:'Yash Kumar is Co-founder and CEO of Nakama Growth, an AEO and GEO agency in India. Read his guides to AEO and GEO agencies.',
  bio:[
   'Yash Kumar is Co-founder and CEO of Nakama Growth, an AEO and GEO agency in India that helps B2B and SaaS brands get named when buyers ask ChatGPT, Perplexity, Gemini and Google AI Overviews what to choose. He leads Nakama\u2019s work on earning mentions on the sources those tools read.',
  ],
  image:{src:'/authors/yash-kumar-nakama-ceo.webp',src800:'/authors/yash-kumar-nakama-ceo-800.webp',width:800,height:800,alt:'Yash Kumar, Co-founder and CEO of Nakama Growth'},
 links:[
  {label:'LinkedIn',url:'https://www.linkedin.com/in/yash-kumar-483475137/'},
 ],
 },
 {
  slug:'snehil-srivastava',
  name:'Snehil Srivastava',
  jobTitle:'Co-founder and Creative Director',
  metaTitle:'Snehil Srivastava, Co-founder and Creative Director of Nakama Growth',
  metaDescription:'Snehil Srivastava is Co-founder and Creative Director of Nakama Growth, an AEO and GEO agency in India that helps B2B and SaaS brands get named in AI answers.',
  bio:[
   'Snehil Srivastava is Co-founder and Creative Director of Nakama Growth, an AEO and GEO agency in India that helps B2B and SaaS brands get named when buyers ask AI tools what to choose. He is a creative strategist and content lead. He has spent multiple years building brands.',
   'Snehil is a passionate photographer who loves cameras. He holds Certified Professional Photographer certificates from National Geographic and Michigan State University. He is hands-on with video editing and commercial photography. He completed his studies at the University of Leeds.',
  ],
  image:{src:'/authors/snehil-srivastava-nakama-ceo.webp',src800:'/authors/snehil-srivastava-nakama-ceo-800.webp',width:800,height:800,alt:'Snehil Srivastava, Co-founder and Creative Director of Nakama Growth'},
  links:[
   {label:'LinkedIn',url:'https://www.linkedin.com/in/snehil-srivastava-356739175/'},
   {label:'Instagram',url:'https://www.instagram.com/maazakthakya/'},
  ],
 },
 {
  slug:'sandeep-kumar',
  name:'Sandeep Kumar',
  jobTitle:'SEO and GEO Specialist',
  metaTitle:'Sandeep Kumar, SEO and GEO Specialist | Nakama Growth',
  metaDescription:'Sandeep Kumar is an SEO and GEO Specialist at Nakama Growth in Delhi, writing content built for Google search and AI answers.',
  bio:[
   'Sandeep Kumar is an SEO and GEO Specialist at Nakama Growth, based in Delhi, India. He joined the team in June 2026 and works on content strategy and web content writing for brands that want to show up in Google search and in AI answers from tools like ChatGPT, Perplexity and Google AI Overviews.',
  ],
  image:{src:'/authors/sandeep-kumar-nakama-seo-geo.webp',src800:'/authors/sandeep-kumar-nakama-seo-geo-800.webp',width:800,height:800,alt:'Sandeep, SEO and GEO Specialist at Nakama Growth'},
  links:[
   {label:'LinkedIn',url:'https://www.linkedin.com/in/marketingbysandeep/'},
  ],
 },
 {
  slug:'asmit-choudhary',
  name:'Asmit Choudhary',
  jobTitle:'AI & GEO Strategist',
  metaTitle:'Asmit Choudhary, AI & GEO Strategist | Nakama Growth',
  metaDescription:'Asmit Choudhary is an AI and GEO Strategist at Nakama Growth in India. Read his guides on AEO, GEO and AI visibility.',
  bio:[
   'Asmit Choudhary is an AI and GEO Strategist at Nakama Growth, based in India. He owns brand strategy end to end, shaping how a brand looks and sounds from the core and making every piece across AEO, GEO, Reddit and SEO clear, consistent and ready for AI answers from tools like ChatGPT, Perplexity and Google AI Overviews.',
  ],
  image:{src:'/authors/asmit-choudhary-nakama-ai-geo.webp',src800:'/authors/asmit-choudhary-nakama-ai-geo-800.webp',width:800,height:800,alt:'Asmit Choudhary, AI & GEO Strategist at Nakama Growth'},
  links:[
   {label:'LinkedIn',url:'https://www.linkedin.com/in/asmit-c/'},
  ],
 },
];

/** Job title for running text, with "&" spelled out. */
export const jobTitleText=(a:Author)=>a.jobTitle.replace(/ & /g,' and ');
export const authorPath=(slug:string)=>`/authors/${slug}`;
export const authorUrl=(slug:string)=>abs(authorPath(slug));
export const authorId=(slug:string)=>`${authorUrl(slug)}#person`;
export const getAuthor=(slug:string)=>authors.find(a=>a.slug===slug);
/** Preview notes (`noindex`) stay off the author page so they are not listed in llms.txt either. */
export const articlesBy=(a:Author)=>articles.filter(x=>x.authorName===a.name&&!x.noindex);
