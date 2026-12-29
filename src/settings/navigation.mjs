import { section, group, range, weight, font, color, colors, choice, text, toggle, style } from './catalog.mjs'

section('tabs', 'Tabs and file headers')
group('tab-shape', 'Tab rows')
range('header-height', 'Tab row height', 40, 40, 60, 'px', 1, 'Applies to workspace headers. Leaves room for window controls.')
range('tab-max-width', 'Maximum tab width', 320, 100, 520, 'px', 5)
range('tab-font-size', 'Tab text size', 13, 10, 20)
weight('tab-font-weight', 'Tab text weight')
range('tab-radius', 'Inactive tab radius', 4, 0, 18)
range('island-tab-radius', 'Active tab radius', 6, 0, 18)
range('tab-container-padding-start', 'Tab strip start padding', 8, 0, 32)
range('tab-container-padding-end', 'Tab strip end padding', 8, 0, 32)
style('.workspace .mod-root .workspace-tab-header-container-inner', {
  gap: range('island-tab-gap', 'Space between tabs', 0, 0, 16)
})
style('.workspace .mod-root .workspace-tab-header-container .workspace-tab-header-inner', {
  'padding-inline': range('island-tab-padding', 'Horizontal label padding', 6, 0, 24),
  gap: range('island-tab-icon-gap', 'Icon to title spacing', 2, 0, 12)
})
style('.workspace .mod-root .workspace-tab-header-container .workspace-tab-header.is-active .workspace-tab-header-inner', {
  'font-weight': weight('island-tab-weight-active', 'Active tab weight', 500),
  'text-transform': choice('island-tab-case', 'Active tab case', ['none','uppercase','lowercase','capitalize']),
  'box-shadow': text('island-tab-active-shadow', 'Active tab shadow', 'none', 'CSS box-shadow. Overrides the active tab outline.')
})
toggle('island-auto-tabs', 'Auto hide tab labels', 'Hover or focus a tab row to reveal it. Drag regions, sidebar toggles and window controls stay in place.')
toggle('island-note-icons', 'Show Markdown tab icons')
group('tab-colors', 'Tab states and indicators')
colors([['island-tabs-fill','Tab strip','clear'],['island-tab-active','Active tab fill','primary'],
  ['island-tab-border','Active tab border','border'],['tab-background-hover','Outer tab hover','clear'],
  ['tab-inner-background-hover','Hover fill','hover'],
  ['tab-outline-color','Tab outline color','border'],
  ['tab-inner-border-color','Inner tab border','clear'],
  ['tab-inner-border-color-active','Active inner border','clear'],
  ['tab-inner-border-color-hover','Hovered inner border','clear'],
  ['tab-text-color-focused','Inactive text','muted'],['tab-text-color-focused-active','Active text in other groups','muted'],
  ['tab-text-color-focused-active-current','Current tab text','text'],['tab-text-color-focused-highlighted','Highlighted tab text','accent'],
  ['tab-text-color','Unfocused window text','faint'],
  ['tab-text-color-active','Unfocused window active text','muted'],['tab-divider-color','Tab divider','edge']])
