import {defineType, defineField} from 'sanity'

export const loginPage = defineType({
  name: 'loginPage',
  title: 'Página login',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', title: 'Título', initialValue: 'Login'}),
    defineField({
      name: 'subtitle',
      type: 'string',
      title: 'Subtítulo',
      initialValue: 'Bienvenido a nuestra plataforma',
    }),
    defineField({
      name: 'formHeading',
      type: 'string',
      title: 'Encabezado del formulario',
      initialValue: 'Inicia sesión',
    }),
    defineField({
      name: 'emailPlaceholder',
      type: 'string',
      title: 'Placeholder del email',
      initialValue: 'Correo electrónico',
    }),
    defineField({
      name: 'sendCodeButtonLabel',
      type: 'string',
      title: 'Botón "Enviar código"',
      initialValue: 'Enviar código',
    }),
    defineField({
      name: 'verifyCodeButtonLabel',
      type: 'string',
      title: 'Botón "Verificar"',
      initialValue: 'Verificar e iniciar sesión',
    }),
  ],
  preview: {
    prepare: () => ({title: 'Página login'}),
  },
})
