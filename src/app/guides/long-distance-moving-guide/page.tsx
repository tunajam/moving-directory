import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'Long Distance Moving Guide: Everything You Need to Know';
const description = 'Complete guide to long-distance and interstate moving — timelines, cost breakdowns, FMCSA regulations, packing strategies, and how to avoid common pitfalls.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'How long does a long-distance move take?', a: 'Delivery windows vary by distance. Moves under 500 miles typically take 2–5 days. Cross-country moves (2,000+ miles) take 7–21 days. Your mover is legally required to give you a delivery window in writing.' },
  { q: 'Do I need to be present at pickup and delivery?', a: 'You or an authorized representative must be present at both pickup and delivery to sign inventory sheets, note any damage, and direct placement of items. If you can\'t be there, you can sign a power of attorney authorizing someone else.' },
  { q: 'Can movers cross state lines without a license?', a: 'No. Interstate movers must be registered with FMCSA and have an active USDOT number. Operating without one is a federal violation. Always verify at safer.fmcsa.dot.gov before booking.' },
  { q: 'What happens if my stuff arrives damaged?', a: 'File a claim with your mover within 9 months of delivery (federal requirement). Document damage with photos immediately. The mover has 30 days to acknowledge and 120 days to resolve. If they have Full Value Protection, they must repair, replace, or compensate at current market value.' },
  { q: 'Should I tip long-distance movers?', a: 'Tipping is customary but not required. Standard is $5–$10 per mover per hour for local moves, or $20–$50 per mover for a long-distance move. Tip the loading and unloading crews separately since they\'re often different people.' },
];

