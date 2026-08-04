import {defineType, defineField} from 'sanity'

/**
 * Quién puede entrar al panel administrativo de `../web-mi-premio` (`/admin`).
 *
 * Los administradores NO son afiliados: no existen en Zoho CRM y el acceso no
 * depende del CRM sino de estos documentos. El panel busca por correo con
 * `lower(email) == $email && active == true`, así que:
 *
 * - Solo cuenta el documento **publicado**: un borrador no da acceso.
 * - Desmarcar "Activo" revoca el acceso de inmediato, sin esperar a que
 *   expire la sesión de esa persona.
 */
const ADMIN_ROLES = [
  {title: 'Propietario', value: 'owner'},
  {title: 'Administrador', value: 'admin'},
  {title: 'Consulta', value: 'viewer'},
]

export const adminUser = defineType({
  name: 'adminUser',
  title: 'Administrador del panel',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      title: 'Nombre',
      description: 'Se muestra en la barra lateral del panel',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'email',
      type: 'string',
      title: 'Correo electrónico',
      description:
        'A este correo llega el código de acceso. Debe ser único: si dos documentos comparten el mismo correo, el panel concede el rol de menor privilegio.',
      validation: (r) => r.required().email(),
    }),
    defineField({
      name: 'role',
      type: 'string',
      title: 'Rol',
      description:
        'Registrado para uso futuro: hoy todos los administradores activos ven los mismos informes.',
      options: {list: ADMIN_ROLES, layout: 'radio'},
      initialValue: 'viewer',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'active',
      type: 'boolean',
      title: 'Activo',
      description: 'Desmárcalo para revocar el acceso al panel de inmediato',
      initialValue: true,
    }),
  ],
  orderings: [
    {
      title: 'Nombre (A-Z)',
      name: 'byName',
      by: [{field: 'name', direction: 'asc'}],
    },
  ],
  preview: {
    select: {name: 'name', email: 'email', role: 'role', active: 'active'},
    prepare: ({name, email, role, active}) => {
      const roleTitle = ADMIN_ROLES.find(({value}) => value === role)?.title ?? role
      return {
        title: active === false ? `${name} (inactivo)` : name,
        subtitle: [email, roleTitle].filter(Boolean).join(' · '),
      }
    },
  },
})
