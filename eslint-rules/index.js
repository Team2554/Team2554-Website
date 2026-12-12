const radii = new Set(["rounded-full"])
const palette =
  /^(?:text|bg|border|ring|outline|from|via|to|fill|stroke|shadow|decoration|divide|placeholder|caret)-(?:white|black|(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d{2,3})(?:\/\d+)?$/
const rawColour = /#[0-9a-f]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(/i
const scaled =
  /^(?:text|tracking|leading|font|bg|border|ring|outline|fill|stroke|shadow|rounded|from|via|to|decoration|divide|placeholder|caret)-\[/

// "[&_svg]:size-4" → ["[&_svg]", "size-4"]: split on colons outside brackets.
function parts(token) {
  const out = []
  let depth = 0
  let start = 0
  for (let i = 0; i < token.length; i++) {
    if (token[i] === "[") depth++
    else if (token[i] === "]") depth--
    else if (token[i] === ":" && depth === 0) {
      out.push(token.slice(start, i))
      start = i + 1
    }
  }
  out.push(token.slice(start))
  return out
}

function problem(token) {
  const variants = parts(token)
  const last = variants.pop()
  const utility = last.replace(/^!|!$/g, "").replace(/^-/, "")
  if (utility !== last.replace(/^-/, ""))
    return `\`${token}\` is !important - fix the specificity (put the rule in the right @layer) instead`
  if (variants.includes("dark"))
    return `\`${token}\`: the site is light-only - write the light value as the base class and drop \`dark:\``
  if (scaled.test(utility))
    return `\`${token}\` is off the design scale - add a token to @theme in src/index.css and use its class`
  if (palette.test(utility))
    return `\`${token}\` uses a raw palette colour - use a role token class (text-foreground, text-muted-foreground, text-team-text, bg-background, bg-card, bg-team, border-border …)`
  if (/^text-[a-z-]+\/\d+$/.test(utility))
    return `\`${token}\` fakes a text shade with opacity - use text-foreground or text-muted-foreground`
  if (utility.startsWith("rounded") && !radii.has(utility))
    return `\`${token}\` is off the radius scale - use square corners or rounded-full for metadata pills`
  if (/^shadow(?:-|$)/.test(utility) && utility !== "shadow-none")
    return `\`${token}\`: no shadows - separate surfaces with a 1px border-border hairline`
  if (utility === "transition-all")
    return "`transition-all` animates layout - use transition-colors, transition-opacity or transition-transform"
  if (utility === "uppercase")
    return "`uppercase`: only display headings use programme capitals; labels are sentence case - write the text in sentence case"
  return null
}

function classStrings(node) {
  if (node.type === "Literal" && typeof node.value === "string")
    return [node.value]
  if (node.type === "TemplateLiteral")
    return node.quasis.map((q) => q.value.cooked ?? "")
  return []
}

function enclosingAttribute(node) {
  for (let p = node.parent; p; p = p.parent)
    if (p.type === "JSXAttribute") return p.name.name
  return null
}

function isClassContext(node) {
  for (let p = node.parent; p; p = p.parent) {
    if (p.type === "JSXAttribute") return p.name.name === "className"
    if (
      p.type === "VariableDeclarator" &&
      p.id.type === "Identifier" &&
      /class(?:name)?$/i.test(p.id.name)
    )
      return true
    if (
      p.type === "CallExpression" &&
      p.callee.type === "Identifier" &&
      (p.callee.name === "cn" || p.callee.name === "cva")
    )
      return true
  }
  return false
}

const designClasses = {
  meta: {
    type: "problem",
    docs: { description: "Class names stay on the design system's tokens" },
    schema: [],
  },
  create(context) {
    const check = (node) => {
      if (!isClassContext(node)) return
      for (const s of classStrings(node))
        for (const token of s.split(/\s+/).filter(Boolean)) {
          const message = problem(token)
          if (message) context.report({ node, message })
        }
    }
    return { Literal: check, TemplateLiteral: check }
  },
}

const noRawColour = {
  meta: {
    type: "problem",
    docs: { description: "Colours come from tokens in src/index.css" },
    schema: [],
  },
  create(context) {
    const check = (node) => {
      if (
        !isClassContext(node) &&
        !["style", "fill", "stroke", "stopColor", "color"].includes(
          enclosingAttribute(node)
        )
      )
        return
      for (const s of classStrings(node))
        if (rawColour.test(s))
          context.report({
            node,
            message: `Raw colour in "${s.slice(0, 40)}" - define it once as a token in src/index.css :root and use its class or var()`,
          })
    }
    return { Literal: check, TemplateLiteral: check }
  },
}

export default {
  meta: { name: "site" },
  rules: { "design-classes": designClasses, "no-raw-colour": noRawColour },
}
