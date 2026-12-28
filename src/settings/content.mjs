import { section, group, range, em, weight, font, color, colors, choice, text, toggle, style } from './catalog.mjs'

section('content','Code, tables and callouts')
group('code','Code blocks')
em('code-size','Code size',0.875,0.6,1.5,0.005)
range('code-radius','Block radius',6,0,24)
range('code-padding-x','Horizontal padding',20,4,48)
range('code-padding-y','Vertical padding',16,4,48)
range('code-border-width','Border width',0,0,5)
color('code-border-color','Border color','border')
color('code-background','Code background','alt')
color('code-normal','Plain code','text')
color('code-bracket-background','Matching bracket','hover')
choice('code-white-space','Reading view wrapping',['pre-wrap','pre'])
style('.markdown-rendered pre', {
  'line-height':range('island-code-line-height','Block line height',1.4,1,2.4,'',0.05),
  'box-shadow':text('island-code-shadow','Block shadow','none','CSS box-shadow or none.')
})
style('.markdown-rendered pre .copy-code-button', {
  color:color('island-copy-ink','Copy button icon','muted'),
  'background-color':color('island-copy-fill','Copy button fill','clear'),
  'border-radius':range('island-copy-radius','Copy button corners',4,0,12)
})
group('syntax','Syntax highlighting')
for (const [token,hue] of Object.entries({
  comment:'faint',function:'yellow',important:'orange',keyword:'pink',operator:'red',
  property:'cyan',punctuation:'muted',string:'green',tag:'red',value:'purple'
})) color('code-' + token,token[0].toUpperCase()+token.slice(1),hue)
group('inline-code','Inline code and shortcuts')
range('code-inline-radius','Inline radius',4,0,12)
range('code-inline-border-width','Inline border',0,0,4)
em('code-inline-padding-x','Horizontal padding',0.3,0,1)
em('code-inline-padding-y','Vertical padding',0.15,0,0.6)
em('code-inline-size','Inline code size',0.875,0.6,1.5,0.005)
color('code-inline-background','Inline code fill','alt')
color('code-inline-border-color','Inline code border color','border')
style('.markdown-rendered :not(pre) > code, .cm-s-obsidian .cm-inline-code:not(.cm-hmd-indented-code)', {
  color:color('island-inline-code-text','Inline code text','text')
})
style('.markdown-rendered kbd', {
  'background-color':color('island-key-fill','Keyboard shortcut background','alt'),
  color:color('island-key-text','Keyboard shortcut text','text'),
  'border-radius':range('island-key-radius','Keyboard shortcut radius',4,0,12)
})
group('tables','Markdown tables')
range('island-table-radius','Table radius',6,0,24)
range('island-table-gap','Cell gap',0,0,10)
range('table-border-width','Grid width',1,0,5)
range('table-header-border-width','Header top border',1,0,5)
range('table-column-min-width','Minimum column width',6,2,30,'ch')
text('table-column-max-width','Maximum column width','none','CSS width such as 40ch or none.')
range('table-drag-handle-size','Drag handle size',16,10,32)
choice('table-selection-blend-mode','Selection blend mode',['darken','normal','multiply','screen','overlay'])
choice('table-cell-vertical-alignment','Vertical alignment',['top','middle','bottom','baseline'])
choice('table-white-space','Wrapping',['break-spaces','normal','nowrap','pre-wrap'])
toggle('island-table-full-width','Full-width tables','Stretch Markdown tables across the content column.')
style('.markdown-preview-view table :is(td,th), .markdown-source-view.mod-cm6 .cm-table-widget .table-cell-wrapper', {
  'padding-block':range('island-cell-y','Vertical cell padding',4,0,24),
  'padding-inline':range('island-cell-x','Horizontal cell padding',8,0,32)
})
style('.markdown-preview-view table th', {
  'text-align':choice('island-table-head-align','Header alignment',['start','center','end'])
})
range('table-line-height','Line height',1.3,1,2.4,'',0.05)
range('table-text-size','Text size',16,10,26)
range('table-header-size','Header size',16,10,28)
weight('table-header-weight','Header weight',600)
font('table-header-font','Header font')
group('table-colors','Table colors and selection')
colors([['table-border-color','Grid','border'],['table-header-border-color','Header borders','border'],
  ['table-background','Row fill','clear'],['table-text-color','Cell text','text'],
  ['table-header-background','Header fill','clear'],['table-header-background-hover','Header hover','clear'],
  ['table-header-color','Header text','text'],['table-row-alt-background','Alternate rows','clear'],
  ['table-column-alt-background','Alternate columns','clear'],['table-row-background-hover','Row hover','clear'],
  ['table-row-alt-background-hover','Alternate row hover','clear'],['table-selection','Selected cells','tint'],
  ['table-selection-border-color','Selection edge','accent'],['table-drag-handle-color','Drag handles','faint']])
