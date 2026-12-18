import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.2:8',
  releaseNotes: {
    en_US: `Updates nginx to 1.31.11. The image now ships the fixed Alpine certificate bundle and Brotli library, so the temporary layer that upgraded them is removed.`,
    es_ES: `Actualiza nginx a 1.31.11. La imagen ahora incluye el paquete de certificados de Alpine y la biblioteca Brotli corregidos, por lo que se elimina la capa temporal que los actualizaba.`,
    de_DE: `Aktualisiert nginx auf 1.31.11. Das Image enthält jetzt das korrigierte Alpine-Zertifikatsbundle und die korrigierte Brotli-Bibliothek, daher entfällt die temporäre Schicht, die sie aktualisiert hat.`,
    pl_PL: `Aktualizuje nginx do wersji 1.31.11. Obraz zawiera teraz poprawiony pakiet certyfikatów Alpine i bibliotekę Brotli, więc tymczasowa warstwa, która je aktualizowała, została usunięta.`,
    fr_FR: `Met à jour nginx vers 1.31.11. L’image inclut désormais le paquet de certificats Alpine et la bibliothèque Brotli corrigés, la couche temporaire qui les mettait à jour est donc supprimée.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