export default function LongDistanceMovingGuide() {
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
          <p className="text-white/60 mt-2 text-sm">March 2026 · 16 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          Long-distance moves are a completely different animal from local ones. Different pricing models, different regulations, different timelines, different risks. This guide covers everything you need to plan, budget, and execute a move of 500+ miles without losing your mind (or your stuff).
        </p>

        <h2>Long-Distance vs. Local: Key Differences</h2>
        <p>
          Understanding these differences upfront prevents the most common long-distance moving mistakes:
        </p>
        <ul>
          <li><strong>Pricing:</strong> Local moves charge by the hour. Long-distance moves charge by weight and distance. A heavier load costs more regardless of how fast the crew works.</li>
          <li><strong>Regulation:</strong> Interstate moves fall under federal FMCSA rules. Local moves are regulated by individual states. The federal protections are actually stronger.</li>
          <li><strong>Delivery window:</strong> Local moves happen same-day. Long-distance deliveries can take 1–21 days after pickup, and your mover will give you a window, not an exact date.</li>
          <li><strong>Insurance:</strong> Federal law requires interstate movers to offer two levels of liability coverage. Local movers have varying state requirements.</li>
          <li><strong>Crew:</strong> The people who load your truck are almost never the ones who unload it. Your stuff may also be transferred between trucks at a warehouse.</li>
        </ul>

        <h2>Planning Timeline: 12 Weeks Out</h2>

        <h3>12–10 Weeks Before</h3>
        <ul>
          <li>Research interstate movers — verify USDOT numbers at <strong>safer.fmcsa.dot.gov</strong></li>
          <li>Get at least 3 <Link href="/guides/how-to-choose-moving-company" className="text-accent hover:underline">binding or binding not-to-exceed estimates</Link></li>
          <li>Request in-home or video surveys (never accept a phone-only estimate for long-distance)</li>
          <li>Start a detailed inventory of everything you own</li>
          <li>Begin decluttering — every pound you don&apos;t move saves money. Check our <Link href="/guides/how-much-does-moving-cost" className="text-accent hover:underline">moving cost guide</Link> for per-pound pricing.</li>
        </ul>

        <h3>8–6 Weeks Before</h3>
        <ul>
          <li>Book your mover and get everything in writing: pickup date, delivery window, price, insurance</li>
          <li>File USPS change of address (do this early — forwarding takes 7–10 days to kick in)</li>
          <li>Notify banks, credit cards, insurance, subscriptions, employer of address change</li>
          <li>Research your new state&apos;s requirements: driver&apos;s license transfer, vehicle registration, voter registration</li>
          <li>Start packing non-essential rooms. Follow our <Link href="/guides/packing-tips-for-moving" className="text-accent hover:underline">packing guide</Link> for pro techniques.</li>
          <li>Get copies of medical, dental, and school records</li>
        </ul>

        <h3>4–2 Weeks Before</h3>
        <ul>
          <li>Schedule utility disconnection at old address and connection at new (overlap by 1 day each)</li>
          <li>Confirm all details with your mover: dates, addresses, contact numbers, special items</li>
          <li>Separate items movers won&apos;t transport: hazardous materials, perishables, plants (some states prohibit plant imports), medications, important documents, jewelry</li>
          <li>Plan your own travel: flights, hotels, pet transport, vehicle shipping if needed</li>
          <li>Arrange parking and elevator access at both locations</li>
        </ul>

        <h3>1 Week Before</h3>
        <ul>
          <li>Pack an essentials suitcase: clothes for a week, toiletries, medications, chargers, important documents, laptop</li>
          <li>Photograph all valuable items and electronics setups</li>
          <li>Drain and disconnect appliances (24+ hours for refrigerators)</li>
          <li>Confirm travel arrangements</li>
          <li>Prep cash for mover tips</li>
        </ul>

        <AdSlot position="mid" className="my-8" />

        <h2>Interstate Moving Regulations You Should Know</h2>
        <p>
          The FMCSA (Federal Motor Carrier Safety Administration) regulates all interstate moves. These aren&apos;t guidelines — they&apos;re federal law:
        </p>
        <ul>
          <li><strong>Your Rights and Responsibilities booklet:</strong> Your mover must give you this document before the move. If they don&apos;t, that&apos;s a violation.</li>
          <li><strong>Written estimate required:</strong> Movers must provide a written estimate before loading. No verbal-only quotes.</li>
          <li><strong>Binding estimate protections:</strong> If you have a binding estimate, you cannot be charged more than the quoted price at delivery (unless you added items).</li>
          <li><strong>Non-binding estimate limits:</strong> At delivery, you can&apos;t be required to pay more than 110% of the non-binding estimate. The remainder is billed within 30 days.</li>
          <li><strong>Delivery spread:</strong> Movers must provide a delivery date or spread of dates in writing. If they miss the window, you may be entitled to delay claims.</li>
          <li><strong>Hostage load protection:</strong> A mover cannot hold your belongings hostage over a billing dispute if you pay the amount on the written estimate. File a complaint with FMCSA if this happens.</li>
          <li><strong>Claims process:</strong> You have 9 months to file a claim. The mover has 30 days to acknowledge and 120 days to offer a settlement.</li>
        </ul>

        <h2>Cost Breakdown by Distance</h2>
        <p>
          Long-distance moves are priced by weight × distance. Here&apos;s a realistic range for a 3-bedroom home (~7,000 lbs):
        </p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Distance</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Example Route</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Cost Range</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Delivery Window</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-200 px-4 py-2">500 miles</td><td className="border border-gray-200 px-4 py-2">Atlanta → Nashville</td><td className="border border-gray-200 px-4 py-2">$3,500–$6,000</td><td className="border border-gray-200 px-4 py-2">2–5 days</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">1,000 miles</td><td className="border border-gray-200 px-4 py-2">Chicago → Dallas</td><td className="border border-gray-200 px-4 py-2">$5,000–$8,500</td><td className="border border-gray-200 px-4 py-2">4–10 days</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">1,500 miles</td><td className="border border-gray-200 px-4 py-2">NYC → Miami</td><td className="border border-gray-200 px-4 py-2">$6,000–$10,000</td><td className="border border-gray-200 px-4 py-2">7–14 days</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">2,500+ miles</td><td className="border border-gray-200 px-4 py-2">NYC → LA</td><td className="border border-gray-200 px-4 py-2">$8,000–$14,000</td><td className="border border-gray-200 px-4 py-2">10–21 days</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          For a detailed breakdown of all moving costs including hidden fees, see our <Link href="/guides/how-much-does-moving-cost" className="text-accent hover:underline">complete cost guide</Link>.
        </p>

        <h2>Packing for a Long-Distance Move</h2>
        <p>
          Long-distance packing demands more care than local moves because your stuff endures days of transit, handling, and potential warehouse transfers. Key differences:
        </p>
        <ul>
          <li><strong>Double-box fragile items.</strong> Place the wrapped item in a box, then that box inside a larger box with padding between them.</li>
          <li><strong>Reinforce every box.</strong> Tape the bottom with an H-pattern (across the seam + perpendicular strips). Boxes go through a lot more handling.</li>
          <li><strong>Create a detailed inventory.</strong> Number every box. Log contents. Photograph high-value items. This is your evidence if something goes missing.</li>
          <li><strong>Mark boxes going to storage vs. new home</strong> if you&apos;re splitting the load.</li>
          <li><strong>Keep essentials with you.</strong> Anything you need in the 1–3 weeks between pickup and delivery goes in your car or suitcase, not on the truck.</li>
        </ul>
        <p>
          Read our full <Link href="/guides/packing-tips-for-moving" className="text-accent hover:underline">packing tips guide</Link> for room-by-room instructions.
        </p>

        <h2>Choosing Between Moving Options</h2>
        <h3>Full-Service Movers</h3>
        <p>
          A company handles everything: packing, loading, driving, unloading. Most expensive but least effort. Best for large homes and families.
        </p>

        <h3>Portable Moving Containers (PODS, etc.)</h3>
        <p>
          A container is dropped at your house. You pack and load it. The company drives it. Typically 20–40% cheaper than full-service. Good middle ground if you have help loading.
        </p>

        <h3>Freight/LTL Shipping</h3>
        <p>
          You palletize your stuff and a freight carrier transports it. Cheapest option for small loads. Not practical for full households but great for a few large items or a studio apartment.
        </p>

        <h3>Driving Yourself (Truck Rental)</h3>
        <p>
          Cheapest option. You rent a truck, load it, drive it, unload it. Factor in gas ($400–$800 for a cross-country haul), lodging, food, and the sheer physical toll. Works for small moves and people with flexible schedules.
        </p>

        <h2>What to Do If Things Go Wrong</h2>
        <ul>
          <li><strong>Stuff arrives damaged:</strong> Document with photos immediately. Note damage on the delivery inventory before signing. File a claim within 9 months.</li>
          <li><strong>Delivery is late:</strong> Check your contract for delay compensation provisions. Contact the mover&apos;s customer service in writing. File a complaint with FMCSA if they&apos;re unresponsive.</li>
          <li><strong>Mover holds stuff hostage:</strong> Pay the estimated amount (they must release at that price). File complaints with FMCSA, state attorney general, and BBB. This is a federal violation.</li>
          <li><strong>Items are missing:</strong> Note it on the inventory sheet at delivery. File a claim. Check your homeowner&apos;s or renter&apos;s insurance — it may cover theft during transit.</li>
        </ul>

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
          <h2 className="text-xl font-bold text-primary mb-2">Find Long-Distance Movers</h2>
          <p className="text-gray-600 mb-4">
            Compare FMCSA-licensed {config.industry.companyNounPlural} for your interstate move.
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