range('table-selection-border-width','Selection border',2,1,5)
group('table-actions','Table edges and editing handles')
range('table-column-first-border-width','First column edge',1,0,6)
range('table-column-last-border-width','Last column edge',1,0,6)
range('table-row-last-border-width','Last row edge',1,0,6)
range('table-selection-border-radius','Selection corners',4,0,16)
range('table-add-button-border-width','Add button border',1,0,5)
colors([['table-add-button-border-color','Add button border color','border'],['table-add-button-background','Add button fill','clear'],
  ['table-drag-handle-background','Handle fill','clear'],['table-drag-handle-background-active','Dragged handle fill','accent'],
  ['table-drag-handle-color-active','Dragged handle icon','white']])
group('callouts','Callout layout')
range('callout-radius','Corners',6,0,30)
range('callout-border-width','Border width',1,0,8)
range('callout-border-opacity','Border opacity',0.05,0,1,'',0.01)
range('callout-padding','Box padding',16,0,40)
range('callout-content-padding','Content padding',0,0,24)
range('callout-content-indent','Content indent',0,0,32)
range('callout-title-padding','Title padding',0,0,20)
em('callout-title-size','Title size',1,0.7,1.8)
weight('callout-title-weight','Title weight',600)
choice('callout-blend-mode','Blend mode',['darken','normal','multiply','screen','overlay','lighten'])
color('callout-title-color','Title text','text','Reset for the callout type color.')
color('callout-content-background','Content background','clear')
style('.callout', {
  'box-shadow':text('island-callout-shadow','Callout shadow','none','CSS box-shadow or none.')
})
style('.callout-icon .svg-icon', {
  '--icon-size':range('island-callout-icon','Callout icon size',16,12,28)
})
group('callout-types','Callout types')
for (const [type,hue] of Object.entries({
  default:'blue',summary:'cyan',info:'blue',todo:'blue',important:'cyan',tip:'cyan',success:'green',
  question:'orange',warning:'orange',fail:'red',error:'red',bug:'red',example:'purple',quote:'9e9e9e 9e9e9e'
})) color('callout-' + type, type === 'default' ? 'Note and fallback' : type[0].toUpperCase()+type.slice(1), hue)

section('metadata','Tags, properties and embeds')
group('tags','Tags')
em('tag-size','Text size',0.875,0.6,1.5,0.005)
weight('tag-weight','Weight')
range('tag-radius','Corners',4,0,20)
range('tag-border-width','Border',0,0,5)
em('tag-padding-x','Horizontal padding',0.65,0,1.5)
em('tag-padding-y','Vertical padding',0.25,0,0.75)
choice('tag-decoration','Decoration',['none','underline','underline dotted'])
choice('tag-decoration-hover','Hover decoration',['none','underline','underline dotted'])
colors([['tag-color','Tag text','link'],['tag-color-hover','Hovered text','hovered'],['tag-background','Tag fill','tint'],
  ['tag-background-hover','Hovered fill','855cf533 855cf533'],['tag-border-color','Outline','tint'],['tag-border-color-hover','Hovered outline','accent']])
group('fields','Properties and frontmatter')
range('metadata-border-width','Container border',0,0,5)
range('metadata-border-radius','Container radius',0,0,24)
range('metadata-divider-width','Row divider',0,0,4)
range('metadata-gap','Row gap',3,0,16)
range('metadata-property-radius','Row radius',6,0,20)
range('metadata-label-width','Label width',9,4,20,'em',0.5)
em('metadata-label-font-size','Label size',0.875,0.6,1.4,0.005)
weight('metadata-label-font-weight','Label weight')
font('metadata-label-font','Label font')
range('metadata-input-height','Input height',28,22,56)
em('metadata-input-font-size','Value size',0.875,0.6,1.4,0.005)
font('metadata-input-font','Value font')
range('metadata-input-longtext-lines','Long text lines',3,1,12,'')
choice('metadata-display-editing','Show in editor',['block','none'])
choice('metadata-display-reading','Show in Reading view',['block','none'])
text('metadata-max-width','Maximum width','none','CSS width such as 600px or none.')
style('.workspace .markdown-rendered pre.frontmatter, .markdown-source-view.mod-cm6 .cm-line.HyperMD-frontmatter',{
  'background-color':color('island-yaml-fill','Raw YAML background','alt','For visible raw frontmatter.'),
  'font-size':em('island-yaml-size','Raw YAML size',0.875,0.6,1.4,0.005)
})
group('field-colors','Property colors and chips')
colors([['metadata-background','Container','clear'],['metadata-border-color','Container edge','border'],
  ['metadata-divider-color','Divider','border'],['metadata-property-background','Row','clear'],
  ['metadata-property-background-hover','Hovered row','clear'],['metadata-label-text-color','Label','muted'],
  ['metadata-label-background','Label fill','clear'],['metadata-input-text-color','Value','text'],
  ['metadata-input-background','Value fill','clear'],['metadata-input-background-active','Edited value','hover'],
  ['pill-color','List chip','muted'],['pill-color-hover','Hovered chip text','text'],
  ['pill-background','Chip background','hover'],['pill-background-hover','Hovered chip background','clear'],
  ['pill-color-remove','Remove icon','faint'],['pill-color-remove-hover','Hovered remove icon','accent']])
