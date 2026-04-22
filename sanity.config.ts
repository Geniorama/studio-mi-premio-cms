import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes, SINGLETON_TYPES} from './schemaTypes'
import {structure} from './structure'

const SINGLETON_SET = new Set<string>(SINGLETON_TYPES)

export default defineConfig({
  name: 'default',
  title: 'Mi Premio CMS',

  projectId: 'eq7vsxjb',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool()],

  schema: {
    types: schemaTypes,
    templates: (prev) => prev.filter(({schemaType}) => !SINGLETON_SET.has(schemaType)),
  },

  document: {
    actions: (input, context) =>
      SINGLETON_SET.has(context.schemaType)
        ? input.filter(({action}) => action !== 'duplicate' && action !== 'delete')
        : input,
    newDocumentOptions: (prev, {creationContext}) =>
      creationContext.type === 'global'
        ? prev.filter(({templateId}) => !SINGLETON_SET.has(templateId))
        : prev,
  },
})
