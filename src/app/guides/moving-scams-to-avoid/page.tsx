import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'Moving Scams: 8 Red Flags and How to Protect Yourself';
const description = 'How to spot moving scams before you get burned — hostage loads, lowball estimates, fake reviews, missing licenses, and what to do if you\'re a victim.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'What is a hostage load moving scam?', a: 'A hostage load is when a mover loads your belongings, then demands a much higher price than quoted before they\'ll deliver. They hold your stuff in a warehouse until you pay. This is illegal under federal law for interstate moves — file a complaint with FMCSA immediately.' },
  { q: 'How can I tell if moving reviews are fake?', a: 'Look for: reviews posted in clusters on the same day, generic language that could apply to any company, all 5-star with no details, reviewer profiles with only one review, and identical phrasing across reviews. Check reviews on Google, Yelp, AND BBB — fake companies rarely maintain consistent profiles across all three.' },
  { q: 'What should I do if a mover is holding my stuff hostage?', a: 'First, pay the original estimated amount — they must release your stuff at that price by federal law. Document everything in writing. Then file complaints with FMCSA (1-888-368-7238), your state attorney general, and the BBB. If they refuse to release after you pay the estimate, call local police.' },
  { q: 'Is it safe to pay a deposit to a moving company?', a: 'Small deposits (under 20% or a flat booking fee of $100–$300) are common and usually fine. Red flags: demands for large cash deposits, requiring full payment upfront, or refusing credit card payment. Legitimate movers collect most payment at delivery.' },
  { q: 'How do I verify a moving company is legitimate?', a: 'Check their USDOT number at safer.fmcsa.dot.gov (required for interstate moves). Verify state licensing for local moves. Confirm a real physical address (not a P.O. box). Read reviews across multiple platforms. Ask for proof of insurance. A legitimate company will have all of this readily available.' },
];

