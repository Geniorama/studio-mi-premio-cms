# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start the Studio locally (default: http://localhost:3333).
- `npm run build` — produce a production build of the Studio.
- `npm run deploy` — deploy the Studio to Sanity's hosted studio URL.
- `npm run deploy-graphql` — deploy the GraphQL API for the current dataset.
- `npx eslint .` — lint (config extends `@sanity/eslint-config-studio`).
- `npx tsc --noEmit` — type-check without emitting.

No test runner is configured.

## Architecture

Sanity Studio v5 connected to project `eq7vsxjb`, dataset `production`. The IDs are duplicated in `sanity.config.ts` and `sanity.cli.ts` — keep them in sync if changed. `deployment.autoUpdates: true` in `sanity.cli.ts` means deployed studios pull the latest Sanity runtime automatically.

This Studio is the CMS for the Next.js frontend at `../web-mi-premio` (not in this repo). All editable content surfaces in that app are modeled here.

### Schema organization

`schemaTypes/` is split by role:

- `objects/` — reusable inline types (`seo`, `linkItem`, `hero`, `featureCard`, `socialLink`). Never top-level documents.
- `documents/` — collection documents the editor creates many of (`voucher`, `legalPage`).
- `singletons/` — one-instance documents (`siteSettings`, `homePage`, `catalogoPage`, `perfilPage`, `extractosPage`, `graciasPage`, `registroPage`, `loginPage`). Each singleton's document ID equals its schema type name.

`schemaTypes/index.ts` aggregates everything into `schemaTypes` and also exports `SINGLETON_TYPES` (the source of truth for singleton IDs). **When adding a new singleton**: create the file under `schemaTypes/singletons/`, add it to both the `schemaTypes` array and `SINGLETON_TYPES` in `schemaTypes/index.ts`, and add an entry to `structure.ts`.

### Desk structure and singleton enforcement

`structure.ts` defines the desk: "Ajustes" (site settings), "Páginas" (page singletons), then the voucher and legal-page collections. `sanity.config.ts` uses `SINGLETON_TYPES` to:

1. Strip initial templates for singleton types (so "Create new" lists don't offer duplicates).
2. Remove `duplicate`/`delete` document actions on singleton types.
3. Filter them out of the global "new document" menu.

If a singleton is renamed or moved, update `SINGLETON_TYPES`, `structure.ts`, and — because the document ID equals the schema type name — any existing content will need to be migrated or re-created.

### Content model (what maps to what)

- `voucher` — the offers shown in `/catalogo`, `/catalogo/[id]`, and the carousel on `/perfil`. `featuredInPerfil` controls inclusion in the profile carousel.
- `legalPage` — `/terminos-y-condiciones`, `/politicas-de-privacidad`, driven by `slug.current`.
- `siteSettings` — header nav, footer columns, social links, logos, default SEO.
- Page singletons mirror the views in the Next app one-to-one (`HomeView`, `CatalogoView`, `PerfilAfiliadoView`, etc.). `hero` object is reused across pages.

## Conventions

Prettier settings (in `package.json`): no semicolons, single quotes, no bracket spacing, 100-char lines. Match these when writing/editing TS/TSX.
