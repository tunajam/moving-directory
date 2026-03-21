import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'Apartment Moving Guide: Tips for Renters';
const description = 'Everything renters need to know about moving apartments — elevator reservations, security deposits, narrow hallways, lease timing, and how to avoid damage fees.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'How do I reserve the elevator for moving day?', a: 'Contact your building management 2–4 weeks in advance. Most buildings require a reservation form and a refundable deposit ($100–$500). They\'ll typically block 3–4 hours and may place padding in the elevator. Some buildings restrict moves to weekdays or specific hours.' },
  { q: 'How do I get my full security deposit back?', a: 'Document everything: take timestamped photos at move-in and move-out. Fill all nail holes (spackle + paint). Clean thoroughly — or hire a cleaner ($150–$300). Fix anything you damaged beyond normal wear. Request a walkthrough with your landlord before turning in keys.' },
  { q: 'Can movers navigate narrow apartment hallways and stairs?', a: 'Professional movers deal with tight spaces daily. Let them know about narrow halls, tight turns, and stair counts when getting estimates — it affects crew size and pricing. Measure doorways and hallways for large furniture. Some pieces may need disassembly to fit.' },
  { q: 'When is the best time to move apartments?', a: 'Mid-month (not the 1st or 15th) and mid-week (Tuesday–Thursday) are cheapest and least hectic. Avoid month-end when most leases turn over. September–February is off-peak for moving companies — lower prices and more availability.' },
  { q: 'Do I need renter\'s insurance for the move?', a: 'Your renter\'s insurance typically covers belongings during a move, but check your policy for transit coverage limits and deductibles. The mover\'s basic liability ($0.60/lb) is nearly worthless. Consider Full Value Protection from your mover ($100–$400) for expensive items.' },
];