style('.workspace .workspace-tab-header-container .workspace-tab-header:not(.is-active, :hover) .workspace-tab-header-inner', {
  'background-color': color('island-tab-idle','Inactive tab fill','clear')
})
style('.workspace .workspace-tab-header-status-icon', {
  color: color('island-tab-pin-color', 'Pinned / status icon', 'accent')
})
range('tab-inner-border-width','Inner tab border width',0,0,4)
range('island-tab-border-width','Active tab border width',1,0,4)
range('island-tab-indicator','Active underline thickness',0,0,5)
color('island-tab-indicator-color','Underline color','accent','Set a positive underline thickness.')
group('tab-actions','Tab buttons and stacks')
toggle('island-tab-close-always','Keep close buttons visible','For inactive editor tabs at least 5rem wide. Narrow tabs keep native hover behavior.')
for (const [id, label, selector] of [
  ['close-tab','Close tab','.workspace-tab-header-inner-close-button'],
  ['new-tab','New tab','.workspace-tab-header-new-tab .clickable-icon'],
  ['tab-menu','Tab list','.workspace-tab-header-tab-list .clickable-icon']
]) {
  style('.workspace .mod-root .workspace-tab-header-container ' + selector, {
    '--icon-size': range('island-' + id + '-size', label + ' icon size',16,12,22),
    color: color('island-' + id + '-color',label + ' icon','muted')
  })
  style('.workspace .mod-root .workspace-tab-header-container ' + selector + ':hover', {
    color: color('island-' + id + '-hover-ink', label + ' hover icon', 'text'),
    'background-color': color('island-' + id + '-hover-fill', label + ' hover fill', 'hover')
  })
}
range('tab-stacked-pane-width','Stacked pane width',700,260,1200,'px',10)
range('tab-stacked-header-width','Stacked spine width',40,32,70)
range('tab-stacked-font-size','Spine label size',13,10,20)
weight('tab-stacked-font-weight','Spine label weight')
choice('tab-stacked-text-writing-mode','Spine writing mode',['vertical-lr','vertical-rl','horizontal-tb'])
choice('tab-stacked-text-transform','Spine orientation',['rotate(0deg)','rotate(180deg)'])
choice('tab-stacked-text-align','Spine label alignment',['start','center','end'])
text('tab-stacked-shadow','Stack shadow','-8px 0 8px rgba(0,0,0,.05)','CSS box-shadow or none.')
style('.workspace .mod-root .workspace-tabs.mod-stacked .workspace-tab-header', {
  'background-color': color('island-spine-fill', 'Spine background', 'secondary'),
  'border-color': color('island-spine-border', 'Spine border', 'border')
})
group('file-headers', 'Note title bar and breadcrumbs')
font('file-header-font','Breadcrumb font')
range('file-header-font-size','Breadcrumb size',13,10,22)
weight('file-header-font-weight','Breadcrumb weight')
text('file-header-border','Bottom border','1px solid transparent','CSS border, such as 1px solid var(--background-modifier-border).')
choice('file-header-justify','Title alignment',['start','center','end'])
colors([['file-header-background','Header background','primary'],['file-header-background-focused','Focused header background','primary']])
style('.workspace .mod-root .view-header', {
  'padding-inline': range('island-header-pad-x', 'Header side padding', 12, 0, 32)
})
style('.workspace .mod-root .view-header-title-container', {gap:range('island-crumb-gap','Breadcrumb gap',4,0,16)})
style('.workspace .mod-root .view-header-breadcrumb', {
  color: color('island-crumb-color', 'Breadcrumb link', 'muted')
})
style('.workspace .mod-root .view-header-breadcrumb:hover', {
  color: color('island-crumb-hover', 'Breadcrumb hover', 'text')
})
style('.workspace .mod-root .view-header-title', {
  color: color('island-header-title-color', 'Note title color', 'text')
})
style('.workspace .mod-root .view-header .view-action', {
  color: color('island-view-action-color', 'Header action icons', 'muted')
})
toggle('island-auto-header','Auto hide breadcrumb controls','Reveal the title and actions on hover or keyboard focus.')

section('navigation','Ribbon, sidebars and file explorer')
group('ribbon-controls','Ribbon menu')
range('ribbon-width','Expanded ribbon width',44,40,80)
range('island-ribbon-edge','Hidden ribbon width',16,8,32)
color('island-ribbon-fill','Ribbon background','clear')
text('ribbon-padding','Ribbon padding','8px 4px 12px','CSS padding, in top, right, bottom, left order.')
style('body:not(.is-mobile) .workspace .workspace-ribbon :is(.side-dock-actions, .side-dock-settings)', {
  gap:range('island-ribbon-gap','Action spacing',6,0,20)
})
style('body:not(.is-mobile) .workspace-ribbon .side-dock-ribbon-action .svg-icon', {
  '--icon-size':range('island-ribbon-icon','Icon size',16,12,24)
})
style('body:not(.is-mobile) .workspace-ribbon .side-dock-ribbon-action', {
  'border-radius':range('island-ribbon-radius','Button corners',6,0,18)
})
style('body:not(.is-mobile) .workspace-ribbon .side-dock-ribbon-action:not(:hover)', {
  color:color('island-ribbon-ink','Ribbon icons','muted')
})
style('body:not(.is-mobile) .workspace-ribbon .side-dock-ribbon-action:hover', {
  'background-color':color('island-ribbon-hover-fill','Hovered icon fill','hover'),
  color:color('island-ribbon-hover-ink','Hovered icon','text')
})
style('body:not(.is-mobile) .workspace-ribbon .side-dock-ribbon-action.is-active', {
  color:color('island-ribbon-active-ink','Active icon','accent')
})
group('tree','Navigation tree')
style('.workspace :is(.nav-file-title, .nav-folder-title)', {
  'font-family':font('island-tree-font','File and folder font'),
  'padding-block':range('island-nav-pad-y','Vertical item padding',4,0,14),
  'padding-inline-end':range('island-nav-pad-x','Right item padding',8,0,24)
})
range('nav-item-size','Item size',13,10,22)
weight('nav-item-weight','Normal weight')
weight('nav-item-weight-hover','Hovered weight')
weight('nav-item-weight-active','Active weight')
range('nav-item-margin-bottom','Item gap',2,0,12)
range('island-tree-radius','Item radius',4,0,14)
range('nav-item-children-padding-start','Child indent',4,0,28)
range('nav-item-children-margin-start','Guide inset',12,0,32)
range('nav-indentation-guide-width','Guide width',1,0,5)
choice('nav-item-white-space','Long file names',['pre','pre-wrap','normal'])
colors([['nav-indentation-guide-color','Tree guides','guide'],['nav-collapse-icon-color','Expand arrows','faint'],
  ['collapse-icon-color','Shared collapse arrows','faint'],['collapse-icon-color-collapsed','Collapsed arrows','accent'],
  ['nav-item-color','Item text','muted'],['nav-item-color-hover','Hovered text','text'],['nav-item-color-active','Active text','text'],
  ['nav-item-background-hover','Hover fill','hover'],['nav-item-background-active','Active fill','hover'],
  ['nav-item-color-selected','Multi-selection text','text'],['nav-item-background-selected','Multi-selection fill','tint'],
  ['nav-item-color-highlighted','Highlighted text','accent'],
  ['nav-heading-color','Panel section heading','text'],['nav-heading-color-hover','Hovered section heading','text'],
  ['nav-heading-color-collapsed','Collapsed section heading','faint'],['nav-heading-color-collapsed-hover','Hovered collapsed heading','muted']])
