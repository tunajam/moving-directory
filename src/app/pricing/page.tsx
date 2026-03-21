import { Metadata } from 'next';
import Link from 'next/link';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

export const metadata: Metadata = {
  title: `Moving Cost Guide — Typical Prices by Service | ${config.name}`,
  description: 'See typical moving costs by service type. From local moves to long distance, packing, storage, and specialty items — know what to expect before you hire.',
};

const pricingData = [
  { category: 'Local Moves (Same City)', items: [
    { item: 'Studio / Efficiency', range: '$300–$600' },
    { item: '1-Bedroom', range: '$400–$800' },
    { item: '2-Bedroom', range: '$600–$1,200' },
    { item: '3-Bedroom', range: '$800–$1,800' },
    { item: '4+ Bedroom', range: '$1,200–$2,500' },
  ]},
  { category: 'Long Distance Moves', items: [
    { item: 'Studio / Efficiency', range: '$1,500–$3,000' },
    { item: '1-Bedroom', range: '$2,000–$4,000' },
    { item: '2-Bedroom', range: '$3,000–$6,000' },
    { item: '3-Bedroom', range: '$4,500–$8,000' },
    { item: '4+ Bedroom', range: '$6,000–$12,000' },
  ]},
  { category: 'Specialty Items', items: [
    { item: 'Piano', range: '$200–$600' },
    { item: 'Hot Tub', range: '$300–$800' },
    { item: 'Pool Table', range: '$200–$500' },
    { item: 'Gun Safe', range: '$200–$600' },
    { item: 'Antiques (per piece)', range: '$150–$500' },
  ]},
  { category: 'Packing Services', items: [
    { item: 'Full Pack — 1-Bedroom', range: '$300–$600' },
    { item: 'Full Pack — 2-Bedroom', range: '$500–$1,000' },
    { item: 'Full Pack — 3-Bedroom', range: '$800–$1,500' },
    { item: 'Packing Materials Only', range: '$100–$300' },
    { item: 'Custom Crating', range: '$150–$500' },
  ]},
  { category: 'Storage', items: [
    { item: '5×5 Unit (monthly)', range: '$50–$100' },
    { item: '10×10 Unit (monthly)', range: '$100–$200' },
    { item: '10×20 Unit (monthly)', range: '$200–$350' },
    { item: 'Climate-Controlled Add-On', range: '+$25–$75/mo' },
  ]},
  { category: 'Add-On Services', items: [
    { item: 'Stair Carry (per flight)', range: '$50–$100' },
    { item: 'Elevator Fee', range: '$75–$200' },
    { item: 'Long Carry (75+ ft)', range: '$100–$200' },
    { item: 'Disassembly / Reassembly', range: '$100–$300' },
    { item: 'Same-Day / Rush Service', range: '$200–$500' },
  ]},
];

const faqItems = [
  {
    question: 'How much does a local move cost on average?',
    answer: 'A local move typically costs between $400 and $1,800 depending on the size of your home. Studio and 1-bedroom moves average $300–$800, while 3-bedroom homes run $800–$1,800. Factors like stair carries, long walks, and packing services add to the total.',
  },
  {
    question: 'How much does it cost to move across the country?',
    answer: 'A cross-country or long-distance move ranges from $1,500 for a studio to $12,000+ for a large 4+ bedroom home. The total depends on distance, weight of belongings, time of year, and any specialty items. Summer moves (June–August) tend to be 20–30% more expensive.',
  },
  {
    question: 'Do movers charge by the hour or by the job?',
    answer: 'Local movers typically charge by the hour ($80–$150/hour for a 2-person crew), while long-distance movers charge based on weight and distance. Most local moves take 3–8 hours depending on home size. Always ask for a binding or not-to-exceed estimate.',
  },
  {
    question: 'What hidden fees should I watch for when hiring movers?',
    answer: 'Common extra charges include stair fees ($50–$100 per flight), long carry fees if the truck can\'t park close ($100–$200), elevator fees ($75–$200), bulky item surcharges, fuel surcharges, and weekend/peak-season premiums. Ask for a detailed quote that lists all potential fees.',
  },
  {
    question: 'How can I save money on my move?',
    answer: 'Move mid-week and mid-month when demand is lowest. Declutter before moving day to reduce weight and volume. Pack yourself instead of paying for full-service packing. Get at least 3 quotes. Book 4–6 weeks in advance for the best rates, and avoid peak summer months if possible.',
  },
];

