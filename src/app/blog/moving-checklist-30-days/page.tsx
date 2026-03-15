import { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/AdSlot';

export const metadata: Metadata = {
  title: 'Moving Checklist: 30 Days Before Your Move | MoverCompare',
  description:
    'Week-by-week moving checklist covering everything from booking movers to unpacking. Never miss a step with this complete 30-day moving timeline.',
  keywords:
    'moving checklist, 30 day moving checklist, moving timeline, moving preparation, things to do before moving',
  alternates: {
    canonical: 'https://movercompare.com/blog/moving-checklist-30-days',
  },
  openGraph: {
    title: 'Moving Checklist: 30 Days Before Your Move',
    description: 'The complete week-by-week checklist so nothing falls through the cracks.',
    type: 'article',
    url: 'https://movercompare.com/blog/moving-checklist-30-days',
  },
};

export default function MovingChecklistPost() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Moving Checklist: 30 Days Before Your Move',
    description: 'Week-by-week moving checklist from 30 days out through moving day and first week in your new home.',
    datePublished: '2026-03-15',
    dateModified: '2026-03-15',
    author: { '@type': 'Organization', name: 'MoverCompare' },
    publisher: { '@type': 'Organization', name: 'MoverCompare', url: 'https://movercompare.com' },
    mainEntityOfPage: 'https://movercompare.com/blog/moving-checklist-30-days',
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How far in advance should I book movers?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Book movers 4–6 weeks in advance during peak season (May–September) and 2–3 weeks during off-peak months. Last-minute bookings limit your options and often cost more.',
        },
      },
      {
        '@type': 'Question',
        name: 'What should I do the week before moving?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'The week before: confirm movers and arrival time, finish packing non-essentials, defrost the freezer, disassemble furniture, prepare a bag of essentials (toiletries, chargers, medications, change of clothes), and do a final walkthrough of your current home.',
        },
      },
      {
        '@type': 'Question',
        name: 'What do I need to do on moving day?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'On moving day: do a final sweep of all rooms/closets/cabinets, direct movers on what goes where, protect floors and doorways, keep your essentials bag with you (not on the truck), take meter readings, hand over keys, and tip the crew.',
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
            Moving Checklist: 30 Days Before Your Move
          </h1>
          <p className="text-white/60 mt-2 text-sm">March 15, 2026 · 10 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <div className="bg-accent/10 border-l-4 border-accent rounded-r-lg p-5 mb-8 not-prose">
          <p className="text-primary font-semibold mb-1">What this is:</p>
          <p className="text-gray-700 m-0">
            A <strong>week-by-week checklist</strong> covering everything from 30 days before your move through your first week in the new place. Print it, bookmark it, check things off as you go.
          </p>
        </div>

        <p>
          Moving is one of those things that feels manageable until suddenly it&apos;s three days away and you haven&apos;t packed anything, haven&apos;t forwarded your mail, and don&apos;t remember if you confirmed the movers. Sound familiar?
        </p>
        <p>
          This checklist breaks everything down into weekly chunks so nothing falls through the cracks. Start 30 days out and you&apos;ll arrive at moving day calm, organized, and ready.
        </p>

        <nav className="bg-gray-50 rounded-xl p-6 mb-10 not-prose">
          <h2 className="text-lg font-bold text-primary mb-3">Jump to:</h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-1 text-sm">
            <li><a href="#week-4" className="text-accent hover:text-accent-dark">4 weeks out (days 22–30)</a></li>
            <li><a href="#week-3" className="text-accent hover:text-accent-dark">3 weeks out (days 15–21)</a></li>
            <li><a href="#week-2" className="text-accent hover:text-accent-dark">2 weeks out (days 8–14)</a></li>
            <li><a href="#week-1" className="text-accent hover:text-accent-dark">1 week out (days 1–7)</a></li>
            <li><a href="#moving-day" className="text-accent hover:text-accent-dark">Moving day</a></li>
            <li><a href="#first-week" className="text-accent hover:text-accent-dark">First week in new home</a></li>
          </ol>
        </nav>

        <h2 id="week-4">4 Weeks Out (Days 22–30)</h2>
        <p>This is planning and decluttering week. Set the foundation so everything else goes smoothly.</p>

        <div className="not-prose space-y-2 mb-8">
          {[
            'Get quotes from 3–5 moving companies and book your mover',
            'Create a moving budget (movers, supplies, deposits, travel)',
            'Start decluttering room by room — sell, donate, or trash what you don\'t need',
            'Notify your landlord (if renting) per your lease requirements',
            'Request time off work for moving day (and the day after)',
            'Start collecting free boxes from liquor stores, grocery stores, or Nextdoor',
            'Order specialty supplies: wardrobe boxes, mattress bags, tape, bubble wrap',
            'Research your new area: set up utilities, find new doctors/dentists/vets',
            'If you have kids, research and register for new schools',
            'Create a folder for all moving documents (contracts, receipts, inventory)',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
              <span className="text-accent font-bold mt-0.5">☐</span>
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>

        <p>
          Need help choosing a mover? Use <Link href="/">MoverCompare</Link> to compare companies and get quotes. For pricing expectations, check our <Link href="/blog/movers-cost-2026-price-guide">2026 cost guide</Link>.
        </p>

        <AdSlot position="sidebar" className="my-8 not-prose" />

        <h2 id="week-3">3 Weeks Out (Days 15–21)</h2>
        <p>Packing begins. Start with rooms and items you use least.</p>

        <div className="not-prose space-y-2 mb-8">
          {[
            'Start packing non-essential items: books, décor, seasonal clothes, guest room',
            'Label every box with contents AND destination room (use colored tape by room)',
            'File a change of address with USPS (usps.com — takes 7–10 days to activate)',
            'Notify important contacts of your new address: bank, insurance, subscriptions',
            'Transfer or set up utilities at new home (electric, gas, water, internet)',
            'Schedule disconnect dates for current utilities (day after move-out)',
            'Arrange pet/child care for moving day',
            'Start using up frozen food and pantry items you don\'t want to move',
            'Take photos of electronics setups (behind TV, router, etc.) before disconnecting',
            'Get spare keys made for new home if needed',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
              <span className="text-accent font-bold mt-0.5">☐</span>
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>

        <h2 id="week-2">2 Weeks Out (Days 8–14)</h2>
        <p>Packing ramps up. Start tackling the main living areas.</p>

        <div className="not-prose space-y-2 mb-8">
          {[
            'Pack most of the kitchen (keep one pot, one pan, basic utensils)',
            'Pack closets and bathrooms (leave out a week\'s worth of clothes and toiletries)',
            'Confirm your moving date, arrival time, and details with the movers',
            'Arrange parking for the moving truck at both locations (permits if needed)',
            'Refill prescriptions to ensure you have enough through the move',
            'Back up your computer and important files',
            'Return borrowed items and collect anything you\'ve lent out',
            'Cancel or transfer local memberships (gym, library, clubs)',
            'Measure doorways and hallways at new home for large furniture',
            'Plan your travel to the new home (especially for long distance moves)',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
              <span className="text-accent font-bold mt-0.5">☐</span>
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>

        <p>
          Before confirming movers, double-check their credentials. Our <Link href="/blog/how-to-avoid-moving-scams">scam prevention guide</Link> walks you through exactly what to verify.
        </p>

        <AdSlot position="sidebar" className="my-8 not-prose" />

        <h2 id="week-1">1 Week Out (Days 1–7)</h2>
        <p>Final push. Everything should be packed except daily essentials by day 2.</p>

        <div className="not-prose space-y-2 mb-8">
          {[
            'Finish all packing — leave only essentials for the last 1–2 days',
            'Pack an essentials bag: toiletries, chargers, meds, change of clothes, snacks, important docs',
            'Disassemble furniture (beds, desks, shelving) — bag and label all hardware',
            'Defrost freezer (at least 24 hours before move)',
            'Clean out the fridge',
            'Do final loads of laundry',
            'Confirm arrival time with movers one more time',
            'Withdraw cash for mover tips ($20–$30 per mover)',
            'Charge all devices',
            'Say goodbye to neighbors',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
              <span className="text-accent font-bold mt-0.5">☐</span>
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>

        <h2 id="moving-day">Moving Day</h2>
        <p>The big day. Your job is to direct traffic and not lose anything important.</p>

        <div className="not-prose space-y-2 mb-8">
          {[
            'Do a final walkthrough: every room, closet, cabinet, drawer, attic, basement, garage',
            'Protect floors and doorframes at both locations',
            'Direct movers — point out fragile items and where things go at the new place',
            'Keep your essentials bag, valuables, and important documents WITH YOU',
            'Take final meter readings at old home',
            'Check that everything is off the truck before signing the delivery receipt',
            'Note any damage on the receipt BEFORE signing',
            'Hand over keys, garage openers, and mailbox keys to old home',
            'Tip the moving crew in cash, directly to each person',
            'Set up beds first — you\'ll want somewhere to crash tonight',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
              <span className="text-accent font-bold mt-0.5">☐</span>
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>

        <h2 id="first-week">First Week in Your New Home</h2>
        <p>You made it. Now settle in systematically.</p>

        <div className="not-prose space-y-2 mb-8">
          {[
            'Unpack the essentials bag and kitchen first',
            'Verify all utilities are working (water, electric, gas, internet)',
            'Update your address on driver\'s license (most states require this within 30 days)',
            'Update vehicle registration if you moved to a new state',
            'Register to vote at your new address',
            'Locate the circuit breaker, water shut-off, and gas shut-off in your new home',
            'Change the locks or rekey (you don\'t know who has copies of the old keys)',
            'Unpack room by room — finish one before starting the next',
            'Break down boxes and recycle as you go',
            'File any damage claims with the mover within the required window',
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
              <span className="text-accent font-bold mt-0.5">☐</span>
              <span className="text-gray-700 text-sm">{item}</span>
            </div>
          ))}
        </div>

        <h2>Pro Tips</h2>
        <ul>
          <li><strong>The essentials bag is non-negotiable.</strong> You will be exhausted on moving day. Having toiletries, phone chargers, meds, and clean clothes easily accessible is a lifesaver.</li>
          <li><strong>Color-code your boxes.</strong> Assign each room a color of tape. Movers can sort boxes by color without reading labels.</li>
          <li><strong>Photograph everything valuable before loading.</strong> If something breaks, you need proof of its pre-move condition for insurance claims.</li>
          <li><strong>Pack a first-night box.</strong> Sheets, pillows, towels, toilet paper, paper plates, soap, basic tools. Label it clearly and load it last so it comes off first.</li>
        </ul>

        <p>
          Moving on a budget? Read our <Link href="/blog/best-time-to-move">guide to the best time of year to move</Link> to see if adjusting your timeline could save you money.
        </p>

        <h2 id="faq">Frequently Asked Questions</h2>

        <div className="space-y-6 not-prose mb-8">
          <div>
            <h3 className="font-semibold text-primary">How far in advance should I book movers?</h3>
            <p className="text-gray-700 mt-1">
              4–6 weeks during peak season (May–September), 2–3 weeks during off-peak. Last-minute bookings cost more and limit your options.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-primary">What should I do the week before moving?</h3>
            <p className="text-gray-700 mt-1">
              Finish packing, disassemble furniture, defrost the freezer, pack essentials separately, confirm with movers, and get cash for tips.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-primary">What do I need on moving day?</h3>
            <p className="text-gray-700 mt-1">
              Your essentials bag (toiletries, chargers, meds, clothes), important documents, valuables, cash for tips, and a phone charger. Keep all of these with you — not on the truck.
            </p>
          </div>
        </div>
      </article>

      <section className="max-w-3xl mx-auto px-4 pb-12">
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-primary mb-2">Step 1: Find Your Movers</h2>
          <p className="text-gray-600 mb-4">
            Compare prices and reviews from movers in your area.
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
