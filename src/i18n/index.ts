import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import fr from './locales/fr.json';
import en from './locales/en.json';
import es from './locales/es.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
      es: { translation: es },
    },
    fallbackLng: 'fr',
    interpolation: {
      escapeValue: false,
    },
    // La langue ne se devine PAS d'après le navigateur (25/12/2026). Le site est
    // français, le corps des articles n'existe qu'en français : sans choix
    // enregistré, on sert le français. L'anglais et l'espagnol se choisissent au
    // sélecteur de l'en-tête, qui l'enregistre dans `localStorage`.
    //
    // Ce que `navigator` coûtait : Googlebot rend les pages en `en-US`, sans
    // stockage. Il recevait donc le titre, le `h1` et la description en anglais
    // par-dessus le HTML prérendu en français, sur un article français. Lu dans
    // la Search Console (« Tester l'URL active », HTML de la page testée).
    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
    },
  });

export default i18n;
