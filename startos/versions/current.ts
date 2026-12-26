import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.1.4:0',
  releaseNotes: {
    en_US:
      'Updated strfry to 1.1.4, which fixes a crash anyone able to reach the relay could cause with a single crafted message. Full list of changes: https://github.com/hoytech/strfry/blob/1.1.4/CHANGES',
    es_ES:
      'strfry actualizado a 1.1.4, que corrige un fallo que cualquiera con acceso al relay podía provocar con un solo mensaje manipulado. Lista completa de cambios: https://github.com/hoytech/strfry/blob/1.1.4/CHANGES',
    de_DE:
      'strfry auf 1.1.4 aktualisiert. Behebt einen Absturz, den jeder, der das Relay erreichen kann, mit einer einzigen präparierten Nachricht auslösen konnte. Vollständige Liste der Änderungen: https://github.com/hoytech/strfry/blob/1.1.4/CHANGES',
    pl_PL:
      'Zaktualizowano strfry do 1.1.4, które naprawia awarię, jaką każdy, kto może połączyć się z przekaźnikiem, mógł wywołać jedną spreparowaną wiadomością. Pełna lista zmian: https://github.com/hoytech/strfry/blob/1.1.4/CHANGES',
    fr_FR:
      'strfry mis à jour vers la version 1.1.4, qui corrige un plantage que toute personne pouvant joindre le relais pouvait provoquer avec un seul message forgé. Liste complète des changements : https://github.com/hoytech/strfry/blob/1.1.4/CHANGES',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
