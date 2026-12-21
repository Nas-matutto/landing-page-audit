import { MetadataRoute } from 'next'
import { AUTHORS } from '@/lib/authors'
import { CATEGORIES, getAllPostsSorted, getPostsByCategory } from '@/lib/blog'
import { GUIDES } from '@/lib/guides'
import { comparePath, getLiveComparisons } from '@/lib/compare'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://talktomedata.com'
  // lastModified is the date a page's content last changed, not today's date:
  // a sitemap that always says "updated today" teaches Google to ignore it.

  return [
    // Core pages
    {
      url: baseUrl,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date('2026-10-01'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/free-tools`,
      lastModified: new Date('2026-11-03'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/free-guides`,
      lastModified: new Date('2026-11-12'),
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    // Free guides, generated from lib/guides.ts
    ...GUIDES.map(guide => ({
      url: `${baseUrl}/free-guides/${guide.slug}`,
      lastModified: new Date(guide.dateModified),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    {
      url: `${baseUrl}/free-tools/calculator`,
      lastModified: new Date('2026-05-31'),
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/free-tools/workflow-mapper`,
      lastModified: new Date('2026-07-23'),
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/free-tools/brand-guidelines`,
      lastModified: new Date('2026-07-24'),
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/free-tools/social-media-analyzer`,
      lastModified: new Date('2026-10-16'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/free-tools/ai-learning-game`,
      lastModified: new Date('2026-09-28'),
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/agents`,
      lastModified: new Date('2026-11-03'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },

    // Agent detail pages
    {
      url: `${baseUrl}/agents/social-media`,
      lastModified: new Date('2026-06-25'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents/lead-finder`,
      lastModified: new Date('2026-06-25'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents/data-entry-reporting`,
      lastModified: new Date('2026-10-04'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents/customer-support`,
      lastModified: new Date('2026-06-25'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents/website-manager`,
      lastModified: new Date('2026-10-06'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents/real-estate-agent`,
      lastModified: new Date('2026-10-01'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents/invoice-processing`,
      lastModified: new Date('2026-06-30'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents/seo-geo`,
      lastModified: new Date('2026-07-16'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents/ai-sdr-agent`,
      lastModified: new Date('2026-11-03'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/agents/social-listening`,
      lastModified: new Date('2026-11-03'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/watch-demo`,
      lastModified: new Date('2026-10-06'),
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/book-demo`,
      lastModified: new Date('2026-11-03'),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(getAllPostsSorted()[0].datePublished),
      changeFrequency: 'weekly',
      priority: 0.7,
    },

    // Blog posts, topic hubs and author pages — generated from lib/blog.ts
    ...getAllPostsSorted().map(post => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.dateModified),
      changeFrequency: 'monthly' as const,
      priority: post.pillar ? 0.9 : post.category === 'conversion-optimization' ? 0.6 : 0.8,
    })),
    ...CATEGORIES.map(category => ({
      url: `${baseUrl}/blog/category/${category.id}`,
      lastModified: new Date(getPostsByCategory(category.id)[0].dateModified),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    ...Object.keys(AUTHORS).map(id => ({
      url: `${baseUrl}/blog/author/${id}`,
      changeFrequency: 'monthly' as const,
      priority: 0.4,
    })),

    // Comparison pages: only the ones Nas has reviewed (lib/compare.ts).
    ...(getLiveComparisons().length > 0
      ? [
          { url: `${baseUrl}/compare`, changeFrequency: 'monthly' as const, priority: 0.7 },
          ...getLiveComparisons().map(c => ({
            url: `${baseUrl}${comparePath(c.slug)}`,
            lastModified: new Date(c.dateModified),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
          })),
        ]
      : []),

    {
      url: `${baseUrl}/about`,
      lastModified: new Date('2026-11-16'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/support`,
      lastModified: new Date('2026-10-04'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/documentation`,
      lastModified: new Date('2026-12-21'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/documentation/claude`,
      lastModified: new Date('2026-12-21'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/documentation/chatgpt`,
      lastModified: new Date('2026-12-21'),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/redeem`,
      lastModified: new Date('2026-11-10'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },

    // Legal
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/data-deletion`,
      lastModified: new Date('2026-09-29'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms-of-service`,
      lastModified: new Date('2026-11-27'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