weight('nav-heading-weight','Section heading weight',500)
weight('nav-heading-weight-hover','Hovered heading weight',500)
group('files','Files and folders')
toggle('island-file-icons','Show file icons')
toggle('island-folder-icons','Show folder icons')
colors([['island-file-icon','File icon color','muted','Requires file icons.'],['island-folder-icon','Folder icon color','muted','Requires folder icons.']])
style('.workspace .nav-folder-title .nav-folder-title-content', {
  color:color('island-folder-ink','Folder text','muted'),
  'font-weight':weight('island-folder-weight','Folder weight',400)
})
style('.workspace .nav-folder.is-collapsed > .nav-folder-title .nav-folder-title-content', {
  color:color('island-folder-closed','Collapsed folder text','muted')
})
range('island-file-marker','Active file stripe',0,0,6)
color('island-file-marker-color','Stripe color','accent','Set a positive active file stripe width.')
style('.workspace .nav-file-title.is-active', {
  'border-radius':range('island-active-file-radius','Active file radius',4,0,16),
  'box-shadow':text('island-active-file-shadow','Active file shadow','none','CSS box-shadow. Overrides the active file stripe.')
})
colors([['nav-tag-color','File extensions','faint'],['nav-tag-color-hover','Hovered extension','muted'],
  ['nav-tag-background','Extension fill','clear'],['nav-tag-color-active','Active extension','muted']])
weight('nav-tag-weight','Extension weight',600)
range('nav-tag-radius','Extension radius',4,0,14)
group('sidebar-header','Sidebar headers and vault switcher')
toggle('island-auto-nav','Auto hide navigation actions','Reveal by hovering or focusing the navigation header.')
toggle('island-auto-vault','Auto hide vault switcher','Reveal by hovering or focusing the vault switcher.')
style('.workspace .nav-header .nav-buttons-container', {
  gap:range('island-actions-gap','Action gap',2,0,20),
  'justify-content':choice('island-actions-align','Action alignment',['center','flex-start','flex-end','space-between'])
})
style('.workspace .sidebar-toggle-button', {
  color:color('island-sidebar-toggle-color','Sidebar toggle icon','muted')
})
range('sidebar-markdown-font-size','Notes in sidebars',14.4,10,24,'px',0.2)
range('island-vault-gap','Vault switcher gap',8,0,24)
range('vault-profile-radius','Vault item radius',4,0,16)
range('island-vault-radius','Vault card radius',8,0,24)
range('island-vault-border-width','Vault card border width',1,0,4)
color('island-vault-border-color','Vault card border color','border')
text('island-vault-shadow','Vault card shadow','none','CSS box-shadow. Reset to follow the left sidebar shadow.')
range('vault-profile-font-size','Vault name size',13,10,20)
weight('vault-profile-font-weight','Vault name weight',500)
colors([['island-vault-fill','Vault switcher surface','primary'],['vault-profile-color','Vault name','text'],['vault-profile-color-hover','Hovered vault name','text']])
style('body:not(.is-mobile) .workspace .workspace-split.mod-left-split .workspace-sidedock-vault-profile', {
  'padding-block':range('island-vault-padding','Vault switcher padding',8,2,18)
})
group('status-bar','Bottom status bar')
range('island-status-height','Expanded height',24,22,48)
range('island-status-edge','Hidden height',16,6,20)
range('island-status-inset','Horizontal padding',16,0,48)
range('island-status-border-width','Border width',0,0,4)
range('island-status-radius','Corner radius',0,0,24)
color('island-status-border-color','Border color','border')
text('island-status-shadow','Bar shadow','none','CSS box-shadow or none.')
range('status-bar-font-size','Text size',12,10,18)
colors([['status-bar-text-color','Status text','muted'],['island-status-fill','Bar background','clear']])
style('body:not(.is-mobile) .app-container:has(> .status-bar) > .status-bar', {
  gap:range('island-status-gap','Item spacing',4,0,20),
  'justify-content':choice('island-status-align','Status alignment',['safe flex-end','safe center','flex-start','space-between'])
})
style('body:not(.is-mobile) .status-bar .status-bar-item:hover', {
  'background-color':color('island-status-item-hover','Item hover fill','hover')
})
