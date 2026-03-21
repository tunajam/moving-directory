import { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';
import { config } from '@/lib/config';
import AdSlot from '@/components/AdSlot';

const title = 'Packing Tips That Professional Movers Actually Use';
const description = 'Room-by-room packing guide with professional mover techniques — fragile items, labeling systems, box sizing, and the mistakes that cause damage.';

export const metadata: Metadata = {
  title: `${title} | ${config.name}`,
  description,
  openGraph: { title, description, type: 'article' },
};

const faqData = [
  { q: 'How far in advance should I start packing?', a: 'Start 4–6 weeks before your move. Begin with rooms you use least (guest rooms, storage, garage). Pack daily-use items in the final 2–3 days. Spreading it out reduces stress and produces better-packed boxes.' },
  { q: 'What size boxes should I use for what?', a: 'Small boxes (1.5 cu ft): heavy items like books, canned food, tools. Medium boxes (3 cu ft): kitchen items, small appliances, toys. Large boxes (4.5 cu ft): linens, pillows, lampshades, light items. The rule: heavy items in small boxes, light items in large boxes.' },
  { q: 'How do I pack glasses and stemware safely?', a: 'Use a cell box (divided box) if possible. Otherwise: stuff the inside of each glass with packing paper, wrap the outside with 2–3 sheets, and stand glasses upright in the box with crumpled paper between them. Never lay glasses on their sides.' },
  { q: 'Should I empty dresser drawers for moving?', a: 'For local moves, most movers can move dressers with clothes in the drawers — just wrap the dresser in stretch wrap to keep drawers shut. For long-distance moves, empty the drawers to reduce weight and prevent damage.' },
  { q: 'What should I NOT pack in moving boxes?', a: 'Hazardous materials (paint, propane, cleaning chemicals, ammunition), perishable food, plants (some states ban importing them), important documents (keep with you), medications, jewelry, and irreplaceable items. These go in your personal vehicle.' },
];

export default function PackingTipsForMoving() {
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
          Most moving damage happens because of bad packing — not rough handling. Professional movers have seen thousands of smashed plates, cracked screens, and destroyed furniture, and almost every time, the packing was the problem. This guide shares the techniques that actual movers use to protect your stuff.
        </p>

        <h2>The Golden Rules of Packing</h2>
        <p>Before we get room-specific, these rules apply to everything:</p>
        <ol>
          <li><strong>Heavy items in small boxes, light items in large boxes.</strong> A large box full of books will weigh 70+ lbs, destroy the box, and injure someone. This is the #1 packing mistake.</li>
          <li><strong>Fill every gap.</strong> Items shift during transport. Every empty space inside a box is an opportunity for something to break. Use packing paper, towels, or clothes to fill voids.</li>
          <li><strong>Don&apos;t overpack or underpack.</strong> Boxes should close flat without bulging (overpacked) and shouldn&apos;t cave in when stacked (underpacked). Both cause damage.</li>
          <li><strong>Tape properly.</strong> One strip across the bottom isn&apos;t enough. Use the H-pattern: tape the center seam, then add strips across each end. This triples the bottom&apos;s strength.</li>
          <li><strong>Label two sides of every box.</strong> The top AND one side. When boxes are stacked, you can&apos;t see the top — side labels are what the movers actually read.</li>
        </ol>

        <h2>The Labeling System Pros Use</h2>
        <p>
          A good labeling system saves hours during unpacking and helps movers place boxes in the right rooms. Here&apos;s the system professional organizers recommend:
        </p>
        <ul>
          <li><strong>Color code by room.</strong> Assign a color to each room. Use colored tape, stickers, or markers. Put matching colored signs on doors at the new place.</li>
          <li><strong>Number every box.</strong> Sequential numbering: Kitchen-1, Kitchen-2, etc. Keep a master list (spreadsheet or notepad) with box number and contents.</li>
          <li><strong>Mark priority.</strong> Star or mark boxes you&apos;ll need first: &quot;OPEN FIRST — Kitchen essentials,&quot; &quot;OPEN FIRST — Bathroom.&quot;</li>
          <li><strong>Mark fragile items clearly.</strong> Write &quot;FRAGILE&quot; and &quot;THIS SIDE UP&quot; on multiple sides. Use red tape or markers so it stands out.</li>
          <li><strong>Note heavy boxes.</strong> Write &quot;HEAVY&quot; so movers and helpers know what they&apos;re picking up.</li>
        </ul>

        <h2>Kitchen — The Hardest Room to Pack</h2>
        <p>
          The kitchen has the most fragile, oddly-shaped, and heavy items in your home. Professional movers spend more time on kitchens than any other room.
        </p>
        <h3>Dishes and Plates</h3>
        <ul>
          <li>Wrap each plate individually in packing paper (2–3 sheets)</li>
          <li>Pack plates <strong>vertically</strong> like records, not stacked flat. Vertical plates survive impacts far better.</li>
          <li>Layer crumpled paper between each plate and on all sides</li>
          <li>The box should feel dense and nothing should shift when you shake it gently</li>
        </ul>
        <h3>Glasses and Stemware</h3>
        <ul>
          <li>Stuff the inside of each glass with crumpled paper first</li>
          <li>Wrap the outside with 2–3 sheets of packing paper</li>
          <li>Place glasses upright (never on their sides) with paper between each one</li>
          <li>Cell boxes (boxes with cardboard dividers) are worth the $3–$5 investment</li>
        </ul>
        <h3>Pots, Pans, and Appliances</h3>
        <ul>
          <li>Nest pots and pans with paper between each layer to prevent scratching</li>
          <li>Wrap lids separately and pack on their sides</li>
          <li>Small appliances: original box is best. Otherwise, wrap in paper and towels, pack snugly</li>
          <li>Knife block: wrap the whole block in a towel and tape it. Or wrap individual knives in cardboard sheaths.</li>
        </ul>

        <h2>Bedroom</h2>
        <ul>
          <li><strong>Clothes on hangers:</strong> Use wardrobe boxes. Or leave them on hangers, bundle 10–15 together, and cover with a trash bag (poke hangers through the bottom)</li>
          <li><strong>Mattress:</strong> Use a mattress bag ($10–$20). Without one, mattresses absorb dirt and moisture during the move.</li>
          <li><strong>Bed frame:</strong> Disassemble. Bag all hardware (screws, bolts) in a ziplock and tape it to the frame.</li>
          <li><strong>Drawers:</strong> For local moves, leave soft items (clothes, linens) in dresser drawers and wrap the dresser in stretch film. For long-distance, empty them.</li>
        </ul>

        <AdSlot position="top" className="my-8" />

        <h2>Living Room</h2>
        <ul>
          <li><strong>TVs:</strong> Original box is ideal. Without it, wrap in a moving blanket and transport upright (never flat). TV-specific boxes are available at moving supply stores for $15–$30.</li>
          <li><strong>Framed art and mirrors:</strong> Make an X across the glass with painter&apos;s tape (contains shards if it breaks). Wrap in bubble wrap, then pack in a flat picture box.</li>
          <li><strong>Books:</strong> Small boxes only. Pack spine-down. Fill gaps with packing paper. A medium box of books weighs 50+ lbs.</li>
          <li><strong>Electronics:</strong> Photograph cable setups before disconnecting. Coil cables, label them, and bag with the device.</li>
          <li><strong>Lamps:</strong> Remove bulbs and shades. Pack shades in a box by themselves (they crush easily). Wrap lamp bases in blankets.</li>
        </ul>

        <h2>Bathroom</h2>
        <ul>
          <li><strong>Toiletries:</strong> Put caps in ziplock bags or wrap with press-and-seal to prevent leaks. Pack in a small box lined with a trash bag (contains any spills).</li>
          <li><strong>Medications:</strong> Keep with you, not on the truck. Temperature changes in a moving truck can affect medications.</li>
          <li><strong>Towels:</strong> Use towels as packing material — they&apos;re great for wrapping fragile items and filling gaps in boxes.</li>
        </ul>

        <h2>Garage and Storage</h2>
        <ul>
          <li><strong>Tools:</strong> Small boxes. Wrap sharp edges. Toolboxes can go as-is if they close securely.</li>
          <li><strong>Lawn equipment:</strong> Drain all fuel and oil. Movers are legally prohibited from transporting flammable liquids.</li>
          <li><strong>Sports equipment:</strong> Deflate balls. Pack small items in equipment bags. Use original cases for golf clubs, ski boots, etc.</li>
          <li><strong>Hazardous materials:</strong> Paint, propane, gasoline, pesticides, pool chemicals — these cannot go on the truck. Dispose of them properly or transport yourself.</li>
        </ul>

        <h2>Supplies Checklist</h2>
        <div className="not-prose bg-primary/5 border border-primary/10 rounded-xl p-6 text-sm">
          <ul className="space-y-2 list-disc pl-5">
            <li>Small boxes (1.5 cu ft) — for books, heavy items: <strong>20–30</strong></li>
            <li>Medium boxes (3 cu ft) — for kitchen, misc: <strong>15–25</strong></li>
            <li>Large boxes (4.5 cu ft) — for linens, pillows, light items: <strong>10–15</strong></li>
            <li>Wardrobe boxes — for hanging clothes: <strong>2–4</strong></li>
            <li>Dish pack boxes — extra-thick for kitchen fragiles: <strong>2–4</strong></li>
            <li>Packing paper (unprinted newsprint): <strong>10–15 lbs</strong></li>
            <li>Bubble wrap: <strong>1–2 rolls</strong> (for electronics and very fragile items)</li>
            <li>Packing tape: <strong>4–6 rolls</strong> (you&apos;ll use more than you think)</li>
            <li>Markers: <strong>3–4</strong> (black for labels, red for FRAGILE)</li>
            <li>Stretch wrap: <strong>1–2 rolls</strong> (for furniture, keeping drawers/doors shut)</li>
            <li>Mattress bags: <strong>1 per mattress</strong></li>
            <li>Ziplock bags: for hardware, small parts, cables</li>
          </ul>
        </div>
        <p>
          <strong>Pro tip:</strong> Get free boxes from liquor stores (sturdy, uniform size), bookstores, or Facebook Marketplace. Just inspect for damage and pest evidence.
        </p>

        <h2>Mistakes That Cause the Most Damage</h2>
        <ol>
          <li><strong>Not filling box voids.</strong> Items shift and collide. Pack tightly.</li>
          <li><strong>Using newspaper for wrapping.</strong> Ink transfers to dishes and fabrics. Use unprinted packing paper.</li>
          <li><strong>Packing heavy items in big boxes.</strong> The bottom gives out. The mover drops it. Your stuff breaks.</li>
          <li><strong>Not reinforcing box bottoms.</strong> One strip of tape on a heavy box is a blowout waiting to happen.</li>
          <li><strong>Leaving items loose in boxes.</strong> If you hear rattling, there&apos;s not enough padding.</li>
          <li><strong>Stacking fragile boxes at the bottom.</strong> Mark fragile boxes clearly and tell your movers they go on top.</li>
        </ol>

        <h2>The Essentials Box</h2>
        <p>
          Pack one box (or suitcase) that stays with you — not on the truck. This gets you through the first 24–48 hours at the new place. See our <Link href="/guides/moving-checklist" className="text-accent hover:underline">moving checklist</Link> for the complete essentials list.
        </p>
        <ul>
          <li>Phone chargers and power strip</li>
          <li>Toiletries and medications</li>
          <li>Change of clothes for each person</li>
          <li>Basic tools: box cutter, screwdriver, pliers</li>
          <li>Snacks and water bottles</li>
          <li>Paper towels, toilet paper, trash bags</li>
          <li>Important documents (IDs, lease, moving contract)</li>
          <li>Sheets and pillows for first night</li>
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
          <h2 className="text-xl font-bold text-primary mb-2">Need Packing Help? Find Full-Service Movers</h2>
          <p className="text-gray-600 mb-4">
            Compare {config.industry.companyNounPlural} that offer professional packing services.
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
