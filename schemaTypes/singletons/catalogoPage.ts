import {defineType, defineField} from 'sanity'

export const catalogoPage = defineType({
  name: 'catalogoPage',
  title: 'Página catálogo',
  type: 'document',
  fields: [
    defineField({name: 'hero', type: 'hero', title: 'Hero'}),
    defineField({
      name: 'loadMoreLabel',
      type: 'string',
      title: 'Texto del botón "Ver más"',
      initialValue: 'Ver más',
    }),
    defineField({name: 'seo', type: 'seo', title: 'SEO'}),
  ],
  preview: {
    prepare: () => ({title: 'Página catálogo'}),
  },
})
