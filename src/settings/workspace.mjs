import { section, group, edge, range, weight, color, colors, choice, text, toggle, style } from './catalog.mjs'

section('essentials', 'Everyday settings', 1, false)
edge('status', 'Auto hide bottom status bar', 'Hover at the bottom edge or focus an item to reveal it.')
edge('ribbon', 'Auto hide left ribbon menu', 'Requires Show ribbon. Hover at the left edge or focus a ribbon item.')
range('island-radius', 'Island corner radius', 8, 4, 16)
range('island-gap', 'Island spacing', 4, 2, 24, 'px', 1, 'Default horizontal gap. Use 16 for the previous spacing.')
range('island-border-width', 'Island border width', 1, 0, 2)
range('file-line-width', 'Readable line width', 700, 400, 1400, 'px', 10, 'Enable Readable line length in the editor settings.')
color('accent', 'Accent by color scheme', 'accent', 'Reset either swatch to follow the app accent.', { format: 'hsl-split', opacity: false })

section('palette', 'Colors and backgrounds')
group('surfaces', 'Surfaces and text')
colors([
  ['background-primary', 'Primary surface', 'primary'],
  ['background-primary-alt', 'Primary surface variation', 'alt'],
  ['background-secondary', 'Secondary surface', 'secondary'],
  ['background-secondary-alt', 'Secondary surface variation', 'fcfcfc 333333'],
  ['text-normal', 'Normal text', 'text'], ['text-muted', 'Muted text', 'muted'],
  ['text-faint', 'Faint text', 'faint'], ['text-accent', 'Accent text', 'link'],
  ['text-accent-hover', 'Accent text on hover', 'hovered'],
  ['text-on-accent', 'Text on accent fills', 'white'],
  ['background-modifier-border', 'Borders', 'border'],
  ['background-modifier-border-hover', 'Hovered borders', 'edge'],
  ['background-modifier-border-focus', 'Focused borders', 'focus'],
  ['background-modifier-hover', 'Hover overlay', 'hover'],
  ['background-modifier-active-hover', 'Active hover overlay', 'tint'],
  ['background-modifier-cover', 'Dialog backdrop', 'dcdcdc66 0a0a0a66'],
  ['background-modifier-message', 'Toast and message backdrop', '000000e6 000000e6'],
  ['workspace-background-translucent', 'Translucent window surface', 'ffffff99 00000099']
])
group('actions', 'Actions and feedback')
colors([
  ['interactive-normal', 'Button surface', 'ffffff 333333'], ['interactive-hover', 'Button hover', 'fafafa 3f3f3f'],
  ['interactive-accent', 'Primary action', 'link'], ['interactive-accent-hover', 'Primary action hover', 'hovered'],
  ['text-on-accent-inverted', 'Inverted text on accent', '222222 222222'],
  ['background-modifier-error', 'Destructive actions', 'red'], ['background-modifier-error-hover', 'Destructive hover', 'red'],
  ['background-modifier-success', 'Success surface', 'green'],
  ['text-error', 'Error text', 'red'], ['text-warning', 'Warning text', 'orange'], ['text-success', 'Success text', 'green'],
  ['focus-ring-color', 'Keyboard focus ring', 'blue']
])
group('spectrum', 'Extended palette')
for (const hue of ['red','orange','yellow','green','cyan','blue','purple','pink']) {
  color('color-' + hue, hue[0].toUpperCase() + hue.slice(1), hue, 'Shared by Markdown and core views unless customized below.',
    { opacity: false, 'alt-format': [{ id: 'color-' + hue + '-rgb', format: 'rgb-values' }] })
}
group('backdrop', 'Workspace backdrop')
color('island-workspace', 'Workspace canvas', 'canvas', 'Reset to restore the accent tint.')
range('island-tint-light', 'Default accent tint · light', 7, 0, 40, '%', 1, 'Blended into the light canvas when no custom canvas color is set.')
range('island-tint-dark', 'Default accent tint · dark', 0, 0, 40, '%', 1, 'Blended into the dark canvas when no custom canvas color is set.')
for (const mode of ['light', 'dark']) {
  text('island-wallpaper-' + mode, 'Background layer · ' + mode, 'none',
    'Use a CSS gradient, a trusted url("…") or none. Remote URLs make network requests.')
}
choice('island-wallpaper-size', 'Image scaling', ['cover','contain','auto','100% 100%'])
choice('island-wallpaper-position', 'Image alignment', ['center','top','bottom','left','right'])
choice('island-wallpaper-repeat', 'Tiling', ['no-repeat','repeat','repeat-x','repeat-y'])
choice('island-wallpaper-blend', 'Blend mode', ['normal','multiply','screen','overlay','soft-light','luminosity'])
range('island-wallpaper-opacity', 'Background layer opacity', 100, 0, 100, '%')
range('island-wallpaper-blur', 'Background layer blur', 0, 0, 32)
range('island-wallpaper-saturate', 'Background layer saturation', 100, 0, 200, '%', 5)
range('island-wallpaper-brightness', 'Background layer brightness', 100, 20, 200, '%', 5)

