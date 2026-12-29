import { section, group, range, em, weight, font, color, colors, choice, text, toggle, style } from './catalog.mjs'

section('type', 'Typography and reading')
group('families','Font families and interface')
font('font-interface','Interface')
font('font-text','Note text')
font('font-monospace','Monospace')
font('font-print','Printed notes')
range('font-ui-smaller','Small labels',12,10,18)
range('font-ui-small','Interface text',13,10,20)
range('font-ui-medium','Medium interface text',15,11,24)
range('font-ui-large','Large interface text',20,14,32)
em('font-small','Small body text',0.933,0.7,1.1,0.001)
em('font-smaller','Smaller body text',0.875,0.65,1.05,0.005)
em('font-smallest','Smallest body text',0.8,0.6,1,0.005)
range('bold-modifier','Bold weight step',200,100,500,'',50,'Added to base text weight for bold emphasis.')
range('line-height-tight','Compact line height',1.3,1,2,'',0.05)
group('rhythm','Notes and paragraph spacing')
range('line-height-normal','Note line height',1.5,1.1,2.5,'',0.05)
range('p-spacing','Space between paragraphs',1,0,3,'rem',0.05)
range('p-spacing-empty','Paragraph spacing in Live Preview',0,0,2,'rem',0.05)
range('file-margins-x','Horizontal margins',32,8,100)
range('file-margins-y','Vertical margins',32,4,100)
range('file-folding-offset','Fold indicator gutter',24,12,48)
range('heading-spacing','Space before reading headings',2.5,0,5,'rem',0.1)
toggle('island-editor-grid','Show editor grid pattern','Adds a subtle background grid inside Markdown editor panes.')
color('island-grid-color','Grid line color','border','Used with the editor grid pattern.')
range('island-grid-size','Grid cell size',24,8,64,'px',2)
toggle('island-focus-mode','Enable editor focus mode','Dims inactive lines while the editor is focused.')
range('island-focus-dim','Inactive line opacity',40,10,90,'%',5,'Used with editor focus mode.')
for (const [id,label,selector] of [
  ['source','Editor','.markdown-source-view.mod-cm6'],
  ['reading','Reading view','.markdown-preview-view']
]) {
  group(id + '-type',label + ' overrides')
  style('.workspace .mod-root ' + selector, {
    '--font-text':font('island-' + id + '-font','Font family'),
    'font-size':range('island-' + id + '-size','Text size',16,10,32),
    '--line-height-normal':range('island-' + id + '-height','Line height',1.5,1.1,2.6,'',0.05),
    'font-weight':weight('island-' + id + '-weight','Text weight'),
    'letter-spacing':em('island-' + id + '-tracking','Letter spacing',0,-0.05,0.2),
    '--text-normal':color('island-' + id + '-ink','Body text','text')
  })
}
style('.workspace .mod-root .markdown-preview-view p', {
  'text-align':choice('island-align','Paragraph alignment',['start','justify','center','end']),
  'text-indent':em('island-indent','First line indent',0,0,4,0.1)
})
group('inline-title','Inline note title')
font('inline-title-font','Title font')
em('inline-title-size','Title size',1.618,0.75,3,0.001)
weight('inline-title-weight','Title weight',700)
range('inline-title-line-height','Title line height',1.2,1,2,'',0.05)
em('inline-title-margin-bottom','Bottom margin',0.5,0,3,0.05)
color('inline-title-color','Inline title','text')
choice('inline-title-style','Title style',['normal','italic'])
choice('inline-title-variant','Title capitals',['normal','small-caps','all-small-caps'])
style('.workspace .inline-title',{
  'text-align':choice('island-inline-align','Title alignment',['start','center','end']),
  'letter-spacing':em('island-inline-tracking','Title letter spacing',0,-0.05,0.2,0.005),
  'text-transform':choice('island-inline-case','Title case',['none','uppercase','lowercase','capitalize']),
  'border-bottom-style':choice('island-inline-border-style','Divider style',['solid','dashed','dotted','double']),
  'border-bottom-color':color('island-inline-border-color','Divider color','border'),
  'padding-bottom':em('island-inline-border-gap','Space above divider',0,0,1,0.05)
})
range('island-inline-border-width','Bottom divider width',0,0,6,'px',1,'Set a positive width to show a bottom divider under inline titles.')

