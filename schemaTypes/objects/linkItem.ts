import {defineType, defineField} from 'sanity'

export const linkItem = defineType({
  name: 'linkItem',
  title: 'Enlace',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      type: 'string',
      title: 'Etiqueta',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'href',
      type: 'string',
      title: 'URL',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'target',
      type: 'string',
      title: 'Apertura',
      options: {
        list: [
          {title: 'Misma pestaña', value: '_self'},
          {title: 'Nueva pestaña', value: '_blank'},
        ],
        layout: 'radio',
      },
      initialValue: '_self',
    }),
    defineField({
      name: 'requiresAuth',
      type: 'boolean',
      title: 'Solo visible con sesión iniciada',
      description: 'Mostrar este enlace únicamente cuando el usuario esté autenticado',
      initialValue: false,
    }),
  ],
  preview: {
    select: {title: 'label', subtitle: 'href'},
  },
})
