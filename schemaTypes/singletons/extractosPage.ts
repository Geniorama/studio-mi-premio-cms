import {defineType, defineField} from 'sanity'

export const extractosPage = defineType({
  name: 'extractosPage',
  title: 'Página extractos',
  type: 'document',
  fields: [
    defineField({name: 'hero', type: 'hero', title: 'Hero'}),
    defineField({
      name: 'motivationBlock',
      title: 'Bloque de motivación',
      type: 'object',
      fields: [
        defineField({name: 'title', type: 'string', title: 'Título'}),
        defineField({name: 'body', type: 'text', rows: 4, title: 'Texto'}),
        defineField({
          name: 'image',
          type: 'image',
          title: 'Imagen',
          options: {hotspot: true},
        }),
      ],
    }),
    defineField({
      name: 'infoBlocks',
      title: 'Bloques informativos',
      description: 'Los dos bloques de texto que aparecen antes de las tablas',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'infoBlock',
          fields: [
            defineField({name: 'title', type: 'string', title: 'Título'}),
            defineField({name: 'body', type: 'text', rows: 3, title: 'Texto'}),
          ],
          preview: {select: {title: 'title', subtitle: 'body'}},
        },
      ],
      validation: (r) => r.max(2),
    }),
  ],
  preview: {
    prepare: () => ({title: 'Página extractos'}),
  },
})