range('pill-radius','Chip radius',2,0,2,'em',0.05)
range('pill-border-width','Chip border',1,0,5)
em('pill-padding-x','Chip horizontal padding',0.65,0,1.5,0.05)
em('pill-padding-y','Chip vertical padding',0.25,0,0.75,0.05)
weight('pill-weight','Chip weight')
color('pill-border-color','Chip border color','border')
color('pill-border-color-hover','Hovered chip border','edge')
group('field-interaction','Property spacing and editing states')
text('metadata-padding','Container padding','8px 0','CSS padding, such as 8px 12px.')
range('metadata-property-padding','Row padding',0,0,16)
text('metadata-input-padding','Value padding','4px 8px','CSS padding, such as 4px 8px.')
text('metadata-property-box-shadow','Row shadow','0 0 0 1px var(--background-modifier-border-hover)','CSS box-shadow or none.')
text('metadata-property-box-shadow-hover','Hovered row shadow','0 0 0 1px var(--background-modifier-border-hover)','CSS box-shadow or none.')
text('metadata-property-box-shadow-focus','Focused row shadow','0 0 0 2px var(--background-modifier-border-focus)','CSS box-shadow or none.')
range('metadata-sidebar-label-font-size','Sidebar label size',13,10,20)
style('.workspace .mod-sidedock .metadata-container', {
  '--metadata-input-font-size':range('island-sidebar-value-size','Sidebar value size',13,10,20)
})
range('metadata-property-radius-hover','Hovered corners',6,0,20)
range('metadata-property-radius-focus','Focused corners',6,0,20)
colors([['metadata-divider-color-hover','Hovered divider','clear'],['metadata-divider-color-focus','Focused divider','clear'],
  ['metadata-label-background-hover','Hovered label','clear'],['metadata-label-background-active','Active label','hover'],
  ['metadata-input-background-hover','Hovered value','clear']])
group('embeds','Embedded notes and media')
toggle('island-seamless-embeds','Seamless embedded notes','Remove border, padding and background on embedded notes.')
range('island-embed-radius','Note embed corners',6,0,24)
range('embed-max-height','Note height limit',4000,100,6000,'px',50)
range('embed-canvas-max-height','Canvas height limit',400,100,1400,'px',20)
text('embed-padding','Embed padding','0 0 0 24px','CSS padding, in top, right, bottom, left order.')
text('embed-border-start','Start border','2px solid var(--interactive-accent)','CSS border shorthand or none.')
text('embed-border-end','End border','none','CSS border shorthand or none.')
text('embed-border-top','Top border','none','CSS border shorthand or none.')
text('embed-border-bottom','Bottom border','none','CSS border shorthand or none.')
choice('embed-font-style','Embed font style',['inherit','normal','italic'])
color('embed-background','Embedded note background','clear')
text('embed-block-shadow-hover','Hovered block embed shadow','0 0 0 1px var(--background-modifier-border), inset 0 0 0 1px var(--background-modifier-border)','CSS box-shadow or none.')
color('embed-actions-background','Embed toolbar','primary')
color('embed-action-color','Toolbar icons','text')
range('embed-actions-radius','Toolbar corners',6,0,24)
range('embed-actions-padding','Toolbar padding',2,0,12)
text('embed-actions-blur','Toolbar backdrop filter','var(--blur-s)','CSS backdrop-filter value or none.')
text('embed-actions-shadow','Toolbar shadow','0 1px 2px 0 rgba(0,0,0,.05), 0 0 6px 0 rgba(0,0,0,.05)','CSS box-shadow or none.')
range('island-image-radius','Embedded image corners',6,0,32)
style('.markdown-rendered .internal-embed.image-embed img',{
  'max-height':range('island-image-height','Image height limit',100,15,160,'vh',5),
  'box-shadow':text('island-image-shadow','Image shadow','none','CSS box-shadow or none.')
})
toggle('island-center-images','Center embedded images','Applies to images on their own line in Reading view.')
toggle('island-darken-images','Darken images in Dark mode','Dims embedded images until hovered.')
range('island-image-dark-brightness','Dark mode image brightness',80,30,100,'%',5,'Used when Darken images in Dark mode is enabled.')
color('lightbox-background','Image viewer backdrop','000000cc 000000cc')
color('lightbox-titlebar-color','Image viewer title','white')
choice('lightbox-titlebar-display','Image viewer title bar',['flex','none'])