export default function PricingPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Moving Cost Guide — Typical Prices by Service Type',
    description: metadata.description,
    publisher: { '@type': 'Organization', name: config.name },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <section className="bg-primary text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <p className="text-accent text-sm font-medium mb-2">
            <Link href="/" className="hover:underline">Home</Link> / Pricing Guide
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold">Moving Cost Guide</h1>
          <p className="text-white/70 mt-2">Typical prices by service type — updated for 2025</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-4xl mx-auto mt-6" />

      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-accent/10 border border-accent/30 rounded-xl p-4 mb-8">
            <p className="text-sm text-accent-dark">
              <strong>💡 Note:</strong> Prices vary by location, season, and company. These are national averages based on market data.
              Always get 2–3 quotes for the best deal. Check our{' '}
              <Link href="/guides" className="underline hover:text-accent">moving guides</Link> for more tips.
            </p>
          </div>

          <div className="space-y-10">
            {pricingData.map((cat) => (
              <div key={cat.category}>
                <h2 className="text-2xl font-bold text-primary mb-4">{cat.category}</h2>
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left px-4 py-3 text-sm font-medium text-gray-700">Service</th>
                        <th className="text-right px-4 py-3 text-sm font-medium text-gray-700">Typical Price Range</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cat.items.map((item, i) => (
                        <tr key={item.item} className={i % 2 ? 'bg-gray-50' : ''}>
                          <td className="px-4 py-3 text-gray-800">{item.item}</td>
                          <td className="px-4 py-3 text-right font-semibold text-primary">{item.range}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          <AdSlot position="sidebar" className="mt-10" />

          <div className="mt-12 bg-primary text-white rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold mb-3">Compare Local Movers</h2>
            <p className="text-white/70 mb-6">Get free quotes from trusted moving companies in your area.</p>
            <Link
              href="/"
              className="inline-block bg-accent text-primary font-semibold px-6 py-3 rounded-lg hover:bg-accent-light transition-colors"
            >
              Find Movers Near You →
            </Link>
          </div>

          <div className="mt-12 prose prose-gray max-w-none">
            <h2 className="text-2xl font-bold text-primary">What Affects Moving Cost?</h2>
            <ul className="text-gray-700 space-y-2 mt-4">
              <li><strong>Distance:</strong> Local moves are priced hourly ($80–$150/hr for a 2-person crew). Long-distance moves are based on weight and mileage.</li>
              <li><strong>Home size:</strong> More rooms = more stuff = more time and labor. A studio takes 2–3 hours; a 4-bedroom can take a full day.</li>
              <li><strong>Time of year:</strong> Summer (June–August) is peak season with 20–30% higher rates. Mid-week and mid-month moves are cheapest.</li>
              <li><strong>Accessibility:</strong> Walk-ups, narrow hallways, long driveways, and no-elevator buildings all add fees.</li>
              <li><strong>Specialty items:</strong> Pianos, safes, hot tubs, and antiques require extra crew, equipment, and insurance.</li>
              <li><strong>Packing:</strong> Full-service packing adds $300–$1,500 depending on home size. Self-packing saves the most.</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary mt-8">Tips to Save on Your Move</h2>
            <ol className="text-gray-700 space-y-2 mt-4">
              <li>Get at least 3 in-home or virtual estimates — avoid phone-only quotes.</li>
              <li>Move mid-week and mid-month when demand and rates are lowest.</li>
              <li>Declutter aggressively before moving day — less weight means lower cost.</li>
              <li>Pack yourself and use free boxes from grocery/liquor stores.</li>
              <li>Book 4–6 weeks in advance, especially for summer moves.</li>
            </ol>

            <p className="text-gray-700 mt-6">
              For a deeper dive, check out our{' '}
              <Link href="/guides" className="text-accent hover:underline">moving guides</Link> covering
              everything from choosing movers to packing fragile items.
            </p>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold text-primary mb-6">Frequently Asked Questions</h2>
            <div className="space-y-6">
              {faqItems.map((faq) => (
                <div key={faq.question} className="border border-gray-200 rounded-xl p-5">
                  <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
