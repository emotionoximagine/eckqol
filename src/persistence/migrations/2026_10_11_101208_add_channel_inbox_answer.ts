// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { MigrationDown, MigrationUp } from '@/persistence/types'

export const up: MigrationUp = async (tx) => {
  await tx.execute('ALTER TABLE channel_inbox ADD COLUMN answer TEXT')
}

export const down: MigrationDown = async (tx) => {
  await tx.execute('ALTER TABLE channel_inbox DROP COLUMN answer')
}
