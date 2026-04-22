import {defineType, defineField} from 'sanity'

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Red social',
  type: 'object',
  fields: [
    defineField({
      name: 'platform',
      type: 'string',
      title: 'Plataforma',
      options: {
        list: [
          {title: 'Facebook', value: 'facebook'},
          {title: 'Instagram', value: 'instagram'},
          {title: 'LinkedIn', value: 'linkedin'},
          {title: 'YouTube', value: 'youtube'},
          {title: 'X / Twitter', value: 'twitter'},
          {title: 'TikTok', value: 'tiktok'},
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'href',
      type: 'url',
      title: 'URL',
      validation: (r) => r.required(),
    }),
  ],
  preview: {
    select: {title: 'platform', subtitle: 'href'},
  },
})
