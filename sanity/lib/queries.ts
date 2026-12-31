import { defineQuery } from "next-sanity";


export const STARTUPS_QUERY =
  defineQuery(`*[_type == "post" && noIndex != true && !(lower(category) in ["football", "soccer", "sports", "worldcup2026", "world cup 2026"]) && defined(slug.current) && (!defined($category) || category == $category) && (!defined($search) || title match $search || category match $search || tags[] match $search || author->name match $search)] | order(_createdAt desc) {
        _id,
        title,
        slug,
        _createdAt,
        _updatedAt,
        author -> {
          _id, name, image, bio, username
        },
        views,
        description,
        seoTitle,
        seoDescription,
        noIndex,
        tags,
        category,
        mainImage
      }`)

export const STARTUP_BY_ID_QUERY =
  defineQuery(`*[_type == "post" && !(lower(category) in ["football", "soccer", "sports", "worldcup2026", "world cup 2026"]) && _id == $id][0]{
  _id,
  title,
  slug,
  _createdAt,
  _updatedAt,
  author -> {
    _id, name, username, image, bio, twitter, github, linkedin
  },
  views,
  description,
  seoTitle,
  seoDescription,
  noIndex,
  tags,
  category,
  mainImage,
  pitch,
  youtubeVideo,
  youtubeVideos[]{url, title, autoplay, muted, controls},
}`)

export const STARTUP_BY_SLUG_QUERY =
  defineQuery(`*[_type == "post" && !(lower(category) in ["football", "soccer", "sports", "worldcup2026", "world cup 2026"]) && slug.current == $slug][0]{
  _id,
  title,
  slug,
  _createdAt,
  _updatedAt,
  author -> {
    _id, name, username, image, bio, twitter, github, linkedin
  },
  views,
  description,
  seoTitle,
  seoDescription,
  noIndex,
  tags,
  category,
  mainImage,
  pitch,
  youtubeVideo,
  youtubeVideos[]{url, title, autoplay, muted, controls},
}`)

export const STARTUPS_BY_CATEGORY_QUERY =
  defineQuery(`*[_type == "post" && noIndex != true && !(lower(category) in ["football", "soccer", "sports", "worldcup2026", "world cup 2026"]) && category == $category && _id != $id && defined(slug.current)] | order(_createdAt desc) {
    _id,
    title,
    slug,
    _createdAt,
    author -> {
      _id, name, image, bio, username
    },
    views,
    description,
    category,
    mainImage
  }[0...3]`)

export const STARTUP_VIEWS_QUERY = defineQuery(`
  *[_type == "post" && _id == $id][0]{
      _id, views
  }
`)

export const STARTUP_CATEGORIES_QUERY = defineQuery(`*[_type == "post" && noIndex != true && !(lower(category) in ["football", "soccer", "sports", "worldcup2026", "world cup 2026"]) && defined(category)]{category}`)

export const AUTHORS_QUERY = defineQuery(`*[_type == "author"] | order(name asc){_id, name, username, bio, image}`)

export const AUTHOR_BY_ID_QUERY = defineQuery(`*[_type == "author" && _id == $id][0]{_id, name, username, bio, image}`)

export const SITE_SETTINGS_QUERY = defineQuery(`*[_type == "siteSettings" && _id == "siteSettings"][0]{
  siteName,
  seoTitle,
  seoDescription,
  homeEyebrow,
  homeTitle,
  homeDescription,
  aboutTitle,
  aboutDescription,
  aboutTopics,
  aboutWhyTitle,
  aboutWhyDescription,
  contactTitle,
  contactDescription,
  contactNoteTitle,
  contactNoteDescription,
  homepageYouTube{url, title, autoplay, muted, controls},
  homepageYouTubeVideos[]{url, title, autoplay, muted, controls},
  sponsoredLinks[]{title, sponsor, description, url, image{asset, alt}, placement, active},
  footerDescription,
  newsletterTitle,
  newsletterDescription,
  contactEmail,
  githubUrl,
  xUrl,
  adsEnabled,
  adsensePublisherId,
  homeTopAdSlot,
  feedInlineAdSlot,
  articleAdSlot,
  additionalAdSlots[]{_key, label, slotId, placement}
}`)

export const STARTUPS_BY_AUTHOR_QUERY = defineQuery(`*[_type == "post" && noIndex != true && !(lower(category) in ["football", "soccer", "sports", "worldcup2026", "world cup 2026"]) && author._ref == $id] | order(_createdAt desc) {
        _id,
        title,
        slug,
        _createdAt,
        author -> {
          _id, name, image, bio, username
        },
        views,
        description,
        category,
        mainImage
      }`)