section('cards', 'Workspace cards and dividers')
group('margins', 'Frame and split spacing')
range('island-outer-gap', 'Outer margin', 4, 0, 48, 'px', 1, 'Follows the island spacing until changed. The ribbon reserves its own edge.')
range('island-left-gap', 'Left sidebar gap', 4, 0, 40)
range('island-right-gap', 'Right sidebar gap', 4, 0, 40)
range('island-header-gap', 'Space below tab rows', 2, 0, 20)
range('island-row-gap', 'Extra space between editor rows', 0, 0, 32)
choice('island-border-style', 'Border style', ['solid','dotted','dashed','double'])
color('island-border', 'Shared border', 'border')
for (const [name, title] of [['editor','Editor cards'],['left','Left sidebar'],['right','Right sidebar']]) {
  group(name + '-cards', title)
  const id = 'island-' + name + '-'
  color(id + 'fill', 'Surface', 'primary', 'Lower the swatch opacity to reveal the workspace background.')
  text(id + 'bg', 'Background gradient or image', 'none', 'CSS gradient or trusted url("…"). Leave unset for a solid surface.')
  color(id + 'edge', 'Border', 'border')
  range(id + 'width', 'Border thickness', 1, 0, 6)
  choice(id + 'border-style', 'Border style', ['solid','dotted','dashed','double'])
  range(id + 'radius', 'Corner radius', 8, 0, 32)
  range(id + 'padding', 'Inner padding', 0, 0, 24)
  range(id + 'blur', 'Backdrop blur', 0, 0, 32, 'px', 1, 'Visible through a translucent surface.')
  for (const mode of ['light','dark']) text(id + 'shadow-' + mode, 'Shadow · ' + mode,
    mode === 'light' ? '0 0 6px var(--island-border)' : '0 -1px var(--island-border)', 'Enter a CSS box-shadow value or none.')
}
group('pane-focus', 'Active and inactive editor groups')
const active = 'body:not(.is-mobile) .workspace .mod-root .workspace-tabs.mod-active > .workspace-tab-container'
const inactive = active.replace('.mod-active', ':not(.mod-active)')
for (const [state, selector] of [['active',active],['inactive',inactive]]) {
  const id = 'island-' + state
  style(selector, {
    'background-color': color(id + '-fill', state === 'active' ? 'Active surface' : 'Inactive surface', 'primary'),
    'border-color': color(id + '-edge', state === 'active' ? 'Active border' : 'Inactive border', 'border'),
    'box-shadow': text(id + '-shadow', state === 'active' ? 'Active shadow' : 'Inactive shadow', 'none', 'CSS box-shadow. Reset to use the editor card shadow.')
  })
}
style(inactive, {
  opacity: range('island-inactive-opacity', 'Inactive pane opacity', 100, 35, 100, '%'),
  filter: choice('island-inactive-filter', 'Inactive pane filter', ['none','grayscale(30%)','grayscale(60%)','grayscale(100%)','brightness(94%)','brightness(88%)'])
})
toggle('island-focus-ring', 'Outline the active editor group')
color('island-focus-color', 'Active outline color', 'accent', 'Used with the active editor outline.')
range('island-focus-width', 'Active outline thickness', 2, 1, 5)
range('island-focus-offset', 'Active outline offset', 0, -4, 8)
choice('island-focus-style', 'Active outline style', ['solid','dashed','dotted'])
group('dividers', 'Resize handles and dragging')
colors([['island-divider','Divider color','clear'],['island-handle','Resize highlight','accent'],
  ['divider-color-hover','Native divider hover','accent']])
range('divider-width', 'Native divider width', 1, 0, 6)
range('divider-width-hover', 'Resize hit area', 3, 3, 10)
range('island-handle-radius', 'Highlight radius', 2, 0, 6)
colors([['drag-ghost-background','Drag badge fill','000000d9 000000d9'],['drag-ghost-text-color','Drag badge text','white'],
  ['drag-item-background','Dragged item surface','primary']])
text('drag-item-shadow', 'Dragged item shadow', '0 2px 8px var(--background-modifier-box-shadow)', 'CSS box-shadow or none.')

section('frame', 'Title bar and window controls')
group('title', 'Obsidian title bar')
colors([['island-title-fill','Title background','canvas'],['island-title-focus','Focused background','canvas'],
  ['titlebar-text-color','Window title','muted'],['titlebar-text-color-focused','Focused window title','text'],
  ['island-title-border-color','Bottom border color','border']])
range('island-title-border-width','Bottom border width',0,0,4)
range('titlebar-height','Separate title bar height',30,26,52,'px',1,'For the Obsidian frame on Windows and Linux.')
weight('titlebar-text-weight', 'Title weight', 700)
style('body.is-frameless .titlebar-text', {
  'letter-spacing': range('island-title-tracking', 'Title letter spacing', 0, -0.5, 3, 'px', 0.1)
})
style(':where(body:not(.mod-windows), .titlebar-button-container.mod-left) .titlebar-button', {
  color: color('island-title-btn-color', 'Non-Windows button icon', 'muted')
})
style(':where(body:not(.mod-windows), .titlebar-button-container.mod-left) .titlebar-button:hover', {
  'background-color': color('island-title-btn-hover', 'Non-Windows button hover', 'hover')
})
group('windows', 'Windows custom frame')
range('island-caption-size','Window icon size',16,12,22,'px',1,'Integrated buttons retain their 44px hit areas.')
range('island-caption-radius','Button corner radius',0,0,12)
colors([['island-caption-color','Window icons','9c8ac7 9c8ac7'],['island-caption-hover-color','Hovered icons','9c8ac7 9c8ac7'],
  ['island-caption-hover','Hover fill','hover'],['island-close-hover','Close hover fill','red'],['island-close-color','Close hover icon','white']])
style('body.mod-windows.is-frameless .titlebar .titlebar-button-container.mod-right > .titlebar-button:not(:hover, :focus-visible)', {
  'background-color': color('island-caption-fill','Resting button background','clear')
})
