import {seo} from './objects/seo'
import {linkItem} from './objects/linkItem'
import {hero} from './objects/hero'
import {featureCard} from './objects/featureCard'
import {socialLink} from './objects/socialLink'

import {voucher} from './documents/voucher'
import {legalPage} from './documents/legalPage'
import {redemption} from './documents/redemption'
import {adminUser} from './documents/adminUser'

import {siteSettings} from './singletons/siteSettings'
import {homePage} from './singletons/homePage'
import {catalogoPage} from './singletons/catalogoPage'
import {perfilPage} from './singletons/perfilPage'
import {extractosPage} from './singletons/extractosPage'
import {graciasPage} from './singletons/graciasPage'
import {registroPage} from './singletons/registroPage'
import {loginPage} from './singletons/loginPage'

export const SINGLETON_TYPES = [
  'siteSettings',
  'homePage',
  'catalogoPage',
  'perfilPage',
  'extractosPage',
  'graciasPage',
  'registroPage',
  'loginPage',
] as const

export const schemaTypes = [
  seo,
  linkItem,
  hero,
  featureCard,
  socialLink,
  voucher,
  legalPage,
  redemption,
  adminUser,
  siteSettings,
  homePage,
  catalogoPage,
  perfilPage,
  extractosPage,
  graciasPage,
  registroPage,
  loginPage,
]
