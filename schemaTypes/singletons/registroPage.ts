import {defineType, defineField} from 'sanity'

export const registroPage = defineType({
  name: 'registroPage',
  title: 'Página registro',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Título',
      initialValue: 'Registro fidelización',
    }),
    defineField({name: 'description', type: 'text', rows: 2, title: 'Descripción'}),
    defineField({
      name: 'zohoFormUrl',
      type: 'url',
      title: 'URL del formulario Zoho',
    }),
    defineField({name: 'seo', type: 'seo', title: 'SEO'}),
  ],
  preview: {
    prepare: () => ({title: 'Página registro'}),
  },
})
