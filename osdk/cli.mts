import { createBurauzaRuntime, getSchemaSummary } from "./client.mts";

const cmd = process.argv[2] ?? "inspect";

if (cmd === "inspect" || cmd === "summary") {
  console.log(JSON.stringify({ ok: true, command: cmd, schema: getSchemaSummary() }, null, 2));
} else if (cmd === "validate") {
  const runtime = createBurauzaRuntime();
  const dryRun = runtime.validateOnly("create-profile", { profileId: `validate-${Date.now()}`, displayName: "Validation", isDefault: false });
  if (!dryRun.ok) {
    console.error(JSON.stringify(dryRun, null, 2));
    process.exit(1);
  }
  console.log(JSON.stringify({ ok: true, command: "validate", mode: "VALIDATE_ONLY", dryRun }, null, 2));
} else {
  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}
