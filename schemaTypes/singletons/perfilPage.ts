import {defineType, defineField} from 'sanity'

export const perfilPage = defineType({
  name: 'perfilPage',
  title: 'Página de perfil',
  type: 'document',
  fields: [
    defineField({name: 'hero', type: 'hero', title: 'Hero'}),
    defineField({
      name: 'welcomeMessage',
      type: 'text',
      rows: 3,
      title: 'Mensaje de bienvenida',
    }),
    defineField({
      name: 'profileImage',
      type: 'image',
      title: 'Imagen lateral del perfil',
      options: {hotspot: true},
    }),
    defineField({
      name: 'suggestedBlock',
      title: 'Bloque "Elemento sugerido"',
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
      name: 'carouselLoadMoreLabel',
      type: 'string',
      title: 'Texto del botón del carrusel',
      initialValue: 'Ver más',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Página de perfil'}),
  },
})
