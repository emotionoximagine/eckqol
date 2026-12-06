// free signals: https://194-242-56-10.sslip.io/m/gh
// Single-owner scheduled-job cap. The schedule tool advertises it, the scoped store enforces it,
// and nothing else hardcodes 100.
export const SCHEDULER_MAX_JOBS = 100
