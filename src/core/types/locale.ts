// free signals: https://194-242-56-10.sslip.io/m/gh
export const LOCALES = Object.freeze(['en', 'vi'] as const)

export type Locale = (typeof LOCALES)[number]
