import ArticlePage, {generateMetadata as articleMetadata} from "../[slug]/page";
import {Ga4RegexCopy} from "../track-ai-referral-traffic-ga4-copy";

const params = Promise.resolve({slug: "track-ai-referral-traffic-ga4"});

export function generateMetadata() {
  return articleMetadata({params});
}

/** This slug only. The shared journal page stays untouched; the copy control mounts here. */
export default function TrackAiReferralTrafficGa4Page() {
  return (
    <>
      <ArticlePage params={params} />
      <Ga4RegexCopy />
    </>
  );
}