export default function ApartmentMovingGuide() {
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
          <p className="text-white/60 mt-2 text-sm">March 2026 · 13 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <p>
          Moving apartments is its own challenge. You&apos;re dealing with landlords, security deposits, elevator schedules, narrow hallways, parking restrictions, and lease timing — none of which apply to house moves. This guide covers everything renters specifically need to handle before, during, and after an apartment move.
        </p>

        <h2>Lease Timing and Overlap</h2>
        <p>
          The biggest logistical decision for renters is when your old lease ends and your new one starts. The options:
        </p>
        <ul>
          <li><strong>1–2 day overlap (ideal):</strong> Your new lease starts a day or two before your old one ends. This gives you time to move, clean the old place, and handle any issues without being rushed.</li>
          <li><strong>Same-day turnover (stressful):</strong> Old lease ends and new lease starts on the same day. You need movers first thing in the morning and need to clean the old place that afternoon. Not recommended unless you have no choice.</li>
          <li><strong>Gap between leases (expensive):</strong> If there&apos;s a gap, you need temporary storage and possibly a hotel. Budget $200–$500 for short-term storage and factor in double-handling your stuff.</li>
        </ul>
        <p>
          <strong>Pro tip:</strong> Many landlords will let you negotiate an early move-in or late move-out by 1–2 days, especially mid-month when the unit would otherwise sit empty. It never hurts to ask.
        </p>

        <h2>Security Deposit Recovery</h2>
        <p>
          Getting your full deposit back requires planning that starts the day you move in and ramps up before you move out.
        </p>
        <h3>At Move-In (Do This Immediately)</h3>
        <ul>
          <li>Photograph every room, wall, floor, appliance, window, and fixture</li>
          <li>Video walkthrough with your phone (timestamped)</li>
          <li>Fill out the move-in condition checklist in detail — note every scratch, stain, and defect</li>
          <li>Email copies to your landlord and keep your own copies</li>
          <li>Check that all appliances work, all faucets run, and all outlets function</li>
        </ul>
        <h3>Before Move-Out</h3>
        <ul>
          <li><strong>Fill nail holes:</strong> Lightweight spackle + matching paint (ask your landlord for the paint color or bring a chip to the hardware store)</li>
          <li><strong>Clean everything:</strong> Oven, stovetop, refrigerator (inside and out), bathroom tile, baseboards, windows, blinds, closet shelves. Most deposit deductions are for cleaning.</li>
          <li><strong>Fix what you broke:</strong> Cracked blinds ($5–$15 to replace), damaged outlet covers ($1), burnt-out bulbs, cabinet hardware</li>
          <li><strong>Professional cleaning:</strong> Consider hiring a move-out cleaner ($150–$300). If your landlord charges for cleaning, it&apos;ll be $200–$500. Doing it yourself or hiring your own cleaner is usually cheaper.</li>
        </ul>
        <h3>At Move-Out</h3>
        <ul>
          <li>Do a final walkthrough with your landlord if possible — get written sign-off</li>
          <li>Photograph everything again (same angles as move-in photos)</li>
          <li>Return all keys, garage openers, mailbox keys, parking passes</li>
          <li>Get forwarding address confirmation from USPS</li>
          <li>Know your state&apos;s deposit return timeline (typically 14–30 days)</li>
        </ul>

        <h2>Building Logistics</h2>
        <p>
          Apartment buildings add layers of logistics that don&apos;t exist with houses. Handle these 2–4 weeks before your move:
        </p>

        <h3>Elevator Reservation</h3>
        <ul>
          <li>Contact building management to reserve the elevator</li>
          <li>Expect a refundable deposit of $100–$500</li>
          <li>Typical reservation: 3–4 hour block</li>
          <li>The building may install protective padding (or require you to)</li>
          <li>Some buildings restrict moves to weekdays, specific hours, or require use of the freight elevator</li>
          <li>Reserve at <strong>both</strong> buildings (old and new) if both have elevators</li>
        </ul>

        <h3>Parking and Loading Zones</h3>
        <ul>
          <li>Where will the moving truck park? Is there a loading dock?</li>
          <li>Do you need a parking permit for the truck? Some cities require them ($25–$100)</li>
          <li>How far is the truck from the entrance? Long carries add time and money</li>
          <li>Is there a time limit on loading zone use?</li>
          <li>At the new building: same questions, plus check if there&apos;s a specific entrance for move-ins</li>
        </ul>

        <h3>Hallways and Doorways</h3>
        <ul>
          <li>Measure your narrowest doorway and hallway — standard interior doors are 30–32&quot; wide</li>
          <li>Measure large furniture: sofas, bed frames, dressers, desks</li>
          <li>If something doesn&apos;t fit, it needs to be disassembled or hoisted through a window (movers can arrange this, but it costs extra)</li>
          <li>Protect hallway walls with moving blankets — you&apos;ll be charged for any damage to common areas</li>
        </ul>

        <AdSlot position="top" className="my-8" />

        <h2>Apartment-Specific Packing Tips</h2>
        <p>
          Apartment moves tend to be smaller but trickier. Space constraints during packing and unpacking add pressure. For the full packing guide, see our <Link href="/guides/packing-tips-for-moving" className="text-accent hover:underline">packing tips that pros use</Link>.
        </p>
        <ul>
          <li><strong>Pack one room at a time.</strong> In a small apartment, scattered boxes in every room makes the space unlivable. Finish one room, stack those boxes, then start the next.</li>
          <li><strong>Disassemble everything you can.</strong> Bed frames, desks, bookshelves — apartment hallways and stairwells are unforgiving. Disassembled furniture is easier to maneuver and less likely to cause wall damage.</li>
          <li><strong>Use wardrobe boxes for closets.</strong> They&apos;re the fastest way to pack hanging clothes and they stand upright without taking floor space.</li>
          <li><strong>Protect floors.</strong> Lay down old sheets or cardboard runners along the path from your apartment to the exit. Hardwood floors scratch easily under heavy foot traffic.</li>
          <li><strong>Clear a staging area.</strong> Designate one area (living room or near the front door) where packed boxes go. Movers can grab and go instead of navigating through rooms.</li>
        </ul>

        <h2>Stairway Moves (No Elevator)</h2>
        <p>
          Walking up a third-floor walkup with a couch is as miserable as it sounds. If your apartment has no elevator:
        </p>
        <ul>
          <li><strong>Tell your mover upfront.</strong> Stair carries affect pricing ($50–$100 per flight) and crew requirements. Don&apos;t spring this on them moving day.</li>
          <li><strong>Expect longer move times.</strong> A third-floor walkup takes 50–100% longer than a ground-floor apartment.</li>
          <li><strong>Heavy furniture is the bottleneck.</strong> Refrigerators, sofas, and dressers on narrow stairs require experienced crews. This is not a DIY-with-friends situation.</li>
          <li><strong>Protect stairway walls.</strong> Hang moving blankets on tight corners. You&apos;re responsible for damage to common areas.</li>
          <li><strong>Consider what&apos;s worth moving.</strong> That cheap IKEA bookshelf that barely survived assembly? It&apos;s not surviving three flights of stairs. Sometimes it&apos;s cheaper to replace than to move.</li>
        </ul>

        <h2>Timing Your Apartment Move</h2>
        <p>
          When you move matters more for apartments than houses because you&apos;re sharing space with other tenants.
        </p>
        <ul>
          <li><strong>Avoid the 1st of the month.</strong> Most leases start/end on the 1st. Elevators are booked, loading zones are contested, and buildings are chaotic.</li>
          <li><strong>Mid-week is best.</strong> Tuesday through Thursday means less competition for building resources and lower mover rates.</li>
          <li><strong>Morning starts.</strong> Book the earliest moving slot available. You want the elevator before anyone else, the loading zone while it&apos;s open, and daylight for the entire move.</li>
          <li><strong>Off-season savings.</strong> Moving companies are 20–30% cheaper from October through April. If your lease allows flexibility, time your move for off-peak.</li>
          <li><strong>Check building rules.</strong> Some buildings prohibit weekend moves or have noise ordinances that restrict moving hours.</li>
        </ul>

        <h2>Cost Expectations for Apartment Moves</h2>
        <p>
          Apartment moves are generally less expensive than house moves, but building-related fees can add up:
        </p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/5">
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Expense</th>
                <th className="border border-gray-200 px-4 py-3 text-left font-bold">Typical Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-200 px-4 py-2">Movers (studio/1BR, local)</td><td className="border border-gray-200 px-4 py-2">$400–$1,200</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">Movers (2BR, local)</td><td className="border border-gray-200 px-4 py-2">$800–$2,500</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">Stair carry fee (per flight)</td><td className="border border-gray-200 px-4 py-2">$50–$100</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">Elevator reservation deposit</td><td className="border border-gray-200 px-4 py-2">$100–$500 (refundable)</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">Parking permit for truck</td><td className="border border-gray-200 px-4 py-2">$0–$100</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">Move-out cleaning</td><td className="border border-gray-200 px-4 py-2">$150–$300</td></tr>
              <tr><td className="border border-gray-200 px-4 py-2">Security deposit at new place</td><td className="border border-gray-200 px-4 py-2">1–2 months rent</td></tr>
              <tr className="bg-gray-50"><td className="border border-gray-200 px-4 py-2">Packing supplies</td><td className="border border-gray-200 px-4 py-2">$50–$200</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          For a full cost breakdown including long-distance apartment moves, see our <Link href="/guides/how-much-does-moving-cost" className="text-accent hover:underline">complete moving cost guide</Link>.
        </p>

        <h2>The Apartment Moving Checklist</h2>
        <div className="not-prose bg-primary/5 border border-primary/10 rounded-xl p-6 text-sm">
          <p className="font-bold mb-3">4 Weeks Before:</p>
          <ul className="space-y-2 list-disc pl-5">
            <li>Give notice to your landlord (check lease for required timeline)</li>
            <li>Book movers — <Link href="/guides/how-to-choose-moving-company" className="text-accent hover:underline font-medium">get at least 3 quotes</Link></li>
            <li>Reserve elevators at both buildings</li>
            <li>Check parking/loading zone situation at both locations</li>
            <li>Start decluttering and packing non-essentials</li>
            <li>Review your lease for move-out requirements</li>
          </ul>
          <p className="font-bold mb-3 mt-4">2 Weeks Before:</p>
          <ul className="space-y-2 list-disc pl-5">
            <li>File USPS change of address</li>
            <li>Schedule utility transfers</li>
            <li>Arrange building access for movers (key fobs, gate codes, loading dock)</li>
            <li>Measure doorways and hallways for large furniture</li>
            <li>Confirm all reservations with building management</li>
          </ul>
          <p className="font-bold mb-3 mt-4">Move-Out Day:</p>
          <ul className="space-y-2 list-disc pl-5">
            <li>Final walkthrough (photos and video)</li>
            <li>Fill nail holes, touch up paint, clean thoroughly</li>
            <li>Return all keys and access devices</li>
            <li>Get landlord walkthrough sign-off if possible</li>
            <li>Read meters, take final photos</li>
          </ul>
        </div>
        <p>
          For the complete week-by-week moving timeline, check our <Link href="/guides/moving-checklist" className="text-accent hover:underline">full moving checklist</Link>.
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
          <h2 className="text-xl font-bold text-primary mb-2">Find Apartment Movers Near You</h2>
          <p className="text-gray-600 mb-4">
            Compare {config.industry.companyNounPlural} experienced with apartment moves in your area.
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
