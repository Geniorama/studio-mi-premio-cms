import {defineType, defineField} from 'sanity'

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({name: 'title', type: 'string', title: 'Título'}),
    defineField({name: 'description', type: 'text', rows: 3, title: 'Descripción'}),
    defineField({
      name: 'ogImage',
      type: 'image',
      title: 'Imagen Open Graph',
      options: {hotspot: true},
    }),
  ],
})
