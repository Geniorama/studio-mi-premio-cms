import {defineType, defineField} from 'sanity'

const REDEMPTION_STATUSES = [
  {title: 'Pendiente', value: 'pendiente'},
  {title: 'Procesada', value: 'procesada'},
  {title: 'Entregada', value: 'entregada'},
  {title: 'Cancelada', value: 'cancelada'},
  {title: 'Rechazada', value: 'rechazada'},
]

export const redemption = defineType({
  name: 'redemption',
  title: 'Redención',
  type: 'document',
  groups: [
    {name: 'zoho', title: 'Zoho'},
    {name: 'voucher', title: 'Bono'},
    {name: 'status', title: 'Estado y entrega'},
  ],
  fields: [
    // Zoho — identificadores reales devueltos por el CRM
    defineField({
      name: 'zohoRedemptionId',
      type: 'string',
      title: 'ID de redención en Zoho',
      description:
        'ID devuelto por POST https://www.zohoapis.com/crm/v6/Redenciones (campo data[].details.id)',
      group: 'zoho',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'zohoMembershipId',
      type: 'string',
      title: 'ID de membresía en Zoho',
      description:
        'ID del registro en el módulo Membresías (se envía como Redencion_Membresia al crear la redención)',
      group: 'zoho',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'email',
      type: 'string',
      title: 'Email del usuario',
      description: 'Coincide con el campo Name de Membresías en Zoho',
      group: 'zoho',
      validation: (r) => r.required().email(),
    }),
    defineField({
      name: 'pointsRedeemed',
      type: 'number',
      title: 'Puntos redimidos',
      description: 'Valor enviado como Puntos_a_Redimir en el POST a Zoho',
      group: 'zoho',
      validation: (r) => r.required().min(1),
    }),

    // Bono
    defineField({
      name: 'voucher',
      type: 'reference',
      title: 'Voucher redimido',
      to: [{type: 'voucher'}],
      group: 'voucher',
      validation: (r) => r.required(),
    }),

    // Estado y entrega
    defineField({
      name: 'status',
      type: 'string',
      title: 'Estado',
      options: {list: REDEMPTION_STATUSES, layout: 'radio'},
      initialValue: 'pendiente',
      group: 'status',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'redeemedAt',
      type: 'datetime',
      title: 'Fecha de redención',
      description: 'Usar el Created_Time devuelto por Zoho cuando exista',
      group: 'status',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'processedAt',
      type: 'datetime',
      title: 'Fecha de procesamiento',
      group: 'status',
    }),
    defineField({
      name: 'deliveryEmail',
      type: 'string',
      title: 'Email de entrega',
      description: 'Puede diferir del email del usuario',
      validation: (r) => r.email(),
      group: 'status',
    }),
    defineField({
      name: 'deliveryCode',
      type: 'string',
      title: 'Código / URL entregado',
      description: 'Código del cupón, URL u otro identificador entregado al usuario',
      group: 'status',
    }),
    defineField({
      name: 'termsAcceptedAt',
      type: 'datetime',
      title: 'Fecha de aceptación de T&C',
      group: 'status',
    }),
    defineField({
      name: 'adminNotes',
      type: 'text',
      rows: 3,
      title: 'Notas internas',
      description: 'Observaciones para soporte (no visibles al usuario)',
      group: 'status',
    }),
  ],
  orderings: [
    {
      title: 'Más recientes',
      name: 'recent',
      by: [{field: 'redeemedAt', direction: 'desc'}],
    },
    {
      title: 'Por estado',
      name: 'byStatus',
      by: [
        {field: 'status', direction: 'asc'},
        {field: 'redeemedAt', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {
      zohoId: 'zohoRedemptionId',
      email: 'email',
      voucherTitle: 'voucher.title',
      status: 'status',
      points: 'pointsRedeemed',
      media: 'voucher.image',
    },
    prepare: ({zohoId, email, voucherTitle, status, points, media}) => ({
      title: `${zohoId ?? '—'} · ${voucherTitle ?? '(sin voucher)'}`,
      subtitle: [email, status, points != null ? `-${points} pts` : null]
        .filter(Boolean)
        .join(' · '),
      media,
    }),
  },
})
