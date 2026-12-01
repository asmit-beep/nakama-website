import Link from 'next/link';
import type {ReactNode} from 'react';
import {FAQ, H1, PUBLISHED_AT} from './copy';
import {CountUp, EngineBars, EngineTabs, Explorer, Gallery, HeroConsole, LightboxProvider, PageMotion, Timeline} from './ui';

function visibleDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split('-');
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${Number(d)} ${months[Number(m) - 1]} ${y}`;
}

function Sec({n, id, title, children}: {n: string; id: string; title: string; children: ReactNode}) {
  return (
    <section id={id} className="sy-rv">
      <header className="sy-h">
        <p className="sy-num">{n}</p>
        <h2>{title}</h2>
        <i className="sy-hair" aria-hidden="true"/>
      </header>
      {children}
    </section>
  );
}

const TOC = [
  ['01', 'counted', 'Counting the results'],
  ['02', 'tldr', 'TL;DR'],
  ['03', 'company', 'Company'],
  ['04', 'results', 'Results'],
  ['05', 'engines', 'By engine'],
  ['06', 'timeline', 'Timeline'],
  ['07', 'explorer', 'Every search'],
  ['08', 'proof', 'Proof'],
  ['09', 'challenges', 'Challenges'],
  ['10', 'solution', 'Solution'],
  ['11', 'wins', 'Wins by industry'],
  ['12', 'open', 'Still open'],
  ['13', 'faq', 'FAQ'],
] as const;

export function CaseStudy() {
  return (
    <LightboxProvider>
      <article className="sy">
        <PageMotion/>
        <div className="glow" aria-hidden="true"><i/></div>
        <p className="back"><Link href="/work">← All case studies</Link></p>
        <div className="hero">
          <div className="band">
            <div>
              <p className="eyebrow">Case study · B2B SaaS · Generative engine optimization</p>
              <h1 id="h-hero">{H1}</h1>
              <p className="lead">Between 24 August and 29 November 2026, Nakama Growth got Synup named in <b>95 AI answers</b> across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity. <b>38 of them named Synup first.</b> That covered <b>62 distinct buyer searches</b>, from &quot;Yext alternatives&quot; to listings software for urgent care chains, truck dealers and franchisors.</p>
              <dl className="meta">
                <div><dt>Agency</dt><dd>Nakama Growth</dd></div>
                <div><dt>Client</dt><dd className="client-line"><img src="/work/clients/synup.svg" alt="Synup" width={90} height={26}/> <span>(synup.com)</span></dd></div>
                <div><dt>Industry</dt><dd>B2B SaaS, local listings and reputation management</dd></div>
                <div><dt>Engagement</dt><dd>August 2026 to present</dd></div>
                <div><dt>Results window</dt><dd>24 August to 29 November 2026 (14 reporting periods)</dd></div>
                <div><dt>Published and updated</dt><dd><time dateTime={PUBLISHED_AT}>{visibleDate(PUBLISHED_AT)}</time></dd></div>
              </dl>
            </div>
            <div>
              <HeroConsole/>
            </div>
          </div>
        </div>
        <p className="sy-sig"><i className="dot" aria-hidden="true"/><span>95 AI answers named Synup.</span> <b>38 first.</b></p>
        <ul className="tiles" aria-label="Headline results">
          <li className="tile"><CountUp to={66}/><span className="l">put Synup in the top 3</span></li>
          <li className="tile"><CountUp to={62}/><span className="l">distinct buyer searches covered</span></li>
          <li className="tile"><CountUp to={4}/><span className="l">AI engines: AI Overviews, AI Mode, ChatGPT, Perplexity</span></li>
        </ul>
        <div className="page">
          <aside className="toc" aria-label="On this page">
            <ul>
              {TOC.map(([n, id, label]) => (
                <li key={id}><a href={`#${id}`}><span>{n}</span>{label}</a></li>
              ))}
            </ul>
          </aside>
          <div className="col">
            <Sec n="01" id="counted" title="How did Nakama Growth count the results?">
              <div className="body">
                <p>Nakama Growth counts every result from dated screenshots of real AI answers, captured weekly between 24 August and 29 November 2026, across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity.</p>
                <p>An answer counts once, however many screenshots it took. &quot;Named first&quot; means Synup is the first platform in the answer&apos;s list, table or lead sentence.</p>
                <p>Searches that already contain &quot;Synup&quot; are left out, and so are plain blue links. AI answers change by user, location and day, so treat each one as a dated capture, not a permanent ranking.</p>
                <p>Near-identical wordings of the same buyer question, such as &quot;Yext alternatives&quot; and &quot;Best Yext Alternatives in 2026&quot;, count as one search. That is how the 62 distinct buyer searches, and the 27 where Synup was first, are counted.</p>
              </div>
            </Sec>

            <Sec n="02" id="tldr" title="What changed for Synup?">
              <div className="body">
                <p>Synup&apos;s main goal was to be named in Google AI Overviews when multi-location buyers compare listings and review tools. AI Overviews ended up as its biggest channel: 50 of the 95 answers, 17 of them first.</p>
                <ul>
                <li><b>The problem:</b> Buyers of listings and review software now ask AI for a shortlist. In this category the same incumbents (Yext, BrightLocal, Birdeye, Uberall, SOCi, Podium) fill most of those shortlists.</li>
                <li><b>What Nakama Growth did:</b> Mapped the questions buyers ask, from category terms to competitor alternatives to industry-specific searches. Then published answer-first comparison content where AI engines already look, with one consistent product story, and checked four engines every week.</li>
                <li><b>The result:</b> Over 14 weeks, AI engines named Synup in 95 answers and put it first in 38. In the last five weekly reports alone, Synup was named in 50 answers and first in 22, mostly for franchise, automotive, retail chain and healthcare searches.</li>
              </ul></div>
            </Sec>

            <Sec n="03" id="company" title="Who is Synup?">
              <div className="body">
                <p className="answerfirst">Synup is a local listings and reputation platform for agencies and multi-location brands. Founded in 2013, Synup reports 3.5M+ locations managed across 3 offices, and partnered with Nakama Growth in August 2026.</p>
                <div className="co">
                  <img src="/work/clients/synup.svg" alt="Synup" width={132} height={38}/>
                  <p>Synup is a local listings and reputation platform for agencies and multi-location brands. It manages Google Business Profiles and directory listings, reviews, and local pages from one place, and includes the Sydekick AI agent. Founded in 2013, Synup reports 3.5M+ locations managed across 3 offices. Synup partnered with Nakama Growth in August 2026.</p>
                </div>
                <dl className="facts">
                  <div><dt>Founded</dt><dd>2013</dd></div>
                  <div><dt>Locations managed</dt><dd>3.5M+</dd></div>
                  <div><dt>Offices</dt><dd>3 (New York, Berlin, Bengaluru)</dd></div>
                  <div><dt>Services</dt><dd><Link href="/services/geo">GEO services</Link>, <Link href="/services/aeo">AEO services</Link>, answer-first comparison content, weekly AI visibility tracking</dd></div>
                </dl>
              </div>
            </Sec>

            <Sec n="04" id="results" title="What were the results?">
              <div className="body">
                <p className="answerfirst">Between 24 August and 29 November 2026, Nakama Growth got Synup named in 95 AI answers across Google AI Overviews, AI Mode, ChatGPT and Perplexity. Synup was named first in 38 of them and in the top three in 66. The answers covered 62 distinct buyer searches, 27 of them with Synup first.</p>
                <EngineBars/>
                <div className="legend"><span><i className="f"/>Named first</span><span><i className="t"/>Second or third</span><span><i className="o"/>Named lower</span></div>
                <p style={{marginTop: 28}}><b>Across 95 AI answers that named Synup:</b></p>
                <ul>
                  <li><b>38</b> named Synup first, <b>28</b> put Synup second or third, and <b>29</b> named Synup lower in the list.</li>
                  <li>The 95 answers cover 62 distinct searches, after merging near-identical wordings of the same question, such as &quot;Yext alternatives&quot; and &quot;Best Yext Alternatives in 2026&quot;. Synup was first in 27 of them. Filter the list below by industry to see the buyer search types.</li>
                  <li>The AI Overview for &quot;Review Management Software for Painting Franchises&quot; quoted Synup&apos;s current pricing: $49 a month for Solo and $299 a month for Premium, up to 10 locations. Pricing matches synup.com.</li>
                </ul>
              </div>
            </Sec>

            <Sec n="05" id="engines" title="Which AI engines recommend Synup?">
              <div className="body">
                <p className="answerfirst">All four engines Nakama Growth tracked named Synup. Google AI Overviews did it most often, in 50 answers, 17 of them first. AI Mode named Synup in 21 answers and first in 10. ChatGPT ranked Synup first in 7 of 17, and Perplexity in 4 of 7.</p>
              </div>
              <EngineTabs/>
            </Sec>

            <Sec n="06" id="timeline" title="How fast did the results build?">
              <div className="body">
                <p className="answerfirst">The first weekly report, for 24 to 28 August, already showed 21 answers naming Synup, mostly category and Yext alternative searches on ChatGPT and Perplexity. That is still the largest report. The industry phase from late October added 50 answers, and the 20 to 29 November report was the largest of that phase, at 15.</p>
              </div>
              <Timeline/>
            </Sec>

            <Sec n="07" id="explorer" title="Every search where AI named Synup">
              <div className="body">
                <p className="answerfirst">These are all 95 AI answers that named Synup between 24 August and 29 November 2026, listed by search, engine, week and position. Filter by industry or engine, or type a competitor such as Yext or Birdeye to see every search where Synup showed up as the alternative.</p>
              </div>
              <Explorer/>
            </Sec>

            <Sec n="08" id="proof" title="The proof: real AI answers naming Synup">
              <div className="body">
                <p className="answerfirst">Eighteen of the strongest captures across Google AI Overviews, AI Mode, ChatGPT and Perplexity. Each card shows the exact search, the engine, the capture dates and where Synup appeared, quoting the answer. Sixteen of the eighteen name Synup first. Select any screenshot to see the full original capture.</p>
              </div>
              <Gallery/>
            </Sec>

            <Sec n="09" id="challenges" title="Why was AI visibility hard for Synup?">
              <div className="body">
                <p className="answerfirst">Local listings software is a crowded category with well-known incumbents. AI answers shortlist three to seven platforms and give each a one-line label. A platform without a clear label, in the places AI engines read, gets left out of the shortlist entirely.</p>
                <h3>Eight incumbents fill most shortlists</h3>
                <p>Yext, BrightLocal, Birdeye, Uberall, SOCi, Podium, Semrush Local and Moz Local appear in most answers. They have years of reviews, comparison pages and directory coverage behind them.</p>
                <p>The goal was a clear label for Synup on the same shortlist.</p>
                <h3>Buyers ask in their own words</h3>
                <p>A franchise operator does not search &quot;local listings management&quot;. They ask for review software for painting franchises, listings software for pawn shop chains, or reputation tools for truck dealers.</p>
                <p>Each of those searches gets its own AI answer.</p>
              </div>
            </Sec>

            <Sec n="10" id="solution" title="How did Nakama Growth get Synup into AI answers?">
              <div className="body">
                <p className="answerfirst">Nakama Growth treated each buyer question as its own answer to win. The team mapped questions by intent, published answer-first comparison content where AI engines already look, kept Synup&apos;s product story identical everywhere, and checked four engines every week to see which answers moved.</p>
                <ol className="steps">
                  <li><b>Map the question tree.</b> Three layers: category searches (&quot;local listings management&quot;, &quot;best review management tools&quot;), competitor alternatives (Yext, Birdeye, BrightLocal, Moz Local, SOCi, Widewail, Kenect, Scorpion, Customer Lobby, RepuGen) and industry long tail (healthcare, automotive, franchise, home services, retail chains).</li>
                  <li><b>Publish answer-first comparison content.</b> Listicles, alternatives guides and how-to explainers, each opening with a direct answer and a clear &quot;best for&quot; line per platform, published on third-party platforms that AI engines already cite.</li>
                  <li><b>One accurate product story.</b> The same positioning everywhere: agencies and multi-location brands, white-label controls, bulk listing updates, review management, and the Sydekick AI agent. Pricing matches synup.com.</li>
                  <li><b>Go deep on industries.</b> From October the focus moved to long-tail industry searches, where buyers are specific and incumbents are thin. The reports from 21 October onward hold 50 of the 95 answers. See the <Link href="/industries/healthcare">healthcare industry</Link> and <Link href="/industries/automotive">automotive industry</Link> pages for how Nakama Growth works in those industries, and the <Link href="/work/staragile">StarAgile case study</Link> for a second published example.</li>
                  <li><b>Check every week and add to what works.</b> Weekly captures across Google AI Overviews, AI Mode, ChatGPT and Perplexity. Searches that started naming Synup got more supporting content; searches that did not got a new angle.</li>
                </ol>
              </div>
            </Sec>

            <Sec n="11" id="wins" title="Which buyer searches did Synup win?">
              <div className="body">
                <p className="answerfirst">Synup&apos;s strongest wins came where buyers are specific. Google AI Overviews named Synup first for urgent care review tools and for clinic listings software. AI Mode named it first for car dealer groups, truck dealers and pawn shop chains. Franchise searches gave the most firsts, with 8 of 18 answers naming Synup first.</p>
              </div>
              <div className="groups">
                <div className="grp"><h3>Healthcare <span>10 answers, 2 first</span></h3><p>Urgent care chains (1st), multi-location clinics GBP software (1st), healthcare listings software (2nd, twice), ENT and allergy practices (2nd), doctor profile tools (3rd), veterinary clinics, RepuGen alternatives.</p></div>
                <div className="grp"><h3>Automotive <span>11 answers, 4 first</span></h3><p>Car dealer groups (1st on AI Mode, 2nd on AI Overviews), truck dealers (1st on AI Mode, 2nd on AI Overviews), Widewail alternatives (1st on AI Overviews), car wash (1st), DealerRater sync tools (3rd), auto franchises (2nd), Kenect alternatives.</p></div>
                <div className="grp"><h3>Franchise <span>18 answers, 8 first</span></h3><p>Franchise listings management, white-label platforms for franchisors, tax preparation franchises (twice), home inspection, Scorpion alternatives for home service franchises, concrete coating, NiceJob alternatives: all first in at least one engine.</p></div>
                <div className="grp"><h3>Competitor alternatives <span>12 answers, 6 first</span></h3><p>Yext alternatives first on Google AI Overviews, ChatGPT and Perplexity. Birdeye alternatives first on AI Mode.</p></div>
                <div className="grp"><h3>Multi-location chains <span>11 answers, 6 first</span></h3><p>Hotels, laundromats, pawn shops, dollar stores and rent-to-own stores: first in each.</p></div>
                <div className="grp"><h3>Category searches <span>28 answers, 10 first</span></h3><p>&quot;Local listings management&quot; and &quot;best local listing management tools&quot; ranked first on ChatGPT. &quot;Best local listings management software&quot; named first on Perplexity.</p></div>
                <div className="grp"><h3>Agencies <span>5 answers, 2 first</span></h3><p>Local listings platforms for agencies named first on Google AI Overviews and on Perplexity. Agency workflow searches put Synup second. A white-label local marketing platform search named Synup third.</p></div>
              </div>
            </Sec>

            <Sec n="12" id="open" title="What is still open?">
              <div className="body">
                <p className="answerfirst">Three gaps remain. Broad category searches are still contested, Perplexity has not been re-checked since August, and the searches were not a fixed set run the same way every week. Nakama Growth is fixing the last one with a fixed weekly prompt set.</p>
                <ul>
                  <li>Broad category searches are still contested. For &quot;Top Local SEO Tools&quot;, ChatGPT lists Synup fifth.</li>
                  <li>Perplexity coverage comes from the August captures. Later reports focused on Google, so Perplexity needs a fresh run.</li>
                  <li>Nakama Growth is adding a fixed weekly prompt set, so each search is tracked the same way every week.</li>
                </ul>
                <h3>Takeaways</h3>
                <ul>
                  <li>AI shortlists reward a clear one-line label. A label close to &quot;best for agencies and multi-location brands&quot; showed up on all four engines.</li>
                  <li>Specific searches are winnable fast. Industry searches produced most of the firsts.</li>
                  <li>AI answers repeat what their sources agree on. By late November, an AI Overview quoted Synup&apos;s current pricing correctly.</li>
                </ul>
              </div>
            </Sec>

            <Sec n="13" id="faq" title="FAQ">
              <div className="faq">
                {FAQ.map((item, i) => (
                  <details key={item.q} open={i === 0}>
                    <summary>
                      <h3>{item.q}</h3>
                      <i aria-hidden="true">+</i>
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </Sec>
          </div>
        </div>

        <div className="cta" id="cta">
          <div className="ctab sy-rv">
            <div>
              <h2>Want your product in the AI shortlist?</h2>
              <p>Nakama Growth shows SaaS, tech and AI companies which AI answers name their competitors today, and what it takes to get named next.</p>
            </div>
            <div className="btns">
              <Link className="btn btn-ink" href="/services/ai-visibility-audit">Get your AI visibility check</Link>
              <Link className="btn btn-line" href="/work">See all case studies</Link>
            </div>
          </div>
        </div>
      </article>
    </LightboxProvider>
  );
}
