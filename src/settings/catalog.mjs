// The plugin emits only saved values. Swatches are picker starting points,
// never declarations injected into an untouched vault.
const swatches = {
  primary: 'ffffff 1c1c1c', alt: 'fafafa 232323', secondary: 'f6f6f6 282828',
  text: '222222 dadada', muted: '5c5c5c b3b3b3', faint: 'ababab 666666',
  border: 'e4e4e4 333333', edge: 'dadada 3f3f3f', focus: 'bdbdbd 555555',
  hover: '00000011 ffffff11', clear: '00000000 ffffff00', accent: '8a5cf5 8a5cf5',
  link: '8a5cf5 a88af9', hovered: 'a88af9 cfb6fc', white: 'ffffff ffffff',
  red: 'e93147 fb464c', orange: 'ec7500 e9973f', yellow: 'e0ac00 e0de71',
  green: '08b94e 44cf6e', cyan: '00bfbc 53dfdd', blue: '086ddd 027aff',
  purple: '7852ee a882ff', pink: 'd53984 fa99cd', canvas: 'f7f4ff 2e2b34',
  shadow: '000000e6 000000e6', guide: '0000001f ffffff1f', tint: '855cf51a 855cf51a'
}

export const settings = []
export const rules = []
const targets = new Set()
const add = item => {
  settings.push(item)
  return item.id
}

export function section(id, title, level = 1, collapsed = true) {
  add({ id: 'islands-' + id, title, type: 'heading', level, collapsed })
}
export const group = (id, title) => section(id, title, 2)
export function range(id, title, value, min, max, format = 'px', step = 1, description) {
  const label = format ? title + ' (' + format + ')' : title
  return add({ id, title: label, type: 'variable-number-slider', default: value, min, max, step,
    format: format || undefined, description })
}
export const weight = (id, title, value = 400) => range(id, title, value, 100, 900, '', 10)
export const em = (id, title, value, min, max, step = 0.01) =>
  range(id, title, value, min, max, 'em', step)
export function colors(entries) {
  for (const [id, title, pair, description] of entries) color(id, title, pair, description)
}
export function color(id, title, pair, description, { alpha = '', ...extra } = {}) {
  const [light, dark] = (swatches[pair] ?? pair).split(' ')
  return add({ id, title, type: 'variable-themed-color', format: 'hex', opacity: true,
    'default-light': '#' + light + alpha, 'default-dark': '#' + dark + alpha, description, ...extra })
}
export function text(id, title, value, description) {
  return add({ id, title, type: 'variable-text', default: value, description })
}
export function font(id, title) {
  return text(id, title, 'inherit', 'Enter a CSS font family or fallback list. Reset to follow Obsidian.')
}
export function choice(id, title, values, description) {
  return add({ id, title, type: 'variable-select', default: values[0], options: values, description })
}
export function toggle(id, title, description) {
  return add({ id, title, type: 'class-toggle', default: false, description })
}
export function edge(name, title, description) {
  const id = 'islands-' + name
  add({ id, title, type: 'class-select', allowEmpty: false, default: id + '-auto', description,
    options: [{ label: 'Enabled', value: id + '-auto' }, { label: 'Disabled', value: id + '-visible' }] })
}

// For properties without native tokens, emit a rule ONLY while the custom
// property exists. A reset removes it and restores the entire original cascade.
export function style(selector, properties) {
  for (const [property, id] of Object.entries(properties)) {
    const target = selector + ' / ' + property
    if (targets.has(target)) throw new Error('Duplicate scoped rule: ' + target)
    targets.add(target)
    rules.push(`@container style(--${id}) {\n  ${selector} { ${property}: var(--${id}); }\n}`)
  }
}
