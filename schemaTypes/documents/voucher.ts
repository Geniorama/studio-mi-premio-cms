import {defineType, defineField} from 'sanity'

export const voucher = defineType({
  name: 'voucher',
  title: 'Voucher / Oferta',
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
      options: {source: 'title', maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'image',
      type: 'image',
      title: 'Imagen',
      options: {hotspot: true},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'shortDescription',
      type: 'text',
      rows: 2,
      title: 'Descripción corta',
    }),
    defineField({
      name: 'terms',
      type: 'array',
      title: 'Términos y condiciones',
      of: [{type: 'block'}],
    }),
    defineField({name: 'priceCOP', type: 'number', title: 'Precio (COP)'}),
    defineField({name: 'pointsValue', type: 'number', title: 'Valor en puntos'}),
    defineField({name: 'deliveryTime', type: 'string', title: 'Tiempo de entrega'}),
    defineField({name: 'validUntil', type: 'date', title: 'Válido hasta'}),
    defineField({
      name: 'category',
      type: 'string',
      title: 'Categoría',
      options: {
        list: [
          {title: 'Experiencia', value: 'experiencia'},
          {title: 'Producto', value: 'producto'},
          {title: 'Descuento', value: 'descuento'},
        ],
      },
    }),
    defineField({
      name: 'featuredInPerfil',
      type: 'boolean',
      title: 'Destacar en perfil',
      description: 'Incluir en el carrusel de la página de perfil',
      initialValue: false,
    }),
    defineField({
      name: 'stackable',
      type: 'boolean',
      title: 'Acumulable',
      description: 'Indica si el bono puede combinarse con otros descuentos o beneficios',
      initialValue: false,
    }),
    defineField({
      name: 'active',
      type: 'boolean',
      title: 'Activo',
      initialValue: true,
    }),
    defineField({name: 'order', type: 'number', title: 'Orden manual'}),
  ],
  orderings: [
    {title: 'Orden manual', name: 'orderAsc', by: [{field: 'order', direction: 'asc'}]},
    {title: 'Más recientes', name: 'createdDesc', by: [{field: '_createdAt', direction: 'desc'}]},
    {title: 'Puntos (menor a mayor)', name: 'pointsAsc', by: [{field: 'pointsValue', direction: 'asc'}]},
  ],
  preview: {
    select: {title: 'title', category: 'category', active: 'active', media: 'image'},
    prepare: ({title, category, active, media}) => ({
      title,
      subtitle: [category, active === false ? 'INACTIVO' : null].filter(Boolean).join(' · '),
      media,
    }),
  },
})
