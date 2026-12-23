import type { Metadata } from 'next'
import { SITE_URL } from './site'

export const DEFAULT_OG_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Shaina Pauley - founder of Synestrology and co-founder of SlabCheck',
  type: 'image/png',
}

interface RouteMetadataArgs {
  title: string
  slug: string
  description: string
  ogTitle?: string
  ogDescription?: string
}

export function buildRouteMetadata({
  title,
  slug,
  description,
  ogTitle,
  ogDescription,
}: RouteMetadataArgs): Metadata {
  // Next replaces the root layout's openGraph and twitter objects instead of
  // merging them, so each route has to restate the shared fields.
  const shareTitle = ogTitle ?? title
  const shareDescription = ogDescription ?? description

  return {
    title,
    description,
    alternates: { canonical: slug },
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      url: `${SITE_URL}${slug}`,
      siteName: 'Shaina Pauley',
      type: 'website',
      locale: 'en_US',
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description: shareDescription,
      images: [DEFAULT_OG_IMAGE.url],
      creator: '@sha1napauley',
    },
  }
}
