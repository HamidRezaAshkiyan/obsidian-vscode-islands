import { section, group, range, em, weight, font, color, colors, choice, text, toggle, style } from './catalog.mjs'

section('views','Core views')
group('search','Search and backlinks')
colors([['search-icon-color','Search icon','muted'],['search-clear-button-color','Clear icon','muted'],
  ['search-result-background','Result cards','primary']])
range('search-icon-size','Search icon size',16,12,22)
range('search-clear-button-size','Clear icon size',13,10,20)
style('.workspace .search-result-file-matches', {
  'font-size':range('island-match-size','Result snippet size',12,10,20),
  'border-radius':range('island-match-radius','Result corners',4,0,20),
  color:color('island-match-text','Result text','muted')
})
style('.workspace .search-result-file-matched-text', {
  'background-color':color('island-match-highlight','Matched text highlight','e0ac004d e0de714d')
})
em('backlinks-gap','Space above embedded backlinks',3,0,8,0.1)
style('.workspace :is(.backlink-pane,.outgoing-link-pane) .search-result-file-matches', {
  'background-color':color('island-backlink-fill','Linked mention background','primary')
})
for (const [view,label] of [['outline','Outline'],['bookmarks','Bookmarks'],['tag','Tags pane']]) {
  group(view + '-view',label)
  if (view === 'outline') toggle('island-outline-enhanced','Enhanced outline hierarchy','Bolds top-level headings and adds guide lines.')
  const selector = '.workspace .workspace-leaf-content[data-type="' + view + '"]'
  style(selector + ' .tree-item-self', {
    'font-size':range('island-' + view + '-size','Item size',13,10,24),
    'margin-bottom':range('island-' + view + '-gap','Item spacing',2,0,18)
  })
  style(selector + ' .tree-item-self:not(.is-active, :hover)', {
    color:color('island-' + view + '-text','Item text','muted')
  })
  style(selector + ' .tree-item-children',{
    'padding-inline-start':range('island-' + view + '-indent','Nested indent',4,0,32)
  })
}
group('empty','New tab and empty states')
style('.workspace .empty-state', {
  'background-color':color('island-empty-fill','New tab surface','primary'),
  'background-image':text('island-empty-image','New tab background','none','CSS gradient or trusted url("…").'),
  'background-size':choice('island-empty-scale','Image size',['cover','contain','auto'])
})
style('.workspace .empty-state-action-list', {
  gap:range('island-empty-gap','Shortcut spacing',8,0,32),
})
style('.workspace .empty-state-action-list .text-icon-button', {
  'font-size':range('island-empty-size','Shortcut labels',13,10,22)
})
style('.workspace .pane-empty', {
  color:color('island-empty-text','Empty panel message','muted')
})
group('graph','Graph and local graph')
range('graph-controls-width','Control panel width',240,180,400)
style('.workspace .graph-controls', {
  'background-color':color('island-graph-panel-fill','Control panel background','primary'),
  'backdrop-filter':text('island-graph-panel-blur','Control panel blur','none','e.g. blur(12px) or none.')
})
colors([['graph-node','Notes','muted'],['graph-line','Edges','edge'],['graph-text','Labels','text'],
  ['graph-node-unresolved','Unresolved notes','faint'],['graph-node-focused','Focused note','accent'],
  ['graph-node-tag','Tags','green'],['graph-node-attachment','Attachments','yellow']])
group('canvas','Canvas')
colors([['canvas-background','Board surface','primary'],['canvas-dot-pattern','Dots','border'],
  ['canvas-card-label-color','Card labels','faint']])
