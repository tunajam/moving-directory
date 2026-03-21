import Link from 'next/link';
import { Metadata } from 'next';
import { config } from '@/lib/config';

export const metadata: Metadata = {
  title: `${config.industry.singular} Guides | ${config.name}`,
  description: `Helpful guides for ${config.industry.singular.toLowerCase()} — sizing, costs, tips, and more.`,
};

/**
 * Guides index. Add guide entries here as you create them.
 */
const GUIDES = [
  {
    slug: 'how-to-choose-moving-company',
    title: 'How to Choose a Moving Company',
    excerpt: 'DOT licensing, binding vs non-binding estimates, insurance options, red flags, and questions to ask.',
  },
  {
    slug: 'moving-checklist',
    title: 'Complete Moving Checklist: 8 Weeks to Moving Day',
    excerpt: 'Week-by-week timeline, packing tips, utility transfer guide, and everything you need before, during, and after.',
  },
  {
    slug: 'how-much-does-moving-cost',
    title: 'How Much Does Hiring Movers Cost in 2026?',
    excerpt: 'Local vs long-distance pricing, costs by home size, hidden fees, DIY vs full-service comparison, and how to save.',
  },
  {
    slug: 'long-distance-moving-guide',
    title: 'Long Distance Moving Guide: Everything You Need to Know',
    excerpt: 'Planning timelines, cost breakdowns by distance, interstate regulations, packing strategies, and delivery windows.',
  },
  {
    slug: 'packing-tips-for-moving',
    title: 'Packing Tips That Professional Movers Actually Use',
    excerpt: 'Room-by-room packing techniques, labeling systems, fragile item handling, and the mistakes that cause damage.',
  },
  {
    slug: 'moving-scams-to-avoid',
    title: 'Moving Scams: 8 Red Flags and How to Protect Yourself',
    excerpt: 'Hostage loads, lowball estimates, fake reviews, missing licenses, and what to do if you get scammed.',
  },
  {
    slug: 'apartment-moving-guide',
    title: 'Apartment Moving Guide: Tips for Renters',
    excerpt: 'Elevator reservations, security deposits, narrow hallways, lease timing, and apartment-specific moving logistics.',
  },
  {
    slug: 'getting-started',
    title: `Getting Started with ${config.industry.singular}`,
    excerpt: 'Everything you need to know before hiring a provider.',
  },
];

export default function GuidesIndex() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary via-primary-light to-primary-dark text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{config.industry.singular} Guides</h1>
          <p className="text-lg text-white/80">
            Everything you need to know about {config.industry.singular.toLowerCase()}.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="block bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-accent/50 transition-all"
            >
              <h2 className="text-lg font-bold text-primary mb-2">{guide.title}</h2>
              <p className="text-gray-600 text-sm">{guide.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