section('headings','Headings')
style('.markdown-source-view.mod-cm6 .cm-formatting-header', {
  color:color('island-heading-marker','Markdown heading markers','faint')
})
const headingSizes = [1.618,1.462,1.318,1.188,1.076,1]
const tracking = [-0.015,-0.011,-0.008,-0.005,-0.002,0]
const leading = [1.2,1.2,1.3,1.4,1.5,1.5]
for (const [index,size] of headingSizes.entries()) {
  const level = index + 1
  const h = 'h' + level
  group(h,'Heading ' + level)
  font(h + '-font','Font family')
  color(h + '-color','Text color','text')
  em(h + '-size','Size',size,0.6,3,0.001)
  weight(h + '-weight','Weight',700 - index * 20)
  range(h + '-line-height','Line height',leading[index],1,2.5,'',0.05)
  em(h + '-letter-spacing','Letter spacing',tracking[index],-0.06,0.2,0.001)
  choice(h + '-style','Font style',['normal','italic'])
  choice(h + '-variant','Capitals',['normal','small-caps','all-small-caps'])
  style('.markdown-rendered ' + h + ', .cm-s-obsidian .cm-header-' + level,{
    'text-decoration':choice('island-' + h + '-line','Decoration',['none','underline','overline','underline dotted','underline double']),
    'text-transform':choice('island-' + h + '-case','Case',['none','uppercase','lowercase','capitalize'])
  })
  style('.markdown-rendered ' + h, {
    '--heading-spacing':range('island-' + h + '-before','Reading spacing above',2.5,0,5,'rem',0.1,'After prose, lists, tables, code or quotes.'),
    'margin-bottom':em('island-' + h + '-after','Reading spacing below',0,0,3,0.05),
    'border-bottom-style':choice('island-' + h + '-divider-style','Divider style',['solid','dashed','dotted','double']),
    'border-bottom-color':color('island-' + h + '-divider-color','Divider color','border'),
    'padding-bottom':em('island-' + h + '-divider-gap','Space above divider',0,0,1,0.05)
  })
  range('island-' + h + '-divider','Divider width',0,0,6,'px',1,'Set a positive width to show a bottom divider.')
}

