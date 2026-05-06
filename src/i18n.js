import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import Backend from 'i18next-http-backend'

export const LANG_LIST = [
  {
    lang: 'en-US',
    name: 'English',
  },
  {
    lang: 'zh-CN',
    name: '简体中文',
  },
  {
    lang: 'zh-TW',
    name: '繁體中文',
  },
  {
    lang: 'es-ES',
    name: 'Español',
  },
  {
    lang: 'pt-BR',
    name: 'Português',
  },
  {
    lang: 'tr-TR',
    name: 'Türkçe',
  },
]

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    ns: [
      'translation',
      'faucet',
      'litepaper',
      'odyssey',
      'referral',
      'new-referral',
      'galactic',
      'loyalty',
      'confirm',
      'grid',
      'affiliate',
      'promotion',
      'goat',
      'error',
      'ai',
    ],
    defaultNS: 'translation',
    fallbackLng: 'en-US',
    load: 'currentOnly',
    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
      queryStringParams: {
        t: import.meta.env.VITE_BUILD_TIME || Date.now(),
      },
    },
    preload: ['en-US'],
  })

export default i18n
