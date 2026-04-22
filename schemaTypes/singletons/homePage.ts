import {defineType, defineField} from 'sanity'

export const homePage = defineType({
  name: 'homePage',
  title: 'Página de inicio',
  type: 'document',
  fields: [
    defineField({name: 'hero', type: 'hero', title: 'Hero'}),
    defineField({
      name: 'featuresSection',
      title: 'Sección "Snap photos"',
      type: 'object',
      fields: [
        defineField({name: 'title', type: 'string', title: 'Título'}),
        defineField({
          name: 'items',
          type: 'array',
          title: 'Tarjetas',
          of: [{type: 'featureCard'}],
        }),
      ],
    }),
    defineField({
      name: 'contentBlock',
      title: 'Bloque imagen + texto',
      type: 'object',
      fields: [
        defineField({name: 'title', type: 'string', title: 'Título'}),
        defineField({name: 'body', type: 'text', rows: 5, title: 'Texto'}),
        defineField({
          name: 'image',
          type: 'image',
          title: 'Imagen',
          options: {hotspot: true},
        }),
        defineField({name: 'buttonText', type: 'string', title: 'Texto del botón'}),
        defineField({name: 'buttonLink', type: 'string', title: 'Enlace del botón'}),
      ],
    }),
    defineField({name: 'seo', type: 'seo', title: 'SEO'}),
  ],
  preview: {
    prepare: () => ({title: 'Página de inicio'}),
  },
})