section('editor','Editor, links and emphasis')
group('cursor','Caret and selection')
colors([['caret-color','Caret','text'],['text-selection','Selected text background','855cf533 855cf554']])
style('.workspace ::selection', {
  color:color('island-selection-text','Selected text color','text')
})
style('.markdown-source-view.mod-cm6 .cm-content > .cm-line.cm-active', {
  'background-color':color('island-active-line','Active line background','clear'),
  'border-radius':range('island-active-line-radius','Active line radius',0,0,12,'px',1,'Visible with an active line background.'),
  'box-shadow':text('island-active-line-shadow','Active line accent bar','none','e.g. inset 3px 0 0 var(--interactive-accent)')
})
style('.markdown-source-view.mod-cm6 .cm-gutters', {
  'background-color':color('island-gutter-fill','Gutter background','clear')
})
style('.markdown-source-view.mod-cm6 .cm-gutters .cm-lineNumbers', {
  color:color('island-line-numbers','Line numbers','faint'),
  'font-size':em('island-line-size','Line number size',0.875,0.6,1.4,0.005)
})
style('.markdown-source-view.mod-cm6 .cm-lineNumbers :is(.cm-gutterElement.cm-active, .cm-activeLineGutter)', {
  color:color('island-current-number','Current line number','muted')
})
style('.markdown-source-view.mod-cm6 .cm-sizer > .cm-contentContainer > .cm-content', {
  'padding-bottom':range('island-editor-end','Scroll past end',50,0,100,'vh',5)
})
group('links','Links')
for (const [id,label] of [['link','Internal'],['link-external','External']]) {
  color(id + '-color',label + ' link','link')
  color(id + '-color-hover',label + ' hover','hovered')
  choice(id + '-decoration',label + ' decoration',['underline','none','overline'])
  choice(id + '-decoration-hover',label + ' hover decoration',['underline','none','overline'])
  const selector = id === 'link' ? '.markdown-rendered .internal-link:not(.is-unresolved)' : '.markdown-rendered .external-link'
  style(selector, { 'text-decoration-style':choice('island-' + id + '-style',label + ' line style in Reading view',['solid','dotted','dashed','wavy','double']) })
}
choice('link-decoration-thickness','Line thickness',['auto','from-font','1px','2px','3px'])
weight('link-weight','Link weight')
color('link-unresolved-color','Unresolved links','link')
range('link-unresolved-opacity','Unresolved opacity',0.7,0.2,1,'',0.05)
choice('link-unresolved-decoration-style','Unresolved underline',['solid','dotted','dashed','wavy','double'])
color('link-unresolved-decoration-color','Unresolved underline color','accent')
text('link-external-filter','External link CSS filter','none','e.g. brightness(0.95) or none.')
text('link-unresolved-filter','Unresolved link CSS filter','none','e.g. grayscale(50%) or none.')
group('emphasis','Emphasis and highlights')
color('bold-color','Bold text','text')
weight('bold-weight','Bold weight',600)
color('italic-color','Italic text','text')
weight('italic-weight','Italic weight')
style('.markdown-rendered u, .cm-s-obsidian .cm-underline', {
  'text-decoration-color':color('island-underline-color','Underline color','accent')
})
style('.markdown-rendered :is(del,s), .cm-s-obsidian .cm-strikethrough', {
  color:color('island-strike-color','Struck text','text'),
  'text-decoration-color':color('island-strike-line','Strike color','text'),
  'text-decoration-style':choice('island-strike-style','Strike style',['solid','dashed','dotted','double','wavy'])
})
color('highlight-background','Highlight','e0ac004d e0de714d')
choice('highlight-mix-blend-mode','Highlight blend mode',['darken','normal','multiply','screen','overlay','lighten'])
style('.markdown-rendered mark, .cm-s-obsidian .cm-highlight', {
  color:color('island-highlight-text','Highlighted text','text'),
  'border-radius':range('island-highlight-radius','Highlight radius',0,0,10),
  'padding-inline':em('island-highlight-pad','Highlight side padding',0,0,0.5,0.02)
})
group('highlighters','Colored highlights')
range('highlight-opacity','Palette tint strength',30,5,100,'%',1,'Applies until a specific highlight color is chosen.')
for (const hue of ['red','orange','yellow','green','blue','purple']) {
  color('highlight-background-' + hue, hue[0].toUpperCase() + hue.slice(1) + ' highlight',hue,
    'Adjust the alpha channel for readable text.', { alpha: '4d' })
}
group('lists','Lists and indentation guides')
em('list-indent','Reading list indent',2.25,1,5,0.05)
em('list-indent-editing','Live Preview indent',0.75,0.5,3,0.05)
em('list-indent-source','Source mode indent',0,0,3,0.05)
em('list-spacing','Item spacing',0.075,0,1.5,0.005)
em('list-bullet-size','Bullet size',0.3,0.15,0.9,0.01)
range('list-bullet-radius','Bullet roundness',50,0,50,'%')
text('list-bullet-border','Bullet border','none','CSS border, such as 1px solid var(--text-muted).')
range('list-bullet-end-padding','Bullet trailing space',1.3,0.4,3,'rem',0.05)
range('list-marker-space','Extra marker space',0,0,16)
choice('list-bullet-transform','Bullet transformation',['none','rotate(45deg)','scaleX(1.6)','scaleY(1.6)'],'Reduce roundness to make rotation visible.')
choice('list-numbered-style','Numbering',['decimal','lower-alpha','upper-alpha','lower-roman','upper-roman','decimal-leading-zero'])
colors([['list-marker-color','List markers','faint'],['list-marker-color-hover','Hovered marker','muted'],
  ['list-marker-color-collapsed','Collapsed marker','accent'],['indentation-guide-color','Indentation guides','guide'],
  ['indentation-guide-color-active','Active guide','0000004d ffffff4d']])
