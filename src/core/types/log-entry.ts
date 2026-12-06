// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** One kept log line: when, how bad, the dotted key and the fields, scrubbed like any log line. */
export interface LogEntry {
  readonly time: number
  readonly level: 'warn' | 'error' | 'fatal'
  readonly key: string
  readonly fields: Readonly<Record<string, unknown>>
}
