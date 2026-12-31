import { defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons";

export const Post = defineType({
  name: "post",
  title: "Post",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
      },
    }),
    defineField({
      name: "author",
      type: "reference",
      to: { type: "author" },
    }),
    defineField({
      name: "views",
      type: "number",
    }),
    defineField({
      name: "description",
      type: "text",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO title override",
      type: "string",
      description: "Optional title used in search and social previews.",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO description override",
      type: "text",
      rows: 3,
      description: "Optional search description; aim for roughly 150–160 characters.",
    }),
    defineField({
      name: "noIndex",
      title: "Hide from search engines",
      type: "boolean",
      initialValue: false,
      description: "Enable only for private, duplicate, or temporary content.",
    }),
    defineField({
      name: "category",
      type: "string",
      validation: (Rule) =>
        Rule.min(1).max(20).required().error("Please enter a category"),
    }),
    defineField({
      name: "tags",
      title: "Topics and keywords",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "mainImage",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alternative text",
        }),
        defineField({ name: "caption", title: "Caption", type: "string" }),
      ],
    }),
    defineField({
      name: "pitch",
      type: "markdown",
    }),
    defineField({
      name: "youtubeVideo",
      title: "YouTube video",
      type: "object",
      fields: [
        defineField({
          name: "url",
          title: "YouTube URL",
          type: "url",
          validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }),
        }),
        defineField({ name: "title", title: "Accessible video title", type: "string" }),
        defineField({ name: "autoplay", title: "Autoplay when article loads", type: "boolean", initialValue: false }),
        defineField({ name: "muted", title: "Start muted", type: "boolean", initialValue: true }),
        defineField({ name: "controls", title: "Show player controls", type: "boolean", initialValue: true }),
      ],
    }),
    defineField({
      name: "youtubeVideos",
      title: "More YouTube videos",
      description: "Add multiple videos to this article. Videos appear after the article’s main image.",
      type: "array",
      of: [{
        type: "object",
        fields: [
          defineField({ name: "url", title: "YouTube URL", type: "url", validation: (Rule) => Rule.uri({ scheme: ["http", "https"] }).required() }),
          defineField({ name: "title", title: "Accessible video title", type: "string", validation: (Rule) => Rule.required() }),
          defineField({ name: "autoplay", title: "Autoplay when loaded", type: "boolean", initialValue: false }),
          defineField({ name: "muted", title: "Start muted", type: "boolean", initialValue: true }),
          defineField({ name: "controls", title: "Show player controls", type: "boolean", initialValue: true }),
        ],
        preview: { select: { title: "title", subtitle: "url" } },
      }],
    }),
  ],
});
