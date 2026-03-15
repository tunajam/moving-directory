import Link from 'next/link';
import { Metadata } from 'next';
import { config, t } from '@/lib/config';

export const metadata: Metadata = {
  title: t(config.blog.title, { industry: config.industry.singular }) + ` | ${config.name}`,
  description: t(config.blog.description, { industry: config.industry.singular }),
};

/**
 * Blog post registry.
 * Add entries here when you create new blog posts in blog/[slug]/page.tsx.
 */
const POSTS = [
  {
    slug: 'moving-checklist-30-days',
    title: 'Moving Checklist: 30 Days Before Your Move',
    excerpt:
      'Week-by-week moving checklist covering everything from booking movers to unpacking. Never miss a step.',
    date: 'March 15, 2026',
    readTime: '10 min read',
    category: 'Planning',
  },
  {
    slug: 'best-time-to-move',
    title: 'Best Time of Year to Move (and Save Money)',
    excerpt:
      'Moving in winter or mid-week can save you 20–30%. Month-by-month breakdown of demand, pricing, and savings.',
    date: 'March 15, 2026',
    readTime: '8 min read',
    category: 'Tips',
  },
  {
    slug: 'how-to-avoid-moving-scams',
    title: 'How to Avoid Moving Scams: 10 Red Flags to Watch For',
    excerpt:
      '10 red flags that signal a moving scam, how to verify any mover, and what to do if you get scammed.',
    date: 'March 15, 2026',
    readTime: '9 min read',
    category: 'Safety',
  },
  {
    slug: 'local-vs-long-distance-moving',
    title: 'Local vs Long Distance Moving: Key Differences',
    excerpt:
      'Local moves are hourly, long distance is weight-based. Full comparison of pricing, timelines, and regulations.',
    date: 'March 15, 2026',
    readTime: '8 min read',
    category: 'Guides',
  },
  {
    slug: 'movers-cost-2026-price-guide',
    title: 'How Much Do Movers Cost in 2026? Complete Price Guide',
    excerpt:
      'Full 2026 moving cost breakdown by home size, distance, and service type. Local $400–$2,500, long distance $2,500–$12,000+.',
    date: 'March 15, 2026',
    readTime: '9 min read',
    category: 'Pricing',
  },
  {
    slug: 'moving-company-cost',
    title: 'Moving Company Cost in 2026: By Move Type, Home Size & Services',
    excerpt:
      'Local moves average $400–$2,500, long distance $2,500–$10,000+. Full breakdown by move type, home size, and packing services.',
    date: 'February 19, 2026',
    readTime: '10 min read',
    category: 'Pricing',
  },
  {
    slug: 'how-much-do-movers-cost',
    title: 'How Much Do Movers Cost? Hourly Rates, Flat Rates & Hidden Fees',
    excerpt:
      'Movers charge $25–$50/hr per person. Here\'s the full breakdown of hourly vs flat rates, hidden fees, and a tipping guide.',
    date: 'February 19, 2026',
    readTime: '11 min read',
    category: 'Pricing',
  },
  {
    slug: 'cheap-movers-near-me',
    title: 'Cheap Movers Near Me: Budget Options Compared',
    excerpt:
      'Every budget option compared — DIY, pods, labor-only, full-service — plus 10 money-saving tips and scam avoidance.',
    date: 'February 19, 2026',
    readTime: '12 min read',
    category: 'Tips',
  },
];

export default function BlogIndex() {
  const blogTitle = t(config.blog.title, { industry: config.industry.singular });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: blogTitle,
    url: `https://${config.domain}/blog`,
    description: t(config.blog.description, { industry: config.industry.singular }),
    publisher: {
      '@type': 'Organization',
      name: config.name,
      url: `https://${config.domain}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-gradient-to-br from-primary via-primary-light to-primary-dark text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{blogTitle}</h1>
          <p className="text-lg text-white/80">
            {t(config.blog.description, { industry: config.industry.singular })}
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-8">
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:border-accent/50 transition-all"
            >
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                <span className="bg-accent/10 text-accent-dark px-2 py-0.5 rounded font-medium text-xs">
                  {post.category}
                </span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="text-xl font-bold text-primary mb-2">{post.title}</h2>
              <p className="text-gray-600">{post.excerpt}</p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12 bg-gray-50 rounded-xl p-8">
          <h2 className="text-xl font-bold text-primary mb-2">Looking for Prices in Your City?</h2>
          <p className="text-gray-600 mb-4">
            Compare {config.industry.singular.toLowerCase()} prices from local {config.industry.companyNounPlural}.
          </p>
          <Link
            href="/"
            className="inline-block bg-accent text-primary font-semibold px-6 py-3 rounded-lg hover:bg-accent-dark transition-colors"
          >
            Compare Prices Now
          </Link>
        </div>
      </section>
    </>
  );
}