range('island-node-radius','Node corners',6,0,32)
style('.canvas-node-container', {
  'border-width':range('island-canvas-border-width','Node border width',2,0,6)
})
style('.canvas-node-group .canvas-node-container', {
  'background-color':color('island-canvas-group-fill','Group node surface','clear')
})
range('canvas-controls-radius','Tool corners',4,0,20)
range('canvas-controls-icon-size','Tool icon size',16,12,24)
range('canvas-controls-icon-stroke','Tool stroke',2,1,3,'px',0.25)
for (const [i,hue] of ['red','orange','yellow','green','cyan','purple'].entries()) {
  color('canvas-color-' + (i+1),'Canvas color ' + (i+1),hue)
}
group('bases','Bases · table and groups')
range('bases-header-height','Toolbar height',40,36,64)
text('bases-header-border-width','Toolbar border width','0 0 1px 0','CSS border-width shorthand.')
range('bases-header-padding-start','Toolbar start padding',2,0,24)
range('bases-header-padding-end','Toolbar end padding',2,0,24)
choice('bases-toolbar-badge-display','Toolbar count badge',['none','flex'])
choice('bases-toolbar-label-display','Toolbar text labels',['block','none'])
range('bases-filter-menu-width','Filter width',520,320,800,'px',10)
color('bases-filter-input-background','Filter input fill','alt')
range('bases-embed-height','Embedded base height',500,160,1200,'px',20)
range('bases-embed-border-width','Embedded base border',0,0,5)
color('bases-embed-border-color','Embedded base border color','border')
text('bases-embed-padding','Embedded base padding','4px 1px','CSS padding shorthand.')
range('bases-table-row-height','Row height',30,22,64)
em('bases-table-font-size','Table text',0.875,0.65,1.4,0.005)
weight('bases-table-header-weight','Column heading weight')
range('bases-table-column-border-width','Column dividers',1,0,4)
range('bases-table-row-border-width','Row dividers',1,0,4)
range('bases-table-cell-radius-focus','Focused cell corners',2,0,10)
range('bases-table-cell-radius-active','Active cell corners',2,0,10)
text('bases-table-cell-shadow-focus','Focused cell shadow','0 0 0 2px var(--interactive-accent)','CSS box-shadow or none.')
text('bases-table-cell-shadow-active','Active cell shadow','0 0 0 2px var(--background-modifier-border-focus)','CSS box-shadow or none.')
colors([['bases-table-border-color','Grid lines','border'],['bases-table-header-color','Column headings','muted'],
  ['bases-table-header-background','Header row','primary'],['bases-table-header-background-hover','Header hover','hover'],
  ['bases-table-row-background-hover','Hovered row','clear'],['bases-table-cell-background-active','Edited cell','primary'],
  ['bases-table-cell-background-disabled','Disabled cell','alt'],['bases-table-cell-background-selected','Selected cell','tint'],
  ['bases-table-summary-background','Summary row','primary'],['bases-table-summary-background-hover','Hovered summary row','hover'],
  ['bases-table-group-background','Group fill','alt'],['bases-group-heading-property-color','Group labels','muted']])
choice('bases-group-heading-property-display','Show group property name',['block','none'])
range('bases-group-heading-property-size','Group property size',12,10,18)
weight('bases-group-heading-property-weight','Group property weight',400)
range('bases-group-heading-value-size','Group value size',14,10,24)
weight('bases-group-heading-value-weight','Group value weight',600)
group('bases-cards','Bases · cards and Kanban')
range('bases-cards-radius','Card corners',6,0,32)
range('bases-cards-line-height','Card line height',24,18,44)
color('bases-cards-background','Card surface','primary')
color('bases-cards-cover-background','Card cover placeholder','alt')
color('bases-cards-container-background','Cards view background','clear')
text('bases-cards-shadow','Card shadow','0 0 0 1px var(--background-modifier-border)','CSS box-shadow or none.')
text('bases-cards-shadow-hover','Hovered card shadow','0 0 0 1px var(--background-modifier-border-hover)','CSS box-shadow or none.')
range('bases-kanban-container-gap','Kanban column gap',8,0,32)
range('bases-kanban-container-padding','Board padding',12,0,36)
range('bases-kanban-column-radius','Column corners',6,0,32)
range('bases-kanban-card-radius','Kanban card corners',6,0,32)
range('bases-kanban-line-height','Kanban line height',24,18,44)
text('bases-kanban-column-box-shadow','Column shadow','none','CSS box-shadow or none.')
text('bases-kanban-card-shadow','Kanban card shadow','0 0 0 1px var(--background-modifier-border), 0 1px 2px 0 rgba(0,0,0,.2)','CSS box-shadow or none.')
text('bases-kanban-card-shadow-hover','Kanban hovered card shadow','0 0 0 1px var(--background-modifier-border-hover), 0 1.5px 3px 0 rgba(0,0,0,.2)','CSS box-shadow or none.')
text('bases-kanban-card-shadow-focus','Kanban focused card shadow','0 0 0 2px var(--background-modifier-border-focus)','CSS box-shadow or none.')
colors([['bases-kanban-container-background','Board surface','clear'],['bases-kanban-column-background','Column surface','alt'],
  ['bases-kanban-column-header-background','Column header','clear'],['bases-kanban-card-background','Kanban card','primary'],
  ['bases-kanban-cover-background','Kanban card cover placeholder','secondary']])
