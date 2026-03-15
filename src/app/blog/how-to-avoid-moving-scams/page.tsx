import { Metadata } from 'next';
import Link from 'next/link';
import AdSlot from '@/components/AdSlot';

export const metadata: Metadata = {
  title: 'How to Avoid Moving Scams: 10 Red Flags to Watch For | MoverCompare',
  description:
    'Moving scams cost Americans millions every year. Learn the 10 biggest red flags, how to verify movers, and what to do if you get scammed.',
  keywords:
    'moving scams, how to avoid moving scams, moving company scams, rogue movers, moving fraud',
  alternates: {
    canonical: 'https://movercompare.com/blog/how-to-avoid-moving-scams',
  },
  openGraph: {
    title: 'How to Avoid Moving Scams: 10 Red Flags',
    description: 'Protect yourself from rogue movers. Red flags, verification steps, and what to do if scammed.',
    type: 'article',
    url: 'https://movercompare.com/blog/how-to-avoid-moving-scams',
  },
};

const RED_FLAGS = [
  { flag: 'No in-home or video estimate', detail: 'Legitimate movers need to see your stuff to quote accurately. A price over the phone without seeing anything is a guess at best, a lowball trap at worst.' },
  { flag: 'Unusually low estimate', detail: 'If one quote is 40–50% below everyone else, it\'s not a deal — it\'s a setup. They\'ll raise the price on moving day when your stuff is on their truck.' },
  { flag: 'Large cash deposit required', detail: 'Reputable movers take credit cards and charge small deposits (10–20%). Anyone demanding large cash payments upfront is a red flag.' },
  { flag: 'No USDOT or MC number', detail: 'Interstate movers must have a USDOT number. If they can\'t provide one or it doesn\'t check out on FMCSA.gov, walk away.' },
  { flag: 'Blank or incomplete contract', detail: 'Never sign a blank document. Every charge, service, and date should be filled in before you sign.' },
  { flag: 'Generic company name', detail: 'Scam companies use vague names like "Best Moving Services LLC" and have no traceable history. Look for companies with a physical address and years of reviews.' },
  { flag: 'No physical office', detail: 'If the company only has a PO box or virtual office, that\'s a problem. Legitimate movers have a warehouse or office you can visit.' },
  { flag: 'They show up in a rental truck', detail: 'Professional movers own or lease their trucks. If an unmarked Penske or U-Haul shows up, something is wrong.' },
  { flag: 'Refusing to provide references', detail: 'Any good mover can point you to reviews or provide references. Refusal means they have something to hide.' },
  { flag: 'Changing the price on moving day', detail: 'The classic scam: they load your stuff, then demand more money before they\'ll deliver. This is illegal for interstate moves with binding estimates.' },
];

