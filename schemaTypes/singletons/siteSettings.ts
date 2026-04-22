import {defineType, defineField} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Configuración del sitio',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      title: 'Nombre del sitio',
      initialValue: 'Mi Premio',
    }),
    defineField({name: 'logo', type: 'image', title: 'Logo principal'}),
    defineField({name: 'logoDark', type: 'image', title: 'Logo oscuro (footer)'}),
    defineField({
      name: 'headerNav',
      type: 'array',
      title: 'Menú principal (header)',
      of: [{type: 'linkItem'}],
    }),
    defineField({
      name: 'footerColumn1',
      type: 'array',
      title: 'Footer · Columna 1',
      of: [{type: 'linkItem'}],
    }),
    defineField({
      name: 'footerColumn2',
      type: 'array',
      title: 'Footer · Columna 2',
      of: [{type: 'linkItem'}],
    }),
    defineField({
      name: 'socialLinks',
      type: 'array',
      title: 'Redes sociales',
      of: [{type: 'socialLink'}],
    }),
    defineField({
      name: 'footerCopyright',
      type: 'string',
      title: 'Texto de copyright',
    }),
    defineField({name: 'defaultSeo', type: 'seo', title: 'SEO por defecto'}),
  ],
  preview: {
    prepare: () => ({title: 'Configuración del sitio'}),
  },
})
