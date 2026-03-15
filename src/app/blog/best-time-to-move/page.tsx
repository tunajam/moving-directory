import { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/AdSlot';

export const metadata: Metadata = {
  title: 'Best Time of Year to Move (and Save Money) | MoverCompare',
  description:
    'Moving in winter or mid-week can save you 20–30% on moving costs. Here\'s when to move for the best prices, availability, and weather.',
  keywords:
    'best time to move, cheapest time to move, when to move, moving off season, cheapest month to move',
  alternates: {
    canonical: 'https://movercompare.com/blog/best-time-to-move',
  },
  openGraph: {
    title: 'Best Time of Year to Move (and Save Money)',
    description: 'When you move matters as much as who you hire. Here\'s how timing affects your cost.',
    type: 'article',
    url: 'https://movercompare.com/blog/best-time-to-move',
  },
};

const MONTHLY_COST = [
  { month: 'January', demand: 'Low', savings: '20–30%', notes: 'Cheapest month. Cold weather, but great availability.' },
  { month: 'February', demand: 'Low', savings: '20–30%', notes: 'Still off-peak. Short month means fewer moving days.' },
  { month: 'March', demand: 'Medium', savings: '10–15%', notes: 'Prices start climbing. Spring break can cause a small spike.' },
  { month: 'April', demand: 'Medium', savings: '5–10%', notes: 'Decent weather, moderate demand. Good sweet spot.' },
  { month: 'May', demand: 'High', savings: '0%', notes: 'Peak season begins. End of school year drives demand.' },
  { month: 'June', demand: 'Very High', savings: '−10–20%', notes: 'Most expensive month. Book 4–6 weeks ahead minimum.' },
  { month: 'July', demand: 'Very High', savings: '−10–20%', notes: 'Peak of peak. Prices highest, availability lowest.' },
  { month: 'August', demand: 'High', savings: '−5–15%', notes: 'College move-ins spike demand. Still expensive.' },
  { month: 'September', demand: 'Medium-High', savings: '0–5%', notes: 'Demand drops after Labor Day. Prices start to normalize.' },
  { month: 'October', demand: 'Medium', savings: '10–15%', notes: 'Great weather in most areas. Good balance of price and conditions.' },
  { month: 'November', demand: 'Low', savings: '15–25%', notes: 'Off-peak. Holidays can complicate scheduling.' },
  { month: 'December', demand: 'Low', savings: '20–30%', notes: 'Very cheap but holidays limit available moving days.' },
];

export default function BestTimeToMovePost() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Best Time of Year to Move (and Save Money)',
    description: 'Month-by-month guide to moving costs, demand levels, and savings by timing your move strategically.',
    datePublished: '2026-03-15',
    dateModified: '2026-03-15',
    author: { '@type': 'Organization', name: 'MoverCompare' },
    publisher: { '@type': 'Organization', name: 'MoverCompare', url: 'https://movercompare.com' },
    mainEntityOfPage: 'https://movercompare.com/blog/best-time-to-move',
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What is the cheapest month to move?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'January and December are the cheapest months to move, with savings of 20–30% compared to peak summer rates. Demand is lowest, availability is highest, and movers are eager for business.',
        },
      },
      {
        '@type': 'Question',
        name: 'What is the most expensive time to move?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'June and July are the most expensive months, with prices 10–20% higher than average. End-of-month weekends during summer are the absolute peak — the most expensive days of the year to hire movers.',
        },
      },
      {
        '@type': 'Question',
        name: 'What day of the week is cheapest to move?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Tuesday, Wednesday, and Thursday are the cheapest days. Weekend moves cost 10–20% more due to higher demand. Monday and Friday are slightly cheaper than weekends but pricier than mid-week.',
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-primary text-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-accent text-sm font-medium mb-2">
            <Link href="/blog" className="hover:underline">← Blog</Link>
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">
            Best Time of Year to Move (and Save Money)
          </h1>
          <p className="text-white/60 mt-2 text-sm">March 15, 2026 · 8 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <div className="bg-accent/10 border-l-4 border-accent rounded-r-lg p-5 mb-8 not-prose">
          <p className="text-primary font-semibold mb-1">Quick answer:</p>
          <p className="text-gray-700 m-0">
            Move in <strong>October–April</strong> to save <strong>15–30%</strong> compared to summer rates. Mid-week moves (Tue–Thu) save another <strong>10–20%</strong>. Mid-month is cheaper than end-of-month. The absolute cheapest combo: <strong>mid-week in January</strong>.
          </p>
        </div>

        <p>
          When you move matters almost as much as who you hire. The difference between a July weekend move and a January Tuesday move can be <strong>30–40% of your total cost</strong>. That&apos;s hundreds or thousands of dollars for the exact same service.
        </p>
        <p>
          Here&apos;s a month-by-month breakdown plus tactical tips for timing your move to save the most money.
        </p>

        <h2>Month-by-Month Moving Cost Guide</h2>

        <div className="overflow-x-auto not-prose mb-8">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-3 pr-3 font-semibold text-primary">Month</th>
                <th className="text-left py-3 pr-3 font-semibold text-primary">Demand</th>
                <th className="text-left py-3 pr-3 font-semibold text-primary">Savings vs Peak</th>
                <th className="text-left py-3 font-semibold text-primary">Notes</th>
              </tr>
            </thead>
            <tbody>
              {MONTHLY_COST.map((row) => (
                <tr key={row.month} className="border-b border-gray-200">
                  <td className="py-3 pr-3 font-medium text-primary">{row.month}</td>
                  <td className="py-3 pr-3 text-gray-700">{row.demand}</td>
                  <td className="py-3 pr-3 font-semibold text-accent-dark">{row.savings}</td>
                  <td className="py-3 text-gray-600">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          Negative savings means you&apos;re paying <em>more</em> than average. June and July are the worst months cost-wise — everyone wants to move when the kids are out of school.
        </p>

        <AdSlot position="sidebar" className="my-8 not-prose" />

        <h2>Why Summer Is So Expensive</h2>
        <p>
          Three things converge to make summer the worst time to move:
        </p>
        <ul>
          <li><strong>School calendars.</strong> Families with kids want to move between school years. This concentrates demand into May–August.</li>
          <li><strong>Lease cycles.</strong> Most leases end May 31 or August 31. End-of-month weekends in summer are the most expensive days of the entire year.</li>
          <li><strong>Weather.</strong> People prefer moving in warm, dry weather. Makes sense — but you pay a premium for the preference.</li>
        </ul>
        <p>
          The result: movers are booked solid, prices spike, and you have less negotiating power. During peak summer, you might need to book <strong>4–6 weeks in advance</strong> just to get a crew.
        </p>

        <h2>The Best Days and Times to Move</h2>
        <p>
          Beyond the month, the specific day matters too:
        </p>

        <div className="not-prose space-y-3 mb-8">
          <div className="bg-green-50 rounded-lg p-4">
            <h3 className="font-semibold text-green-800 text-sm">🟢 Cheapest: Tuesday, Wednesday, Thursday</h3>
            <p className="text-sm text-green-700 mt-1">Most people work these days, so demand is low. Movers often offer mid-week discounts of 10–20%.</p>
          </div>
          <div className="bg-yellow-50 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-800 text-sm">🟡 Moderate: Monday, Friday</h3>
            <p className="text-sm text-yellow-700 mt-1">People take a day off to move. Slightly cheaper than weekends but pricier than mid-week.</p>
          </div>
          <div className="bg-red-50 rounded-lg p-4">
            <h3 className="font-semibold text-red-800 text-sm">🔴 Most Expensive: Saturday, Sunday</h3>
            <p className="text-sm text-red-700 mt-1">Highest demand. Crews book out weeks in advance. Some companies charge weekend surcharges.</p>
          </div>
        </div>

        <p>
          Also aim for <strong>mid-month dates</strong> (10th–20th). The first and last few days of each month are when leases start and end, creating a mini peak.
        </p>

        <h2>The Ideal Moving Window</h2>
        <p>
          If you have total flexibility, here&apos;s the golden combo for the lowest possible price:
        </p>
        <ul>
          <li><strong>Month:</strong> January, February, or October</li>
          <li><strong>Day:</strong> Tuesday, Wednesday, or Thursday</li>
          <li><strong>Date:</strong> Mid-month (10th–20th)</li>
          <li><strong>Time:</strong> Morning start (movers are freshest, most efficient)</li>
        </ul>
        <p>
          This combination can save you <strong>30–40%</strong> compared to a Saturday end-of-June move. On a $2,000 move, that&apos;s $600–$800 in savings just from timing.
        </p>

        <AdSlot position="sidebar" className="my-8 not-prose" />

        <h2>But What If You Can&apos;t Choose?</h2>
        <p>
          Most people can&apos;t pick the perfect date. Leases, job start dates, and school schedules dictate when you move. If you&apos;re stuck in peak season, here&apos;s how to minimize the damage:
        </p>
        <ol>
          <li><strong>Book early.</strong> 4–6 weeks minimum in summer. This locks in a price and ensures availability.</li>
          <li><strong>Get 5+ quotes.</strong> Price variation is even wider during peak season. Use <Link href="/">MoverCompare</Link> to compare quickly.</li>
          <li><strong>Be flexible within the month.</strong> Even shifting from the last weekend to mid-month can save 10–15%.</li>
          <li><strong>Consider a weekday.</strong> Take a PTO day and move Tuesday. The savings often exceed a day&apos;s wages.</li>
          <li><strong>Downsize aggressively.</strong> Less stuff means fewer hours (local) or less weight (long distance). This is free savings regardless of timing.</li>
        </ol>
        <p>
          For more ways to cut costs, see our <Link href="/blog/cheap-movers-near-me">cheap movers guide</Link> or our <Link href="/blog/movers-cost-2026-price-guide">2026 pricing guide</Link>.
        </p>

        <h2>Weather Considerations by Region</h2>
        <p>
          Saving money is great, but not if your stuff gets ruined. Consider your climate:
        </p>
        <ul>
          <li><strong>Northeast / Midwest:</strong> January–February can mean snow and ice. Movers still work, but delays are common and there&apos;s higher risk of damage. March–April and October are better off-peak options.</li>
          <li><strong>South / Southeast:</strong> Winter is actually ideal — mild weather and low demand. Summer is both expensive and miserably hot for the crew.</li>
          <li><strong>West Coast:</strong> Off-peak months work well year-round. Watch for rain in January–March in the Pacific Northwest.</li>
          <li><strong>Mountain states:</strong> Snow can be an issue November–March. September–October is the sweet spot.</li>
        </ul>

        <h2 id="faq">Frequently Asked Questions</h2>

        <div className="space-y-6 not-prose mb-8">
          <div>
            <h3 className="font-semibold text-primary">What is the cheapest month to move?</h3>
            <p className="text-gray-700 mt-1">
              January and December offer the lowest rates, with savings of 20–30% compared to summer. Demand is at its lowest and movers are eager for business.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-primary">What is the most expensive time to move?</h3>
            <p className="text-gray-700 mt-1">
              June and July are the priciest, with rates 10–20% above average. End-of-month weekends in summer are the single most expensive days to hire movers.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-primary">What day of the week is cheapest to move?</h3>
            <p className="text-gray-700 mt-1">
              Tuesday through Thursday. Weekend moves cost 10–20% more. Taking a PTO day to move mid-week often pays for itself in savings.
            </p>
          </div>
        </div>
      </article>

      <section className="max-w-3xl mx-auto px-4 pb-12">
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-primary mb-2">Ready to Book Your Move?</h2>
          <p className="text-gray-600 mb-4">
            Compare prices from local movers — whatever time of year you&apos;re moving.
          </p>
          <Link
            href="/"
            className="inline-block bg-accent text-primary font-semibold px-6 py-3 rounded-lg hover:bg-accent-dark transition-colors"
          >
            Compare Movers Near You →
          </Link>
        </div>
      </section>
    </>
  );
}
