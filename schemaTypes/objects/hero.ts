import {defineType, defineField} from 'sanity'

export const hero = defineType({
  name: 'hero',
  title: 'Hero',
  type: 'object',
  fields: [
    defineField({name: 'title', type: 'string', title: 'Título'}),
    defineField({name: 'subtitle', type: 'string', title: 'Subtítulo'}),
    defineField({name: 'description', type: 'text', rows: 3, title: 'Descripción'}),
    defineField({
      name: 'image',
      type: 'image',
      title: 'Imagen principal',
      options: {hotspot: true},
    }),
    defineField({
      name: 'backgroundImage',
      type: 'image',
      title: 'Imagen de fondo',
      options: {hotspot: true},
    }),
    defineField({name: 'buttonText', type: 'string', title: 'Texto del botón'}),
    defineField({name: 'buttonLink', type: 'string', title: 'Enlace del botón'}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'subtitle', media: 'image'},
  },
})
