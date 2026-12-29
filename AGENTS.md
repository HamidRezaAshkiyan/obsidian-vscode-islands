# AGENTS.md — VS Code Modern Islands

## Ownership and distribution

Leave changes uncommitted. Never commit, amend, rewrite history or push, including indirectly. Report changes, verification and a suggested commit message.

Obsidian installs only `theme.css` and `manifest.json`. Keep the CSS header version in sync with the manifest and preserve the declared minimum app version of 1.6.0. No JavaScript runs in the vault. The installer copies or symlinks those two files. The README links to Border’s reference CSS and MIT license. Review upstream licenses before reusing code.

## Source layout

Edit the sources and regenerate `theme.css` in the same change. The build uses Node.js 18+ and built-in modules only. Run commands from the repository root.

| File | Responsibility |
| --- | --- |
| `src/workspace.css` | Foundation tokens, palette fallbacks, permanent desktop cards, edge reveals |
| `src/components.css` | Windows caption buttons, floating panels, controls, content radii |
| `src/cards.css` | Shared panel bindings, focus outline and reduced motion |
| `src/options.css` | Full edition layers, optional icons, auto-hide and motion |
| `src/settings/catalog.mjs` | Shared control definitions, picker samples and scoped rule generator |
| `src/settings/*.mjs` | Ordered controls and local selector bindings grouped by subject |
| `scripts/build.mjs` | Validation and assembly of scoped CSS and embedded Style Settings YAML |
| `preview/index.html` | Interactive mock using the shipped CSS, with no plugin dependency |

```bash
node scripts/build.mjs --full
node scripts/build.mjs --check
node scripts/build.mjs --check --app-css /path/to/obsidian/app.css
node scripts/test-preview.mjs
```

The optional app audit follows variable references to native or theme properties. Use a matching local app stylesheet and keep it outside the repository. The optional preview suite needs Playwright and its Chromium browser. If Playwright is installed elsewhere, pass its absolute package directory as the first argument. Neither test dependency ships with the theme.

## Invariants

- The desktop card layout applies to both palettes without a plugin. Do not reintroduce layout switches or condition the layout on any saved setting. Exclude mobile from desktop geometry and preserve its drawer, safe-area and navigation behavior.
- Keep the tab row above the card. Clip ordinary tab content only. Preserve stacked scrolling, resize hit areas, the vault profile in normal flow, native sidebar collapse and inline margins for open sidebars. Use vertical split gaps for columns. Tab headers already separate rows.
- Use Obsidian’s native palette, accent, fonts and Markdown styling by default. Keep the approved shared defaults of 8px radius, 16px gap and 1px border. Local editor and sidebar tokens inherit those defaults until explicitly set.
- Keep Windows caption rules under `body.mod-windows.is-frameless`. Use the original clickable elements and pointer-transparent masks. Preserve drag regions, frame offsets, red Close hover, 44px integrated targets and separate-frame button widths. Never replace native OS chrome.
- Restrict edge hiding to hover-capable desktops. The 16px strips must remain reachable by hover and focus. Respect Show ribbon and use `--ribbon-width` for header offsets. Reserve status space only in windows with a bar. Keep reveal and hide timing independent and respect reduced motion.

## Style Settings contract

Use the stable `vscode-modern-islands` namespace. Keep the saved geometry IDs `island-radius`, `island-gap` and `island-border-width` in pixels. The two edge controls are nonempty class selects. CSS looks only for the disabled class, so reset, plugin removal and a fresh vault produce the same defaults.

| ID | Enabled by default | Disabled |
| --- | --- | --- |
| `islands-status` | `islands-status-auto` | `islands-status-visible` |
| `islands-ribbon` | `islands-ribbon-auto` | `islands-ribbon-visible` |

1. Prefer an existing, consumed Obsidian token. Check its unit, selector and any local redeclaration in the installed app. A variable declaration alone does not establish a working control.
2. Use `island-` for new theme tokens and optional classes. Define shared fallbacks in the CSS. For full-edition optional component properties use `style(selector, properties)` to emit a style query that only applies while the value is saved. Check specificity on the actual target.
3. Keep everyday options open and advanced groups collapsed. Pair Light and Dark colors in one control. Picker defaults are samples. Avoid writing them into the base CSS. Include prerequisites in descriptions.
4. The builder checks unique IDs, class consumers, scoped targets, missing theme tokens, slider bounds, steps, swatches, option defaults and generated-file drift. The plugin parses the generated YAML. Recheck both the plugin and the app audit when adding controls.
5. Update [CUSTOMIZATION.md](CUSTOMIZATION.md) when counts, behavior or test coverage change.

## Verification

Run the preview suite and open `preview/index.html` for a visual check. Capture the README images with `?clean=1` and `?theme=light&clean=1` at 1440 × 800 and device scale 2, away from the screen edges.

Use a disposable vault for app testing. Compare both palettes before and after without Style Settings, with old saved preferences, with customized values and after reset. Check palette and theme switching, split editors, stacked tabs, resizers, keyboard focus, collapsed sidebars and reduced motion. Verify Reading view and Live Preview separately. Test desktop title bar modes and, where available, real mobile and native window interactions. Distinguish simulated checks from platform testing in the report.