export default function MovingScamsToAvoid() {
  return (
    <>
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqData.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      })}} />

      <section className="bg-primary text-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-accent text-sm font-medium mb-2">
            <Link href="/guides" className="hover:underline">← Guides</Link>
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">{title}</h1>
          <p className="text-white/60 mt-2 text-sm">March 2026 · 12 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          Every year, FMCSA receives thousands of complaints about fraudulent movers. The American Moving and Storage Association estimates that 3,000+ rogue operators are active at any given time. These aren&apos;t companies that do a mediocre job — they&apos;re operations designed to take your money and your leverage. Here are the 8 biggest red flags and how to protect yourself.
        </p>

        <h2>Red Flag #1: The Lowball Estimate</h2>
        <p>
          The most common scam starts with a quote that&apos;s significantly cheaper than everyone else. The bait: a phone-only estimate (no in-home survey) that comes in 30–50% below other quotes. The switch: on moving day or at delivery, the price doubles or triples.
        </p>
        <p><strong>How it works:</strong></p>
        <ul>
          <li>They give a non-binding estimate over the phone without seeing your stuff</li>
          <li>On moving day, they claim your load is heavier than expected</li>
          <li>Once your stuff is on the truck, they demand a much higher price</li>
          <li>You&apos;re in a bind — your old place needs to be vacated and your stuff is already loaded</li>
        </ul>
        <p><strong>Protection:</strong> Always get a <Link href="/guides/how-to-choose-moving-company" className="text-accent hover:underline">binding or binding not-to-exceed estimate</Link> based on an in-home or video survey. If a quote seems too good to be true, it is.</p>

        <h2>Red Flag #2: Hostage Loads</h2>
        <p>
          This is the most devastating scam. The mover loads your belongings, drives away, then calls demanding thousands more than quoted. Your stuff sits in a warehouse until you pay. Some victims have waited months or never recovered their belongings.
        </p>
        <p><strong>How it works:</strong></p>
        <ul>
          <li>Mover loads everything and drives to a warehouse (not your new home)</li>
          <li>They call with a new price — often 2–4x the original quote</li>
          <li>They claim additional weight, stairs, distance, or &quot;shuttle fees&quot;</li>
          <li>If you refuse to pay, they charge daily storage fees while your stuff sits</li>
        </ul>
        <p><strong>Protection:</strong> By federal law, if you pay the amount on your original written estimate, the mover must release your goods. Call FMCSA at 1-888-368-7238 immediately. File a police report. Document everything in writing.</p>

        <h2>Red Flag #3: No USDOT Number</h2>
        <p>
          Any company performing interstate moves must have a USDOT number and active operating authority. No number = not legal. Companies without one have zero accountability — there&apos;s no authority to complain to, no insurance requirement, no rules they follow.
        </p>
        <p><strong>Protection:</strong> Before booking, ask for their USDOT number and search it at <strong>safer.fmcsa.dot.gov</strong>. Verify: active authority, insurance on file, and complaint history. For local moves, check your state&apos;s equivalent licensing database.</p>

        <h2>Red Flag #4: Large Cash Deposits</h2>
        <p>
          Legitimate movers may charge a small booking deposit ($100–$300) and accept credit cards. Scam operations demand large cash deposits — sometimes 30–50% upfront — because cash is untraceable and non-refundable.
        </p>
        <p><strong>Warning signs:</strong></p>
        <ul>
          <li>Deposit exceeds 20% of the total estimate</li>
          <li>They insist on cash or money order only</li>
          <li>They won&apos;t accept credit card payment</li>
          <li>No refund policy in writing</li>
        </ul>
        <p><strong>Protection:</strong> Pay by credit card whenever possible — you have chargeback rights. Never pay more than a small booking fee upfront. The bulk of payment should happen at delivery.</p>

        <AdSlot position="top" className="my-8" />

        <h2>Red Flag #5: Blank or Vague Contracts</h2>
        <p>
          If the paperwork has blank spaces, missing dates, no addresses, or vague language about pricing, it&apos;s designed to be filled in later — to the mover&apos;s advantage.
        </p>
        <p><strong>What a legitimate contract includes:</strong></p>
        <ul>
          <li>Company name, USDOT number, physical address, phone number</li>
          <li>Pickup and delivery addresses</li>
          <li>Pickup date and delivery window</li>
          <li>Binding estimate amount or rate structure</li>
          <li>Liability/insurance coverage selected</li>
          <li>Itemized list of services and charges</li>
          <li>Claims process information</li>
        </ul>
        <p><strong>Protection:</strong> Read every document before signing. If anything is blank, don&apos;t sign. Keep copies of everything.</p>

        <h2>Red Flag #6: Fake or Bought Reviews</h2>
        <p>
          Scam movers invest heavily in fake reviews to appear legitimate. A Google listing with 200 five-star reviews can be completely manufactured.
        </p>
        <p><strong>Spotting fake reviews:</strong></p>
        <ul>
          <li>Clusters of reviews posted on the same day or week</li>
          <li>All 5-star, no 3 or 4-star reviews (real companies have some)</li>
          <li>Generic language: &quot;Great service, will use again!&quot; with no specific details</li>
          <li>Reviewer profiles that only have one review (created just for this)</li>
          <li>Identical phrasing across multiple reviews</li>
          <li>Only reviews on one platform — legit companies have reviews on Google, Yelp, BBB, etc.</li>
        </ul>
        <p><strong>Protection:</strong> Check reviews on multiple platforms. Read the negative reviews — that&apos;s where the real stories are. Search the company name + &quot;scam&quot; or &quot;complaints.&quot;</p>

        <h2>Red Flag #7: Name Changes and Rebranding</h2>
        <p>
          Rogue movers accumulate complaints and bad reviews, then dissolve the company and reopen under a new name. Same people, same truck, same scam — fresh search results.
        </p>
        <p><strong>Warning signs:</strong></p>
        <ul>
          <li>Company has very few reviews despite claiming years of experience</li>
          <li>Their USDOT number is very recently issued</li>
          <li>Truck branding doesn&apos;t match the company name</li>
          <li>Searching the owner&apos;s name reveals past companies with complaints</li>
        </ul>
        <p><strong>Protection:</strong> Check the USDOT issue date. Look up the physical address — has another moving company operated from there? Search the phone number in quotes on Google.</p>

        <h2>Red Flag #8: No Physical Address or Unmarked Trucks</h2>
        <p>
          Legitimate moving companies have a real office or warehouse. You should be able to find their address on Google Maps and see a building with their branding. Their trucks should be clearly marked with the company name and USDOT number (required by law for interstate carriers).
        </p>
        <p><strong>Warning signs:</strong></p>
        <ul>
          <li>Mailing address is a P.O. box or UPS store</li>
          <li>Google Maps shows a residential address or empty lot</li>
          <li>Trucks are plain, unmarked rentals</li>
          <li>No USDOT number displayed on the truck</li>
          <li>Movers show up in personal vehicles</li>
        </ul>

        <h2>What to Do If You&apos;ve Been Scammed</h2>
        <ol>
          <li><strong>Document everything.</strong> Save contracts, receipts, text messages, emails, photos of the truck (get the plate number and any markings).</li>
          <li><strong>File with FMCSA.</strong> Call 1-888-368-7238 or file at nccdb.fmcsa.dot.gov. This is the federal regulator for interstate moves.</li>
          <li><strong>File a police report.</strong> Especially for hostage loads or theft. Get a report number.</li>
          <li><strong>Contact your state attorney general.</strong> They handle consumer protection and can investigate.</li>
          <li><strong>File with the BBB.</strong> This creates a public record and pressures the company to resolve.</li>
          <li><strong>Dispute credit card charges.</strong> If you paid by card, file a chargeback with your bank.</li>
          <li><strong>Leave honest reviews.</strong> Warn others on Google, Yelp, and moving-specific review sites.</li>
        </ol>

        <h2>The Verification Checklist</h2>
        <p>Before handing your belongings to any moving company, confirm:</p>
        <div className="not-prose bg-primary/5 border border-primary/10 rounded-xl p-6 text-sm">
          <ul className="space-y-2 list-disc pl-5">
            <li>✅ USDOT number verified at safer.fmcsa.dot.gov (interstate) or state licensing board (local)</li>
            <li>✅ Active insurance on file</li>
            <li>✅ Real physical address (confirmed on Google Maps)</li>
            <li>✅ Reviews on multiple platforms (Google + at least one other)</li>
            <li>✅ In-home or video survey completed before quoting</li>
            <li>✅ Binding or binding not-to-exceed written estimate</li>
            <li>✅ Complete, signed contract with no blank fields</li>
            <li>✅ Credit card payment accepted</li>
            <li>✅ &quot;Your Rights and Responsibilities&quot; booklet provided (interstate)</li>
          </ul>
        </div>
        <p>
          For the full guide on evaluating movers, read our <Link href="/guides/how-to-choose-moving-company" className="text-accent hover:underline">how to choose a moving company</Link> guide. And before you start packing, check our <Link href="/guides/moving-checklist" className="text-accent hover:underline">complete moving checklist</Link>.
        </p>

        <h2>Frequently Asked Questions</h2>
        {faqData.map((faq, i) => (
          <div key={i}>
            <h3>{faq.q}</h3>
            <p>{faq.a}</p>
          </div>
        ))}
      </article>

      <AdSlot position="sidebar" className="max-w-3xl mx-auto px-4 mb-8" />

      <section className="max-w-3xl mx-auto px-4 pb-12">
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-primary mb-2">Find Verified, Licensed Movers</h2>
          <p className="text-gray-600 mb-4">
            Compare {config.industry.companyNounPlural} with verified USDOT numbers and real reviews.
          </p>
          <Link
            href="/"
            className="inline-block bg-accent text-primary font-semibold px-6 py-3 rounded-lg hover:bg-accent-dark transition-colors"
          >
            Compare Movers Now →
          </Link>
        </div>
      </section>
    </>
  );
}
