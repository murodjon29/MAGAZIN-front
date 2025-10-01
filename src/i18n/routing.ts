import {defineRouting} from 'next-intl/routing';
 
export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['uz', 'ru'],
 
  localePrefix: 'as-needed',
  // Used when no locale matches
  defaultLocale: 'uz'
});