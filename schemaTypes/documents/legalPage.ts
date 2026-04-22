import {defineType, defineField} from 'sanity'

export const legalPage = defineType({
  name: 'legalPage',
  title: 'Página legal',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Título',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      title: 'Slug',
      description: "Por ejemplo: 'terminos-y-condiciones' o 'politicas-de-privacidad'",
      options: {source: 'title', maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({name: 'updatedAt', type: 'date', title: 'Última actualización'}),
    defineField({
      name: 'body',
      type: 'array',
      title: 'Contenido',
      of: [{type: 'block'}],
      validation: (r) => r.required(),
    }),
    defineField({name: 'seo', type: 'seo', title: 'SEO'}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'slug.current'},
  },
})