export default function HowToAvoidMovingScamsPost() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'How to Avoid Moving Scams: 10 Red Flags to Watch For',
    description: 'Complete guide to identifying and avoiding moving scams, with verification steps and recourse options.',
    datePublished: '2026-03-15',
    dateModified: '2026-03-15',
    author: { '@type': 'Organization', name: 'MoverCompare' },
    publisher: { '@type': 'Organization', name: 'MoverCompare', url: 'https://movercompare.com' },
    mainEntityOfPage: 'https://movercompare.com/blog/how-to-avoid-moving-scams',
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'How do I check if a moving company is legitimate?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'For interstate movers: verify their USDOT number at FMCSA.gov. Check their safety record, complaint history, and insurance status. Also look for reviews on Google, Yelp, and BBB. For local movers, check your state\'s DOT or PUC website for licensing.',
        },
      },
      {
        '@type': 'Question',
        name: 'What should I do if a mover holds my stuff hostage?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'File a complaint with FMCSA (for interstate moves) at 1-888-368-7238. File a police report. Contact your state attorney general. Document everything with photos and keep all contracts and receipts. For binding estimates, the mover cannot legally charge more than the agreed price.',
        },
      },
      {
        '@type': 'Question',
        name: 'Are moving brokers safe to use?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Moving brokers connect you with carriers but don\'t move your stuff. Some are legitimate, but many complaints involve brokers who quoted low then assigned your move to a carrier who charged more. If using a broker, get the actual carrier\'s info and verify them separately.',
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
            How to Avoid Moving Scams: 10 Red Flags to Watch For
          </h1>
          <p className="text-white/60 mt-2 text-sm">March 15, 2026 · 9 min read</p>
        </div>
      </section>

      <AdSlot position="top" className="max-w-3xl mx-auto mt-6 px-4" />

      <article className="max-w-3xl mx-auto px-4 py-12 prose prose-lg">
        <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-5 mb-8 not-prose">
          <p className="text-red-800 font-semibold mb-1">⚠️ Important:</p>
          <p className="text-red-700 m-0">
            The FMCSA receives <strong>thousands of complaints</strong> about rogue movers every year. Scams include holding belongings hostage, surprise price increases on moving day, and damaged/stolen items. Know the red flags before you book.
          </p>
        </div>

        <p>
          Moving scams are more common than most people realize. The playbook is almost always the same: a company quotes you an impossibly low price, loads your stuff onto a truck, then demands significantly more money before they&apos;ll deliver. By that point, everything you own is on their truck. You pay or you lose your stuff.
        </p>
        <p>
          The good news: these scams are easy to spot <em>if you know what to look for</em>. Here are the 10 biggest red flags and exactly how to protect yourself.
        </p>

        <nav className="bg-gray-50 rounded-xl p-6 mb-10 not-prose">
          <h2 className="text-lg font-bold text-primary mb-3">In this guide:</h2>
          <ol className="list-decimal list-inside text-gray-700 space-y-1 text-sm">
            <li><a href="#red-flags" className="text-accent hover:text-accent-dark">10 red flags of a moving scam</a></li>
            <li><a href="#verify" className="text-accent hover:text-accent-dark">How to verify any mover</a></li>
            <li><a href="#brokers" className="text-accent hover:text-accent-dark">Moving brokers: the hidden risk</a></li>
            <li><a href="#if-scammed" className="text-accent hover:text-accent-dark">What to do if you get scammed</a></li>
            <li><a href="#faq" className="text-accent hover:text-accent-dark">FAQ</a></li>
          </ol>
        </nav>

        <h2 id="red-flags">10 Red Flags of a Moving Scam</h2>

        <div className="not-prose space-y-4 mb-8">
          {RED_FLAGS.map((item, i) => (
            <div key={i} className="bg-red-50 rounded-lg p-4">
              <h3 className="font-semibold text-red-800 text-sm">🚩 {i + 1}. {item.flag}</h3>
              <p className="text-sm text-red-700 mt-1">{item.detail}</p>
            </div>
          ))}
        </div>

        <p>
          One or two of these in isolation might not mean a scam — but if you&apos;re seeing three or more, find another mover. There are plenty of honest companies out there.
        </p>

        <AdSlot position="sidebar" className="my-8 not-prose" />

        <h2 id="verify">How to Verify Any Moving Company</h2>
        <p>
          Before signing anything, run through this checklist:
        </p>
        <ol>
          <li>
            <strong>Check their USDOT number.</strong> Go to <a href="https://www.fmcsa.dot.gov/protect-your-move" target="_blank" rel="noopener noreferrer">FMCSA.gov/protect-your-move</a> and search the company. Check their safety rating, insurance status, and complaint history.
          </li>
          <li>
            <strong>Read real reviews.</strong> Check Google, Yelp, and BBB. Look for patterns in complaints (damaged items, price changes, late delivery). A few bad reviews are normal — a pattern of the same complaint is a dealbreaker.
          </li>
          <li>
            <strong>Verify their physical address.</strong> Google Maps their office. Is it a real warehouse/office or a virtual mailbox? Drive by if you can.
          </li>
          <li>
            <strong>Ask for their insurance certificate.</strong> Legitimate movers carry cargo insurance and general liability. They should be able to provide a copy on request.
          </li>
          <li>
            <strong>Get an in-home or video estimate.</strong> A reputable mover will walk through your home (in person or via video call) to give an accurate quote. Phone-only quotes are unreliable.
          </li>
          <li>
            <strong>Read the contract line by line.</strong> Every charge should be itemized. Make sure you understand what &ldquo;binding&rdquo; vs &ldquo;non-binding&rdquo; means. Ask about every fee.
          </li>
        </ol>
        <p>
          The easiest way to find verified movers? Use <Link href="/">MoverCompare</Link> to search companies in your area — we only list movers with verified licensing and real customer reviews.
        </p>

        <h2 id="brokers">Moving Brokers: The Hidden Risk</h2>
        <p>
          Here&apos;s something most people don&apos;t know: many &ldquo;moving companies&rdquo; you find online aren&apos;t moving companies at all. They&apos;re <strong>brokers</strong> — middlemen who take your booking, then farm it out to the cheapest carrier they can find.
        </p>
        <p>
          Brokers aren&apos;t inherently bad, but they add a layer of risk:
        </p>
        <ul>
          <li>The broker quotes one price; the actual carrier shows up and demands more</li>
          <li>You have no relationship with the people actually handling your stuff</li>
          <li>If something goes wrong, the broker and carrier point fingers at each other</li>
          <li>Quality control is minimal — the carrier is whoever accepted the lowest rate</li>
        </ul>
        <p>
          <strong>How to tell if you&apos;re dealing with a broker:</strong> Ask directly &ldquo;Are you a broker or a carrier?&rdquo; Check FMCSA — their listing will say &ldquo;Broker&rdquo; if they are one. If they&apos;re a broker, ask who the carrier will be and verify that company separately.
        </p>

        <AdSlot position="sidebar" className="my-8 not-prose" />

        <h2 id="if-scammed">What to Do If You Get Scammed</h2>
        <p>
          If a mover is holding your belongings hostage or has significantly overcharged you:
        </p>
        <ol>
          <li><strong>Stay calm and document everything.</strong> Photos, videos, written communication. Don&apos;t sign anything new under pressure.</li>
          <li><strong>Call the police.</strong> If they&apos;re refusing to deliver your belongings, that&apos;s theft. File a report.</li>
          <li><strong>File a complaint with FMCSA</strong> at 1-888-368-7238 or <a href="https://nccdb.fmcsa.dot.gov/nccdb/home.aspx" target="_blank" rel="noopener noreferrer">online</a>. This is for interstate moves.</li>
          <li><strong>Contact your state attorney general.</strong> For intrastate moves, your state AG office handles consumer complaints.</li>
          <li><strong>Dispute the charge.</strong> If you paid by credit card, file a chargeback with your bank.</li>
          <li><strong>Leave honest reviews.</strong> Warn others on Google, Yelp, and BBB. Detailed reviews with specifics help future customers avoid the same company.</li>
        </ol>
        <p>
          For binding estimates on interstate moves, the law is clear: the mover <strong>cannot charge more than the estimate</strong>. If they try, remind them of 49 CFR Part 375. If they still refuse, call FMCSA immediately.
        </p>

        <h2>The Bottom Line</h2>
        <p>
          Moving scams thrive because people are stressed, rushed, and don&apos;t know what to look for. Take an hour to verify your mover before you sign. Check their USDOT, read reviews, get an in-home estimate, and read the contract. That one hour of diligence can save you thousands of dollars and months of headaches.
        </p>
        <p>
          For pricing guidance so you know when a quote is suspiciously low, check our <Link href="/blog/movers-cost-2026-price-guide">2026 moving cost guide</Link>. And for budget-friendly options that are actually legitimate, read our <Link href="/blog/cheap-movers-near-me">cheap movers guide</Link>.
        </p>

        <h2 id="faq">Frequently Asked Questions</h2>

        <div className="space-y-6 not-prose mb-8">
          <div>
            <h3 className="font-semibold text-primary">How do I check if a moving company is legitimate?</h3>
            <p className="text-gray-700 mt-1">
              Verify their USDOT number at FMCSA.gov for interstate movers. Check Google, Yelp, and BBB reviews. Confirm they have a physical office and proper insurance. For local movers, check your state&apos;s DOT or PUC website.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-primary">What should I do if a mover holds my stuff hostage?</h3>
            <p className="text-gray-700 mt-1">
              File a police report, call FMCSA at 1-888-368-7238, contact your state attorney general, and dispute the charge with your credit card company. Document everything.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-primary">Are moving brokers safe to use?</h3>
            <p className="text-gray-700 mt-1">
              Some are legitimate, but they add risk since you don&apos;t control who actually moves your stuff. If using a broker, verify the actual carrier separately on FMCSA.gov.
            </p>
          </div>
        </div>
      </article>

      <section className="max-w-3xl mx-auto px-4 pb-12">
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-8 text-center">
          <h2 className="text-xl font-bold text-primary mb-2">Find Verified Movers You Can Trust</h2>
          <p className="text-gray-600 mb-4">
            Compare licensed, reviewed moving companies in your area.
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
