import {defineType, defineField} from 'sanity'

export const featureCard = defineType({
  name: 'featureCard',
  title: 'Tarjeta de característica',
  type: 'object',
  fields: [
    defineField({
      name: 'icon',
      type: 'image',
      title: 'Ícono',
      options: {accept: 'image/svg+xml,image/png'},
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Título',
      validation: (r) => r.required(),
    }),
    defineField({name: 'description', type: 'text', rows: 3, title: 'Descripción'}),
    defineField({
      name: 'linkLabel',
      type: 'string',
      title: 'Texto del enlace',
      initialValue: 'Leer más',
    }),
    defineField({name: 'linkHref', type: 'string', title: 'URL del enlace'}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'description', media: 'icon'},
  },
})
