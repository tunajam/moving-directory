import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'How Much Does Hiring Movers Cost in 2026?';
const description = 'Detailed breakdown of moving costs in 2026 — local vs long-distance pricing, costs by home size, hidden fees, and how to save money on your move.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'How much does a local move cost on average?', a: 'A local move (under 50 miles) for a 2-bedroom home typically costs $800–$2,500 in 2026. Costs vary by metro area — expect $1,200–$3,000+ in expensive cities like San Francisco or New York.' },
  { q: 'How much does a long-distance move cost?', a: 'Interstate moves average $3,500–$7,500 for a 2–3 bedroom home. Costs depend on distance, weight, and season. A cross-country move (2,000+ miles) can easily exceed $8,000–$12,000.' },
  { q: 'What hidden fees do movers charge?', a: 'Common hidden fees include stair carries ($50–$100 per flight), long carry fees if the truck can\'t park close ($75–$200), elevator fees, bulky item surcharges ($50–$300 per item for pianos, safes, etc.), and fuel surcharges (5–15% of total).' },
  { q: 'Is it cheaper to move during the week?', a: 'Yes. Moving mid-week (Tuesday–Thursday) and mid-month is typically 10–20% cheaper than weekends or month-end. Winter moves (November–February) can save 20–30% compared to peak summer.' },
  { q: 'How can I reduce my moving costs?', a: 'Declutter aggressively before the move, pack yourself instead of paying for full-service packing, move during off-peak times, get at least 3 binding estimates, and ask about discounts for military, seniors, or flexible dates.' },
];