group('datepicker','Date picker and Sync avatars')
colors([['date-picker-day-background-hover','Hovered day fill','hover'],['date-picker-day-color-hover','Hovered day text','text'],
  ['date-picker-day-selected-background','Selected day fill','accent'],['date-picker-day-selected-color','Selected day text','white']])
for (const [i,hue] of ['red','orange','yellow','green','cyan','blue','purple','pink'].entries()) {
  color('sync-avatar-color-' + (i+1),'Sync avatar color ' + (i+1),hue)
}
group('pdf','PDF and diagrams')
color('pdf-background','PDF workspace','primary')
color('pdf-sidebar-background','PDF sidebar','primary')
text('pdf-shadow','Page shadow','none','CSS box-shadow. Reset to use the native shadow.')
text('pdf-spread-shadow','Spread shadow','0 0 0 1px rgba(0,0,0,.05)','CSS box-shadow or none.')
text('pdf-thumbnail-shadow','Thumbnail shadow','0 0 0 1px rgba(0,0,0,.15), 0 2px 8px rgba(0,0,0,.2)','CSS box-shadow or none.')
range('pdf-popup-width','PDF popup width',280,180,520,'px',10)
style('.workspace .pdf-container .pdfViewer', {
  'padding-bottom':range('island-pdf-bottom','Viewer bottom padding',0,0,120,'px',4)
})
range('popover-pdf-width','PDF preview width',450,250,900,'px',10)
range('popover-pdf-height','PDF preview height',400,160,900,'px',10)
font('font-mermaid','Mermaid font')
colors([['mermaid-background','Diagram surface','primary'],['mermaid-text-color','Diagram labels','text'],
  ['mermaid-muted-color','Diagram muted text','muted'],['mermaid-line-color','Connectors','text'],
  ['mermaid-surface','Diagram nodes','secondary'],['mermaid-surface-alt','Alternate nodes','alt'],
  ['mermaid-border-color','Node borders','edge'],['mermaid-accent','Diagram accent','accent'],
  ['mermaid-critical','Critical state','red'],['mermaid-error','Error state','red']])
weight('mermaid-bold-weight','Diagram bold weight',600)
weight('mermaid-heading-weight','Diagram heading weight',600)
weight('mermaid-title-weight','Diagram title weight',600)
for (const [i,hue] of ['blue','orange','green','red','cyan','yellow','purple','pink'].entries()) {
  color('mermaid-color-' + (i+1),'Diagram series ' + (i+1),hue)
}
range('mermaid-radius','Diagram corners',4,0,24)

section('motion','Motion and interaction')
group('reveal','Edge reveals and hover')
range('island-reveal-time','Reveal duration',140,0,600,'ms',10)
range('island-hide-time','Hide duration',140,0,600,'ms',10)
range('island-hide-delay','Delay before hiding',0,0,1000,'ms',25)
choice('island-easing','Reveal easing',['ease-out','ease-in-out','linear','ease-in'])
range('island-hover-time','Button and navigation hover duration',0,0,500,'ms',10)
range('island-tab-time','Tab transition duration',0,0,500,'ms',10)
range('island-sidebar-time','Sidebar content fade on open',0,0,600,'ms',10,'Obsidian controls the width transition.')
range('island-menu-time','Menu entrance fade',0,0,500,'ms',10)
range('island-modal-time','Dialog entrance fade',0,0,500,'ms',10)
range('island-popover-time','Popover entrance fade',0,0,500,'ms',10)
range('island-tooltip-time','Tooltip entrance fade',0,0,500,'ms',10)
text('anim-motion-swing','Obsidian swing easing','cubic-bezier(0, .55, .45, 1)','CSS cubic-bezier or easing keyword.')
range('loading-icon-delay','Loading spinner delay',400,0,2000,'ms',50)
toggle('island-reduce-motion','Reduce motion','Suppress theme transitions and shorten Obsidian animation tokens. The system preference always wins.')
group('native-motion','Obsidian animation durations')
for (const [id,label,ms] of [['superfast','Very short',70],['fast','Short',140],['moderate','Medium',300],['slow','Long',560]]) {
  range('anim-duration-' + id,label,ms,0,1000,'ms',10,'For native interactions using this duration.')
}

