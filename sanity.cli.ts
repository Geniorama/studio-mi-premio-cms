import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'eq7vsxjb',
    dataset: 'production'
  },
  deployment: {
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/studio/latest-version-of-sanity#k47faf43faf56
     */
    autoUpdates: true,
    /**
     * Studio destino de `sanity deploy`. Sin esto el CLI pregunta a cuál
     * desplegar, así que falla en entornos no interactivos (CI) y corre el
     * riesgo de crear un studio nuevo en vez de actualizar el existente.
     * https://www.sanity.io/manage/project/eq7vsxjb/studios
     */
    appId: 'v756d8rklgfm3x30fh83w2uz',
  }
})
