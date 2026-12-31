import {UserIcon} from '@sanity/icons'
import {defineField, defineType} from "sanity";

export const author =  defineType({
    name: "author",
    title: "Author",
    type: "document",
    icon: UserIcon,
    fields: [
      defineField({
        name: "id",
        type: "number",
      }),
      defineField({
        name: "name",
        type: "string",
      }),
      defineField({
        name: "username",
        type: "string",
      }),
      defineField({
        name: "email",
        type: "string",
      }),
      defineField({
        name: "image",
        type: 'image',
      options: {
        hotspot: true,
      },
      }),
      defineField({
        name: "bio",
        type: "text",
      }),
      defineField({ name: "twitter", title: "X / Twitter username", type: "string" }),
      defineField({ name: "github", title: "GitHub username", type: "string" }),
      defineField({ name: "linkedin", title: "LinkedIn username", type: "string" }),
    ],
    preview: {
      select: {
        title: "name",
      },
    },
  });