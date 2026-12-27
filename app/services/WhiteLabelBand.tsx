import Link from 'next/link';
import './wl-band.css';

// from nakama-icon-dark.svg, id "gate". Do not edit or redraw.
const GATE = 'M9 57V30A23 23 0 0 1 55 30V57H42V30A10 10 0 0 0 22 30V57Z';
const SUB_TAIL = ' in the space between you and your client. You stay their point of contact.';

// Final copy: Totonoe and Hibiku. Line 2 of the headline is fixed in the markup.
const BANDS = {
 geo: {line1: 'Sell GEO under your name.', sub: 'We run the GEO, AEO and YouTube work' + SUB_TAIL},
 aeo: {line1: 'Sell AEO under your name.', sub: 'We run the AEO, GEO and YouTube work' + SUB_TAIL},
 content: {line1: 'Sell answer-first content under your name.', sub: 'We write the articles and guides, and run the GEO and AEO work,' + SUB_TAIL},
 reddit: {line1: 'Run Reddit for your clients, under your name.', sub: 'We run the Reddit and Quora work' + SUB_TAIL},
} as const;

export function WhiteLabelBand({page}: {page: keyof typeof BANDS}) {
 const {line1, sub} = BANDS[page];
 return (
  <section className="svc-wl-s" aria-labelledby="svc-wl-h">
   <div className="svc-wl-wrap">
    <div className="svc-wl">
     <div className="svc-wl-copy">
      <p className="svc-wl-kicker">For agencies</p>
      <h2 className="svc-wl-h" id="svc-wl-h"><span>{line1}</span> <span>We do the work behind it.</span></h2>
      <p className="svc-wl-sub">{sub}</p>
      {page === 'geo' && <p className="svc-wl-sub">Before you pick a delivery partner, see <Link href="/journal/white-label-geo-partner-guide">how agencies vet a white-label GEO partner</Link>.</p>}
      <ul className="svc-wl-chips" aria-label="White-label terms">
       <li>Unbranded delivery</li>
       <li>Non-solicit on request</li>
       <li>No minimum spend</li>
      </ul>
      <Link className="svc-wl-link" href="/white-label">
       See how white-label works <span className="ar" aria-hidden="true">→</span>
      </Link>
     </div>
     <div className="svc-wl-art" aria-hidden="true">
      <div className="svc-wl-stage">
       <svg className="svc-wl-gate" viewBox="8 6 48 52" focusable="false"><path d={GATE}/><circle cx="32" cy="30" r="5.6"/></svg>
       <div className="svc-wl-sheet">
        <div className="svc-wl-head"><span className="svc-wl-logo">Your logo</span><span className="svc-wl-by">Prepared by<br/>Your Agency</span></div>
        <div className="svc-wl-bars"><i/><i/><i/><i/></div>
        <div className="svc-wl-foot">AI visibility, monthly</div>
       </div>
      </div>
     </div>
    </div>
   </div>
  </section>
 );
}
