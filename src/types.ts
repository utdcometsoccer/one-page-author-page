export type Book = {
  title: string
  description: string
  url?: string
  cover?: string
}

export type SocialLink = {
  name: string
  url: string
}

export type SEOMetadata = {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  canonicalUrl?: string
  type?: string
}

export type FeaturedBook = {
  title: string
  subtitle?: string
  authorName: string
  description: string
  coverImageUrl: string
  coverImageAlt: string
  primaryCtaLabel: string
  primaryCtaUrl: string
  secondaryCtaLabel?: string
  secondaryCtaUrl?: string
  formats?: string[]
}

export type HomepageExperiment = {
  homepageHeroVariant?: 'control' | 'featured-book-hero'
}

export type AuthorData = {
  name: string
  welcome: string
  aboutMe: string
  headshot: string
  books?: Book[]
  copyright: string
  social?: SocialLink[]
  email?: string
  articles?: Article[]
  seo?: SEOMetadata
  featuredBook?: FeaturedBook
  experiment?: HomepageExperiment
}

export type LocaleHeaders = {
  welcome: string
  aboutMe: string
  myBooks: string
  loading?: string
  emailPrompt?: string
  contactMe?: string
  emailLinkText?: string
  learnMore?: string
  noEmail?: string
  switchToLight?: string
  switchToDark?: string
  articles?: string
  backToTop?: string
  installApp?: string
  notNow?: string
  errorTitle?: string
  errorMessage?: string
}

export type Article = {
  title: string
  url: string
  publication?: string
  date?: string
}