range('indentation-guide-width','Guide width',1,0,5)
range('indentation-guide-width-active','Active guide width',1,0,5)
em('indentation-guide-reading-indent','Reading guide offset',-0.85,-2,1,0.05)
em('indentation-guide-editing-indent','Live Preview guide offset',0.85,-1,2,0.05)
em('indentation-guide-source-indent','Source guide offset',0.25,-1,2,0.05)
group('tasks','Checkboxes and completed tasks')
range('checkbox-size','Checkbox size',16,12,30)
range('checkbox-radius','Corner radius',4,0,16)
em('checkbox-margin-inline-start','Left offset',0.85,0,2,0.05)
colors([['checkbox-color','Checked fill','accent'],['checkbox-color-hover','Checked hover','hovered'],
  ['checkbox-marker-color','Check mark','primary'],['checkbox-border-color','Unchecked border','faint'],
  ['checkbox-border-color-hover','Hovered border','muted'],['checklist-done-color','Completed text','muted']])
choice('checklist-done-decoration','Completed decoration',['line-through','none','underline'])
group('quotes','Blockquotes and rules')
range('blockquote-border-thickness','Quote bar thickness',2,0,10)
color('blockquote-border-color','Quote bar','accent')
color('blockquote-color','Quote text','text')
color('blockquote-background-color','Quote fill','clear')
choice('blockquote-font-style','Quote style',['normal','italic'])
text('island-blockquote-radius','Quote corner radius','0 4px 4px 0','CSS border-radius shorthand.')
style('.markdown-rendered blockquote', {
  'padding-block':range('island-blockquote-pad-y','Quote vertical padding',0,0,24),
  'padding-inline':range('island-blockquote-pad-x','Quote side padding',24,0,48)
})
color('hr-color','Horizontal rule','border')
range('hr-thickness','Rule thickness',2,1,8)
style('.markdown-rendered hr', {
  'border-top-style':choice('island-hr-style','Rule style',['solid','dashed','dotted','double']),
  'margin-block':em('island-hr-margin','Rule vertical margin',2,0.2,5,0.1)
})
group('footnotes','Footnotes and references')
em('footnote-size','Note size',0.875,0.6,1.4,0.005)
range('footnote-line-height','Line height',1.5,1,2.4,'',0.05)
range('footnote-gap','Note gap',4,0,20)
range('footnote-padding-block','Vertical padding',6,0,20)
range('footnote-padding-inline','Horizontal padding',6,0,24)
range('footnote-radius','Footnote radius',4,0,16)
range('footnote-divider-width','Divider width',1,0,5)
text('footnote-id-delimiter','Number delimiter','.','Character shown after footnote numbers.')
em('footnote-ref-heading-size','Reference heading size',0.8,0.5,1.4,0.05)
em('footnote-ref-size','Reference size',0.8,0.5,1.4)
weight('footnote-ref-weight','Reference weight')
em('footnote-ref-radius','Reference radius',2,0,2,0.05)
range('footnote-ref-border-width','Reference border width',0,0,4)
em('footnote-ref-padding-x','Reference horizontal padding',0.4,0,1.2,0.05)
em('footnote-ref-padding-y','Reference vertical padding',0.05,0,0.5,0.01)
choice('footnote-ref-decoration','Reference decoration',['none','underline','underline dotted'])
choice('footnote-ref-decoration-hover','Reference hover decoration',['none','underline','underline dotted'])
colors([['footnote-color','Footnote text','text'],['footnote-id-color','Note number','muted'],
  ['footnote-id-color-no-occurrences','Unused note number','faint'],
  ['footnote-divider-color','Footnote divider','border'],['footnote-divider-color-active','Active divider','focus'],
  ['footnote-input-background','Footnote input fill','clear'],['footnote-input-background-active','Active input fill','hover'],
  ['footnote-ref-color','Reference','muted'],['footnote-ref-color-hover','Reference hover','accent'],
  ['footnote-ref-background','Reference fill','alt'],['footnote-ref-background-hover','Reference hover fill','tint'],
  ['footnote-ref-border-color','Reference border','border']])
