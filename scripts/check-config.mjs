// Fails when firebase.json and vercel.json disagree on response headers.
// Each host's rules are reduced to category -> { header: value }, then compared.
import { readFileSync } from "node:fs"

// Rules are classified by the header they set, not by their source pattern, because
// the two hosts spell patterns differently (globs/regex vs path-to-regexp).
const categoryOf = (headers) => {
  const get = (k) => headers.find((h) => h.key === k)?.value ?? ""
  if (get("X-Content-Type-Options")) return "security headers"
  if (get("Content-Type")) return "llms content-type"
  const cc = get("Cache-Control")
  if (cc.includes("immutable")) return "immutable /assets cache"
  if (cc === "no-cache") return "HTML no-cache"
  if (cc.includes("max-age=604800")) return "image cache"
  if (cc.includes("max-age=3600")) return "text-file cache"
  return `unclassified (${cc || "no Cache-Control"})`
}

const toMap = (rules) => {
  const map = {}
  for (const rule of rules)
    Object.assign(
      (map[categoryOf(rule.headers)] ??= {}),
      Object.fromEntries(rule.headers.map((h) => [h.key, h.value]))
    )
  return map
}

const firebase = toMap(
  JSON.parse(readFileSync("firebase.json", "utf8")).hosting.headers
)
const vercel = toMap(JSON.parse(readFileSync("vercel.json", "utf8")).headers)

const failures = []
for (const cat of new Set([...Object.keys(firebase), ...Object.keys(vercel)])) {
  const [f, v] = [firebase[cat], vercel[cat]]
  if (!f)
    failures.push(
      `firebase.json: no "${cat}" rule but vercel.json has one — add the matching headers rule to firebase.json`
    )
  else if (!v)
    failures.push(
      `vercel.json: no "${cat}" rule but firebase.json has one — add the matching headers rule to vercel.json`
    )
  else
    for (const key of new Set([...Object.keys(f), ...Object.keys(v)]))
      if (f[key] !== v[key])
        failures.push(
          `vercel.json: "${cat}" ${key} is ${JSON.stringify(v[key])} but firebase.json has ${JSON.stringify(f[key])} — make the two hosts send the same value`
        )
}

if (failures.length) {
  console.error(failures.join("\n"))
  console.error(`\ncheck-config: ${failures.length} failure(s)`)
  process.exit(1)
}
console.log(
  `check-config: ${Object.keys(firebase).length} header categories match across firebase.json and vercel.json`
)