export default function HowMuchDoesMovingCost() {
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
          <p className="text-white/60 mt-2 text-sm">March 2026 · 14 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          &quot;How much will movers cost?&quot; is the first question everyone asks — and the hardest to answer without context. Moving costs depend on distance, home size, time of year, and dozens of smaller factors that add up fast. This guide breaks down real numbers so you can budget accurately and avoid surprises on moving day.
        </p>

        <h2>Local Moving Costs (Under 50 Miles)</h2>
        <p>
          Local moves are priced by the hour. Most companies charge per mover per hour, with a minimum of 2–3 hours. Here&apos;s what to expect in 2026:
        </p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Home Size</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Movers Needed</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Hours</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Estimated Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-200 px-4 py-2">Studio / 1-Bedroom</td><td className="border border-gray-200 px-4 py-2">2 movers</td><td className="border border-gray-200 px-4 py-2">3–5 hours</td><td className="border border-gray-200 px-4 py-2">$400–$1,200</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">2-Bedroom</td><td className="border border-gray-200 px-4 py-2">3 movers</td><td className="border border-gray-200 px-4 py-2">4–7 hours</td><td className="border border-gray-200 px-4 py-2">$800–$2,500</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">3-Bedroom</td><td className="border border-gray-200 px-4 py-2">4 movers</td><td className="border border-gray-200 px-4 py-2">6–10 hours</td><td className="border border-gray-200 px-4 py-2">$1,200–$3,800</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">4-Bedroom+</td><td className="border border-gray-200 px-4 py-2">4–5 movers</td><td className="border border-gray-200 px-4 py-2">8–12 hours</td><td className="border border-gray-200 px-4 py-2">$2,000–$5,500</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Hourly rates in 2026 range from <strong>$100–$200 per hour</strong> for a crew of 2, depending on your city. Major metros like NYC, LA, and Chicago trend toward the higher end; smaller cities and rural areas are more affordable.
        </p>

        <h2>Long-Distance Moving Costs (50+ Miles)</h2>
        <p>
          Long-distance and interstate moves are priced by <strong>weight and distance</strong>, not hours. This is why getting an in-home or video estimate is critical — the weight of your stuff is the biggest cost driver.
        </p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Home Size</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Approx. Weight</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">500 Miles</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">1,000 Miles</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">2,000+ Miles</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-200 px-4 py-2">1-Bedroom</td><td className="border border-gray-200 px-4 py-2">2,000–3,000 lbs</td><td className="border border-gray-200 px-4 py-2">$1,500–$3,000</td><td className="border border-gray-200 px-4 py-2">$2,000–$4,000</td><td className="border border-gray-200 px-4 py-2">$2,500–$5,500</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">2–3 Bedroom</td><td className="border border-gray-200 px-4 py-2">5,000–8,000 lbs</td><td className="border border-gray-200 px-4 py-2">$3,000–$5,500</td><td className="border border-gray-200 px-4 py-2">$4,000–$7,500</td><td className="border border-gray-200 px-4 py-2">$5,500–$10,000</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">4-Bedroom+</td><td className="border border-gray-200 px-4 py-2">8,000–14,000 lbs</td><td className="border border-gray-200 px-4 py-2">$5,000–$8,000</td><td className="border border-gray-200 px-4 py-2">$7,000–$11,000</td><td className="border border-gray-200 px-4 py-2">$9,000–$15,000+</td></tr>
            </tbody>
          </table>
        </div>

        <h2>What&apos;s Included in a Moving Quote?</h2>
        <p>
          A standard moving quote should cover loading, transport, and unloading. But many costs sneak in as extras. Before you sign, make sure you know whether these are included or billed separately:
        </p>
        <ul>
          <li><strong>Packing and unpacking</strong> — Full-service packing adds $300–$1,000+ for a 2–3 bedroom home</li>
          <li><strong>Packing materials</strong> — Boxes, tape, bubble wrap: $100–$400 if the movers provide them</li>
          <li><strong>Disassembly/reassembly</strong> — Beds, desks, shelving: sometimes included, sometimes $150–$300</li>
          <li><strong>Appliance servicing</strong> — Disconnecting/reconnecting washers, dryers, gas appliances: $100–$250</li>
          <li><strong>Storage</strong> — If there&apos;s a gap between move-out and move-in: $100–$300/month for a vault</li>
        </ul>

        <h2>Hidden Fees That Catch People Off Guard</h2>
        <p>
          These are the charges that turn a reasonable quote into a budget-busting bill:
        </p>
        <ul>
          <li><strong>Stair fees:</strong> $50–$100 per flight, per trip. A third-floor walkup with 80 boxes? That adds up fast.</li>
          <li><strong>Long carry fees:</strong> If the truck can&apos;t park within 75 feet of your door, expect $75–$200.</li>
          <li><strong>Elevator fees:</strong> $75–$150 per move (loading and unloading).</li>
          <li><strong>Shuttle fees:</strong> If a full-size truck can&apos;t access your street, they&apos;ll use a smaller shuttle vehicle: $200–$500.</li>
          <li><strong>Bulky item surcharges:</strong> Pianos ($150–$1,000), hot tubs ($300–$800), safes, pool tables.</li>
          <li><strong>Fuel surcharges:</strong> 5–15% of the total move cost, especially for long-distance.</li>
          <li><strong>Cancellation fees:</strong> Some companies charge $100–$500 for late cancellations (under 48–72 hours).</li>
          <li><strong>Weekend/holiday premiums:</strong> 10–25% surcharge for Saturday moves or peak dates.</li>
        </ul>

        <AdSlot position="top" className="my-8" />

        <h2>DIY vs. Hiring Movers: Real Cost Comparison</h2>
        <p>
          Renting a truck and doing it yourself sounds cheaper — and it often is. But the gap is smaller than most people think once you add up all the costs:
        </p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Cost Factor</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">DIY (Truck Rental)</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Full-Service Movers</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-200 px-4 py-2">Truck / Transport</td><td className="border border-gray-200 px-4 py-2">$300–$3,000</td><td className="border border-gray-200 px-4 py-2">Included</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">Gas</td><td className="border border-gray-200 px-4 py-2">$100–$600</td><td className="border border-gray-200 px-4 py-2">Included (or fuel surcharge)</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">Insurance</td><td className="border border-gray-200 px-4 py-2">$50–$200</td><td className="border border-gray-200 px-4 py-2">$100–$400</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">Packing supplies</td><td className="border border-gray-200 px-4 py-2">$100–$300</td><td className="border border-gray-200 px-4 py-2">$100–$400 (or included)</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">Help (friends or hired labor)</td><td className="border border-gray-200 px-4 py-2">$0–$500</td><td className="border border-gray-200 px-4 py-2">Included</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">Your time</td><td className="border border-gray-200 px-4 py-2">1–3 days of hard work</td><td className="border border-gray-200 px-4 py-2">You supervise</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2 font-bold">Total (2BR, 500 mi)</td><td className="border border-gray-200 px-4 py-2 font-bold">$800–$2,500</td><td className="border border-gray-200 px-4 py-2 font-bold">$3,000–$5,500</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          The math: movers cost roughly 2x a DIY move, but you save days of physical labor, reduce injury risk, and get liability coverage. For local moves under 20 miles, DIY often makes sense. For long-distance or large homes, movers are usually worth it.
        </p>

        <h2>How to Save Money on Your Move</h2>
        <ol>
          <li><strong>Move off-peak.</strong> Mid-week, mid-month, October–April. This alone can save 20–30%.</li>
          <li><strong>Declutter ruthlessly.</strong> Every pound costs money on a long-distance move. Sell, donate, or trash anything you don&apos;t need.</li>
          <li><strong>Pack yourself.</strong> Full-service packing is convenient but expensive. Doing it yourself saves $300–$1,000+.</li>
          <li><strong>Get 3+ binding estimates.</strong> Not just for comparison — movers compete on price when they know you&apos;re shopping around. Read our <Link href="/guides/how-to-choose-moving-company" className="text-accent hover:underline">guide to choosing a mover</Link> for what to look for.</li>
          <li><strong>Ask about discounts.</strong> Military, senior, AAA, corporate relocation — many movers offer 5–15% off.</li>
          <li><strong>Use free boxes.</strong> Liquor stores, bookstores, and Facebook Marketplace are goldmines for free moving boxes.</li>
          <li><strong>Ship heavy small items.</strong> Books and records are heavy but small — shipping via USPS Media Mail can be cheaper than adding weight to your truck.</li>
        </ol>

        <h2>When to Splurge vs. When to Save</h2>
        <ul>
          <li><strong>Splurge on insurance.</strong> Full value protection costs $100–$400 and covers everything. <Link href="/guides/how-to-choose-moving-company" className="text-accent hover:underline">Released value is worthless.</Link></li>
          <li><strong>Splurge on specialty items.</strong> Pianos, antiques, and artwork need professional handling. This is not where you cut corners.</li>
          <li><strong>Save on packing.</strong> Most people can pack their own stuff. The exceptions: fragile items and items movers won&apos;t cover if you pack them yourself.</li>
          <li><strong>Save on supplies.</strong> Free boxes work just as well as new ones. Towels and clothes make great padding.</li>
        </ul>

        <h2>Cost Factors Most People Forget</h2>
        <p>
          Beyond the moving company bill, budget for these frequently-overlooked expenses:
        </p>
        <ul>
          <li><strong>Security deposits</strong> at the new place: first month + last month + security = potentially 3x rent</li>
          <li><strong>Utility setup fees:</strong> $50–$200 for new connections</li>
          <li><strong>Cleaning costs:</strong> $200–$500 for professional cleaning of old place (often required by lease)</li>
          <li><strong>New furniture/items:</strong> Things that fit the old place often don&apos;t fit the new one</li>
          <li><strong>Food and lodging:</strong> If traveling for a long-distance move, budget for hotels and meals</li>
          <li><strong>Tips for movers:</strong> $20–$50 per mover is standard for good service. Budget $100–$300 for the crew.</li>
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
          <h2 className="text-xl font-bold text-primary mb-2">Get Free Moving Quotes</h2>
          <p className="text-gray-600 mb-4">
            Compare licensed {config.industry.companyNounPlural} in your area and see real pricing.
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
