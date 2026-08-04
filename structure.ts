import type {StructureResolver} from 'sanity/structure'

const SINGLETONS: {id: string; title: string}[] = [
  {id: 'siteSettings', title: 'Configuración del sitio'},
  {id: 'homePage', title: 'Página de inicio'},
  {id: 'catalogoPage', title: 'Página catálogo'},
  {id: 'perfilPage', title: 'Página de perfil'},
  {id: 'extractosPage', title: 'Página extractos'},
  {id: 'graciasPage', title: 'Página gracias'},
  {id: 'registroPage', title: 'Página registro'},
  {id: 'loginPage', title: 'Página login'},
]

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Contenido')
    .items([
      S.listItem()
        .title('Ajustes')
        .child(
          S.list()
            .title('Ajustes')
            .items(
              SINGLETONS.filter((s) => s.id === 'siteSettings').map(({id, title}) =>
                S.listItem()
                  .title(title)
                  .id(id)
                  .child(S.document().schemaType(id).documentId(id).title(title)),
              ),
            ),
        ),
      S.divider(),
      S.listItem()
        .title('Páginas')
        .child(
          S.list()
            .title('Páginas')
            .items(
              SINGLETONS.filter((s) => s.id !== 'siteSettings').map(({id, title}) =>
                S.listItem()
                  .title(title)
                  .id(id)
                  .child(S.document().schemaType(id).documentId(id).title(title)),
              ),
            ),
        ),
      S.divider(),
      S.documentTypeListItem('voucher').title('Vouchers / Ofertas'),
      S.documentTypeListItem('redemption').title('Redenciones'),
      S.documentTypeListItem('legalPage').title('Páginas legales'),
      S.divider(),
      S.documentTypeListItem('adminUser').title('Administradores del panel'),
    ])
