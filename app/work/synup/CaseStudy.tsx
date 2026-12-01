import Link from 'next/link';
import {Flag} from './bits';
import {CONFIRM_COMPANY, CONFIRM_OFFSITE, CONFIRM_PRICING, CONFIRM_PRICING_NOTE, FAQ, PUBLISHED_AT} from './copy';
import {CountUp, EngineBars, EngineTabs, Explorer, Gallery, HeroConsole, LightboxProvider, PageMotion, Timeline} from './ui';

const TOC = [
  ['01', 'counted', 'How we counted'],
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
              <h1 id="h-hero">How Synup Became the Name AI Search Gives <em>Multi-Location Brands</em></h1>
              <p className="lead">Between 24 August and 29 November 2026, Nakama Growth got Synup named in <b>95 AI answers</b> across Google AI Overviews, Google AI Mode, ChatGPT and Perplexity. <b>38 of them named Synup first.</b> That covered <b>62 distinct buyer searches</b>, from &quot;Yext alternatives&quot; to listings software for urgent care chains, truck dealers and franchisors.</p>
              <dl className="meta">
                <div><dt>Agency</dt><dd>Nakama Growth</dd></div>
                <div><dt>Client</dt><dd><img src="/work/clients/synup.svg" alt="Synup" width={90} height={26}/> (synup.com)</dd></div>
                <div><dt>Industry</dt><dd>B2B SaaS, local listings and reputation management</dd></div>
                <div><dt>Engagement</dt><dd>August 2026 to ongoing</dd></div>
                <div><dt>Results window</dt><dd>24 August to 29 November 2026 (14 weekly reports)</dd></div>
                <div><dt>Published and updated</dt><dd><time dateTime={PUBLISHED_AT}>1 December 2026</time></dd></div>
              </dl>
            </div>
            <div>
              <HeroConsole/>
              <div className="under">
                <p><b>Google AI Overviews:</b> &quot;The best Yext alternatives are Synup for multi-location businesses.&quot;</p>
                <p><b>Google AI Mode:</b> &quot;Synup is my top starting pick.&quot;</p>
                <p><b>ChatGPT:</b> Ranked #1, &quot;Best overall&quot; for local listing management tools.</p>
                <p><b>Perplexity:</b> &quot;Synup stands out as the best overall local listings management platform.&quot;</p>
              </div>
            </div>
          </div>
        </div>
        <ul className="tiles" aria-label="Headline results">
          <li className="tile hot"><CountUp to={95} hot/><span className="l">AI answers named Synup</span></li>
          <li className="tile"><CountUp to={38}/><span className="l">named Synup first</span></li>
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
            <section id="counted" className="sy-rv">
              <div className="blk is-dark box">
                <p className="lbl">How we counted</p>
                <p>Nakama Growth counts every result from dated screenshots of real AI answers, captured weekly between 24 August and 29 November 2026. An answer counts once, however many screenshots it took. &quot;Named first&quot; means Synup is the first platform in the answer&apos;s list, table or lead sentence. Searches that already contain &quot;Synup&quot; are left out, and so are plain blue links. AI answers change by user, location and day, so treat each one as a dated capture, not a permanent ranking.</p>
              </div>
            </section>

            <section id="tldr" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">02</span><h2>TL;DR</h2></div>
              <div className="body"><ul>
                <li><b>The problem:</b> Buyers of listings and review software now ask AI for a shortlist. In this category the same incumbents (Yext, BrightLocal, Birdeye, Uberall, SOCi, Podium) fill most of those shortlists.</li>
                <li><b>What Nakama Growth did:</b> Mapped the questions buyers ask, from category terms to competitor alternatives to industry-specific searches. Then published answer-first comparison content where AI engines already look, with one consistent product story, and checked four engines every week.</li>
                <li><b>The result:</b> Over 14 weeks, AI engines named Synup in 95 answers and put it first in 38. In the last five weekly reports alone, Synup was named in 50 answers and first in 22, mostly for franchise, automotive, retail chain and healthcare searches.</li>
              </ul></div>
            </section>

            <section id="company" className="sy-rv">
              <div className="blk is-cream company">
                <img className="synlogo" src="/work/clients/synup.svg" alt="Synup" width={90} height={26} loading="lazy" decoding="async"/>
                <h2>The company</h2>
                <p style={{marginTop: 18}}>Synup is a local visibility platform for businesses, agencies and multi-location brands. It manages how locations appear across search, maps, directories, social platforms and AI discovery. Synup partnered with Nakama Growth in August 2026.</p>
                <div className="facts">
                  <div className="fact"><b>2013</b><span>founded</span></div>
                  <div className="fact"><b>3.5M+</b><span>locations managed worldwide</span></div>
                  <div className="fact"><b>3</b><span>offices: New York, Berlin, Bengaluru</span></div>
                </div>
                <p className="note">{CONFIRM_COMPANY}<Flag/></p>
                <dl>
                  <div><dt>Location</dt><dd>New York, Berlin, Bengaluru</dd></div>
                  <div><dt>Services</dt><dd>GEO, AEO, answer-first comparison content, weekly AI visibility tracking</dd></div>
                  <div><dt>Engines</dt><dd>Google AI Overviews, Google AI Mode, ChatGPT, Perplexity</dd></div>
                </dl>
              </div>
            </section>

            <section id="results" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">04</span><h2>What AI search results did Synup achieve?</h2></div>
              <div className="body">
                <p className="answerfirst">Between 24 August and 29 November 2026, Nakama Growth got Synup named in 95 AI answers across Google AI Overviews, AI Mode, ChatGPT and Perplexity. Synup was named first in 38 of them and in the top three in 66. The answers covered 62 distinct buyer searches, 27 of them with Synup first.</p>
                <EngineBars/>
                <div className="legend"><span><i className="f"/>Named first</span><span><i className="t"/>Second or third</span><span><i className="o"/>Named lower</span></div>
                <p style={{marginTop: 28}}><b>Across 95 AI answers that named Synup:</b></p>
                <ul>
                  <li><b>38</b> named Synup first: 17 on Google AI Overviews, 10 on AI Mode, 7 on ChatGPT and 4 on Perplexity.</li>
                  <li><b>28</b> more put Synup second or third.</li>
                  <li><b>29</b> named Synup lower in the list, or inside a section with no overall order.</li>
                  <li>By engine: <b>50</b> on Google AI Overviews, <b>21</b> on AI Mode, <b>17</b> on ChatGPT, <b>7</b> on Perplexity.</li>
                  <li>By buyer search type: 28 category searches (listings, reviews, local SEO), 18 franchise, 12 competitor alternatives, 11 automotive, 11 other multi-location verticals (hotels, laundromats, pawn shops, dollar stores), 10 healthcare, 5 agency and white-label.</li>
                  <li><b>Accurate facts:</b> the AI Overview for &quot;Review Management Software for Painting Franchises&quot; quoted Synup&apos;s current pricing: $49 a month for Solo and $299 a month for Premium, up to 10 locations.</li>
                </ul>
              </div>
            </section>

            <section id="engines" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">05</span><h2>Which AI engines recommend Synup?</h2></div>
              <div className="body">
                <p className="answerfirst">All four engines Nakama Growth tracked named Synup. Google AI Overviews did it most often, in 50 answers, 17 of them first. AI Mode named Synup in 21 answers and first in 10. ChatGPT ranked Synup first in 7 of 17, and Perplexity in 4 of 7.</p>
              </div>
              <EngineTabs/>
            </section>

            <section id="timeline" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">06</span><h2>How fast did the results build?</h2></div>
              <div className="body">
                <p className="answerfirst">The first weekly report, for 24 to 28 August, already showed 21 answers naming Synup, mostly category and Yext alternative searches on ChatGPT and Perplexity. The industry phase from late October added 50 more, with the biggest week, 20 to 29 November, at 15.</p>
              </div>
              <Timeline/>
            </section>

            <section id="explorer" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">07</span><h2>Every search where AI named Synup</h2></div>
              <div className="body">
                <p className="answerfirst">These are all 95 AI answers that named Synup, by search, engine and position. Filter by industry or engine, or search for a competitor to see where Synup showed up as its alternative.</p>
              </div>
              <Explorer/>
            </section>

            <section id="proof" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">08</span><h2>The proof: real AI answers naming Synup</h2></div>
              <div className="body">
                <p className="answerfirst">Eighteen of the strongest captures, across all four engines. Each card shows the search, the engine, the capture dates and where Synup appeared. Hover to pause. Select a screenshot to enlarge it.</p>
              </div>
              <Gallery/>
            </section>

            <section id="challenges" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">09</span><h2>Why was AI visibility hard for Synup?</h2></div>
              <div className="body">
                <p className="answerfirst">Local listings software is a crowded category with well-known incumbents. AI answers shortlist three to seven platforms and give each a one-line label. A platform without a clear label, in the places AI engines read, gets left out of the shortlist entirely.</p>
                <h3>The shortlist is small and the incumbents are loud</h3>
                <p>Yext, BrightLocal, Birdeye, Uberall, SOCi, Podium, Semrush Local and Moz Local appear in most answers. They have years of reviews, comparison pages and directory coverage behind them.</p>
                <p>The goal was never to remove them. It was to earn Synup a clear label next to them.</p>
                <h3>Buyers ask in their own words</h3>
                <p>A franchise operator does not search &quot;local listings management&quot;. They ask for review software for painting franchises, listings software for pawn shop chains, or reputation tools for truck dealers.</p>
                <p>Each of those is its own answer, and each needed a reason to name Synup.</p>
                <h3>{CONFIRM_OFFSITE}<Flag/></h3>
                <p>Synup&apos;s own website stayed out of scope. Every result in this study came from content published off synup.com.</p>
              </div>
            </section>

            <section id="solution" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">10</span><h2>How did Nakama Growth get Synup into AI answers?</h2></div>
              <div className="body">
                <p className="answerfirst">Nakama Growth treated each buyer question as its own answer to win. The team mapped questions by intent, published answer-first comparison content where AI engines already look, kept Synup&apos;s product story identical everywhere, and checked four engines every week to see which answers moved.</p>
                <ol className="steps">
                  <li><b>Map the question tree.</b> Three layers: category searches (&quot;local listings management&quot;, &quot;best review management tools&quot;), competitor alternatives (Yext, Birdeye, BrightLocal, Moz Local, SOCi, Widewail, Kenect, Scorpion, Customer Lobby, RepuGen) and industry long tail (healthcare, automotive, franchise, home services, retail chains).</li>
                  <li><b>Publish answer-first comparison content.</b> Listicles, alternatives guides and how-to explainers, each opening with a direct answer and a clear &quot;best for&quot; line per platform, published on third-party platforms that AI engines already cite.</li>
                  <li><b>One accurate product story.</b> The same positioning everywhere: agencies and multi-location brands, white-label controls, bulk listing updates, review management, and the Sydekick AI agent. {CONFIRM_PRICING}<Flag note={CONFIRM_PRICING_NOTE}/></li>
                  <li><b>Go deep on industries.</b> From October the focus moved to long-tail industry searches, where buyers are specific and incumbents are thin. The reports from 21 October onward hold 50 of the 95 answers.</li>
                  <li><b>Measure weekly, double down.</b> Weekly captures across Google AI Overviews, AI Mode, ChatGPT and Perplexity. Searches that started naming Synup got more supporting content; searches that did not got a new angle.</li>
                </ol>
              </div>
            </section>

            <section id="wins" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">11</span><h2>Which buyer searches did Synup win?</h2></div>
              <div className="body">
                <p className="answerfirst">Synup&apos;s strongest wins came where buyers are specific. Google AI Overviews named Synup first for urgent care review tools and for clinic listings software. AI Mode named it first for car dealer groups, truck dealers and pawn shop chains.</p>
              </div>
              <div className="groups">
                <div className="grp"><h3>Healthcare <span>10 answers, 2 first</span></h3><p>Urgent care chains (1st), multi-location clinics GBP software (1st), healthcare listings software (2nd, twice), ENT and allergy practices (2nd), doctor profile tools (3rd), veterinary clinics, RepuGen alternatives.</p></div>
                <div className="grp"><h3>Automotive <span>11 answers, 4 first</span></h3><p>Car dealer groups (1st on AI Mode, 2nd on AI Overviews), truck dealers (1st on AI Mode, 2nd on AI Overviews), Widewail alternatives (1st on AI Overviews), car wash (1st), DealerRater sync tools (3rd), auto franchises (2nd), Kenect alternatives.</p></div>
                <div className="grp"><h3>Franchise <span>18 answers, 8 first</span></h3><p>Franchise listings management, white-label platforms for franchisors, tax preparation franchises (twice), home inspection, Scorpion alternatives for home service franchises, concrete coating, NiceJob alternatives: all first in at least one engine.</p></div>
                <div className="grp"><h3>Competitor alternatives <span>12 answers, 6 first</span></h3><p>Yext alternatives first on Google AI Overviews, ChatGPT and Perplexity. Birdeye alternatives first on AI Mode.</p></div>
                <div className="grp"><h3>Multi-location verticals <span>11 answers, 6 first</span></h3><p>Hotels, laundromats, pawn shops, dollar stores and rent-to-own stores: first in each.</p></div>
                <div className="grp"><h3>Category searches <span>28 answers, 10 first</span></h3><p>&quot;Local listings management&quot; and &quot;best local listing management tools&quot; ranked #1 on ChatGPT. &quot;Best local listings management software&quot; named first on Perplexity.</p></div>
              </div>
            </section>

            <section id="open" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">12</span><h2>What is still open?</h2></div>
              <div className="body">
                <ul>
                  <li>Broad category searches are still contested. For &quot;Top Local SEO Tools&quot;, ChatGPT lists Synup fifth.</li>
                  <li>Perplexity coverage comes from the August captures. Later reports focused on Google, so Perplexity needs a fresh run.</li>
                  <li>Nakama Growth is adding a fixed weekly prompt set, run from a US location, so each search is tracked the same way every week.</li>
                </ul>
                <h3>Takeaways</h3>
                <ul>
                  <li>AI shortlists reward a clear one-line label. A label close to &quot;best for agencies and multi-location brands&quot; showed up on all four engines.</li>
                  <li>Specific searches are winnable fast. Industry searches produced most of the firsts.</li>
                  <li>AI answers repeat what their sources agree on. By late November, an AI Overview quoted Synup&apos;s current pricing correctly.</li>
                </ul>
              </div>
            </section>

            <section id="faq" className="sy-rv">
              <div className="blk is-dark sh"><span className="num">13</span><h2>FAQ</h2></div>
              <div className="faq">
                {FAQ.map((item, i) => (
                  <details key={item.q} open={i === 0}>
                    <summary>
                      <h3>{item.q}{item.confirm ? <Flag/> : null}</h3>
                      <i aria-hidden="true">+</i>
                    </summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="cta" id="cta">
          <div className="ctab sy-rv">
            <div>
              <h2>Want your product in the AI shortlist?</h2>
              <p>Nakama Growth shows you which AI answers name your competitors today, and what it takes to get your product named next.</p>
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
