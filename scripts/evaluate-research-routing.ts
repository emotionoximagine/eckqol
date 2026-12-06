// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { runRoutingEvaluator } from './research-routing/cli'

if (import.meta.main) {
  runRoutingEvaluator().catch((error: unknown) => {
    console.error(error)
    process.exitCode = 1
  })
}