section('mobile','Mobile and touch')
group('drawer','Drawers and navigation')
toggle('island-drawer-full-phone','Full-width drawer on phone','Expands mobile drawers to the full viewport width on phones.')
range('mobile-sidebar-min-width','Minimum drawer width',300,200,420,'px',10)
range('mobile-sidebar-max-width','Maximum drawer width',450,300,680,'px',10)
range('mobile-sidebar-width-pinned','Pinned tablet drawer width',350,240,560,'px',10)
range('mobile-sidebar-radius','Native drawer radius',0,0,32)
color('mobile-sidebar-background','Native drawer background','primary')
style('body.is-mobile .workspace-drawer', {
  '--mobile-sidebar-width':range('island-drawer-width','Drawer width',84,60,100,'vw',1,'Subject to Obsidian’s device-specific width limits.'),
  'background-color':color('island-drawer-fill','Drawer background','secondary'),
  'border-radius':range('island-drawer-radius','Drawer corners',0,0,32)
})
style('body.is-mobile .workspace-drawer .tree-item-self', {
  'font-size':range('island-mobile-tree-size','Tree text size',15,12,24),
  'padding-block':range('island-mobile-tree-padding','Tree vertical padding',8,6,20)
})
range('navbar-height','Navbar height',80,44,110)
range('navbar-radius','Native navbar radius',0,0,48)
text('navbar-width','Navbar width','100%','CSS width such as 100% or calc(100% - 24px).')
text('navbar-max-width','Navbar max width','100%','CSS max-width value.')
style('body.is-mobile .mobile-navbar', {
  'background-color':color('island-navbar-fill','Navigation background','primary'),
  'border-radius':range('island-navbar-radius','Navigation corners',0,0,48)
})
style('body.is-mobile .mobile-navbar .mobile-navbar-actions', {
  '--icon-size':range('island-navbar-icon','Navigation icon size',26,16,30)
})
group('touch','Touch targets and toolbar')
range('touch-size-xs','Extra small touch target',30,24,44)
range('touch-size-s','Small touch target',40,32,52)
range('touch-size-m','Medium touch target',44,44,56)
range('touch-size-l','Large touch target',52,48,68)
range('touch-size-xl','Extra large touch target',60,48,80)
range('mobile-toolbar-height','Editing toolbar height',52,36,72)
range('toolbar-option-width','Toolbar option width',40,32,64)
range('view-header-height','Mobile view header height',52,36,72)
range('view-top-spacing-markdown','Markdown top spacing',8,0,32)
style('body.is-mobile .mobile-toolbar-options-list', {
  'background-color':color('island-toolbar-fill','Editing toolbar','secondary'),
  'border-radius':range('island-toolbar-radius','Toolbar corners',44,0,48)
})
style('body.is-mobile .mobile-toolbar-options-container .mobile-toolbar-option', {
  'min-width':range('island-mobile-action','Toolbar action width',44,40,64),
  color:color('island-toolbar-color','Toolbar symbols','text')
})
style('body.is-mobile .workspace .mod-root :is(.markdown-preview-view,.cm-scroller)', {
  'padding-inline':range('island-mobile-margin','Note side padding',24,10,48)
})
color('tab-switcher-background','Tab overview background','secondary')
text('tab-switcher-menubar-background','Tab overview menubar','linear-gradient(to top, var(--background-secondary), transparent)','CSS background or gradient.')
text('tab-switcher-preview-shadow','Tab thumbnail shadow','0 0 0 1px color-mix(in oklch, var(--mono-100) 5%, transparent)','CSS box-shadow or none.')
text('tab-switcher-preview-shadow-active','Active thumbnail shadow','0 0 0 2px var(--color-accent)','CSS box-shadow or none.')
text('tab-switcher-preview-background-shadow','Thumbnail depth shadow','0 4px 30px 2px rgba(0,0,0,.2)','CSS box-shadow or none.')
range('tab-switcher-preview-radius','Tab thumbnail radius',10,0,30)
