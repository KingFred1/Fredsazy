import { type SchemaTypeDefinition } from 'sanity'
import { author } from './author'
import { Post } from './PostType'
import { SiteSettings } from './SiteSettings'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [author, Post, SiteSettings],
}
