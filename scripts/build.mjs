// Run from the repository root with Node 18+. No runtime dependencies.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { settings, rules } from '../src/settings/catalog.mjs'
import '../src/settings/workspace.mjs'
import '../src/settings/navigation.mjs'
import '../src/settings/writing.mjs'
import '../src/settings/content.mjs'
import '../src/settings/interface.mjs'
import '../src/settings/views.mjs'

const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n')
const manifest = JSON.parse(read('manifest.json'))
const core = ['workspace', 'components', 'cards'].map(name => read('src/' + name + '.css').trim()).join('\n\n')
const css = [
  core, read('src/options.css').trim(),
  '/* Scoped adjustments. Only saved values enter the cascade. */\n' + rules.join('\n')
].join('\n\n')
const appPath = process.argv.indexOf('--app-css')
const app = appPath > 0 ? read(process.argv[appPath + 1]) : ''
const uses = source => new Set([...source.matchAll(/var\(\s*--([\w-]+)/g)].map(m => m[1]))
const references = uses(css)
const defined = new Set([...css.matchAll(/--([\w-]+)\s*:/g)].map(m => m[1]))
const ids = new Set()
const count = new Map()
const native = []
const tokens = new Set()
const classes = new Set([...css.matchAll(/\.(islands?-[\w-]+)/g)].map(m => m[1]))
const obsolete = /islands-(?:light|dark)-(?:cards|flat|layout)/
let level = 0, category, controls = 0
assert(css.includes('Version: ' + manifest.version), 'Manifest and header versions differ')
assert(!obsolete.test(css + JSON.stringify(settings) + read('preview/index.html')), 'Obsolete layout switch')

for (const item of settings) {
  const { id, title, type, options, default: value } = item
  assert(/^[a-z][a-z0-9-]*$/.test(id) && title && !ids.has(id), 'Missing or duplicate ID or label: ' + id)
  ids.add(id)
  if (type === 'heading') {
    assert(item.level <= level + 1 && item.level > 0 && item.level <= 6, id)
    level = item.level
    if (level === 1) category = title
    continue
  }
  assert(category, 'Control before first heading')
  count.set(category, (count.get(category) ?? 0) + 1)
  controls++
  if (type === 'class-toggle') {
    assert(value === false && classes.delete(id), 'Unused or default-on toggle: ' + id)
    continue
  }
  if (type === 'class-select') {
    assert(value === id + '-auto' && options.some(o => o.value === value) && item.allowEmpty === false, id)
    for (const option of options) if (option.value !== value) assert(classes.delete(option.value), id)
    continue
  }
  if (type === 'variable-themed-color') {
    for (const mode of ['light','dark']) assert(/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(item['default-' + mode]), id)
  } else if (type === 'variable-number-slider') {
    assert(value >= item.min && value <= item.max && item.step > 0, 'Invalid slider: ' + id)
    for (const point of [value, item.max]) {
      const ticks = (point - item.min) / item.step
      assert(Math.abs(ticks - Math.round(ticks)) < 1e-6, 'Misaligned slider: ' + id)
    }
  } else if (type === 'variable-select') {
    assert(options.includes(value) && new Set(options).size === options.length, id)
  } else assert(type === 'variable-text' && value !== undefined, 'Unknown control: ' + id)

  const outputs = item.format === 'hsl-split' ? ['accent-h','accent-s','accent-l'] : [id]
  for (const token of outputs) {
    assert(!tokens.has(token), 'Duplicate output: ' + token)
    tokens.add(token)
    if (references.has(token)) continue
    assert(!token.startsWith('island-'), 'Unconsumed island setting: ' + token)
    native.push(token)
  }
}
assert(!classes.size, 'Missing class setting: ' + [...classes].join(', '))
for (const id of references) {
  if (id.startsWith('island-')) assert(defined.has(id) || tokens.has(id), 'Undefined token: ' + id)
}
for (const id of defined) {
  if (id.startsWith('island-')) assert(references.has(id), 'Dead token: ' + id)
}
if (app) {
  // Follow var() through intermediate design tokens. Mermaid's renderer
  // consumes its --pele-* inputs outside the main app stylesheet.
  const live = new Set(), dependencies = new Map()
  for (const [,property,value] of (app + '\n' + css).matchAll(/(?:^|[;{])\s*([\w-]+)\s*:\s*([^;{}]+)/gm)) {
    const key = property.slice(2)
    if (!property.startsWith('--') || key.startsWith('pele-')) {
      for (const name of uses(value)) live.add(name)
    } else {
      if (!dependencies.has(key)) dependencies.set(key, new Set())
      for (const name of uses(value)) dependencies.get(key).add(name)
    }
  }
  for (const name of live) for (const dep of dependencies.get(name) ?? []) live.add(dep)
  const missing = [...tokens].filter(id => !live.has(id))
  assert(!missing.length, 'No consumer: ' + missing.join(', '))
}

// Keep the default download focused on workspace controls. Include only
// headings with visible descendants and bindings available in the core CSS.
const coreUses = uses(core)
const standard = []
const headings = []
for (const item of settings) {
  const { type, id, level } = item
  if (type === 'heading') {
    headings.length = level - 1
    headings.push(item)
    continue
  }
  const workspace = ['essentials', 'palette', 'cards', 'frame', 'tabs', 'navigation', 'motion']
    .includes(headings[0].id.slice('islands-'.length))
  const direct = type === 'class-select' || coreUses.has(id) || id === 'accent'
  const toggle = type === 'class-toggle' && core.includes('.' + id)
  if (!direct && !toggle && !(workspace && native.includes(id))) continue
  for (const heading of headings) if (!standard.includes(heading)) standard.push(heading)
  standard.push(item)
}

function render(styles, catalog) {
  const yaml = catalog.map(item => {
    const fields = Object.entries(item).filter(([,v]) => v !== undefined)
    return '  - ' + fields.map(([k,v]) => k + ': ' + JSON.stringify(v)).join('\n    ')
  }).join('\n')
  assert(!yaml.includes('*/'))
  return styles + '\n\n/* @settings\n\nname: ' + manifest.name +
    '\nid: vscode-modern-islands\nsettings:\n' + yaml + '\n\n*/\n'
}
const output = render(core, standard)
assert(Buffer.byteLength(output) < 100_000, 'Standard theme exceeds size budget')
assert(!/:has\(|@container\s+style\(|(?:scrollbar-width|text-indent|text-decoration[\w-]*)\s*:/.test(core))
if (process.argv.includes('--check')) assert(read('theme.css') === output, 'Rebuild theme.css')
else writeFileSync('theme.css', output)
if (process.argv.includes('--full')) writeFileSync('theme-full.css', render(css, settings))
console.log('Standard controls:', standard.filter(item => item.type !== 'heading').length)
console.table(Object.fromEntries(count))
console.log(controls, 'controls,', ids.size - controls, 'headings,', native.length,
  app ? 'app-only tokens checked against app.css' : 'app-only tokens (pass --app-css <path> to verify)')
