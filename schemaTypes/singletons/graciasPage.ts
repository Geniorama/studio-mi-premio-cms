import {defineType, defineField} from 'sanity'

export const graciasPage = defineType({
  name: 'graciasPage',
  title: 'Página gracias',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Título',
      initialValue: '¡Gracias!',
    }),
    defineField({name: 'body', type: 'text', rows: 4, title: 'Texto'}),
    defineField({
      name: 'image',
      type: 'image',
      title: 'Imagen',
      options: {hotspot: true},
    }),
    defineField({
      name: 'buttonText',
      type: 'string',
      title: 'Texto del botón',
      initialValue: 'Volver al inicio',
    }),
    defineField({
      name: 'buttonLink',
      type: 'string',
      title: 'Enlace del botón',
      initialValue: '/',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Página gracias'}),
  },
})
