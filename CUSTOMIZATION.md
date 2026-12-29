# Customization guide and verification report

The standard download includes **244 controls in 13 sections**. It keeps everyday settings, workspace controls and direct CSS bindings. For the complete catalog below, follow the [full edition installation instructions](README.md#install). Scoped overrides such as mobile drawer corners require the full edition.

The full edition exposes **1,164 controls in 16 sections** (1,257 total YAML entries including 93 organizational headings). This counts each of the 446 paired Light and Dark color pickers once. There are also 508 sliders, 101 text fields, 88 value dropdowns, 19 optional switches and two auto-hide dropdowns.

## Where to find a setting

| Section | Controls | Coverage |
| --- | ---: | --- |
| Everyday settings | 7 | Both auto-hide preferences, shared card geometry, readable width, accent |
| Colors and backgrounds | 51 | Surfaces, text, feedback, focus ring, translucent window surface, eight semantic colors, per-mode default canvas tint strength, images, gradients, scaling, blend mode, opacity, blur, saturation and brightness |
| Workspace cards and dividers | 60 | Outer and split margins, editor and left/right cards (surface, gradient/image, border style, thickness, radius, padding, blur, mode-specific shadows), active/inactive pane fills, opacity, filter, focus outline offset/style, resize handles and drag badges |
| Title bar and window controls | 19 | Title font, tracking, height, border and colors, non-Windows button states, Windows custom caption glyphs, radius, hover and Close states |
| Tabs and file headers | 75 | Row height, strip padding, maximum width, padding, tab states, outlines, inner borders, active weight/case/shadow, underline, pinned icons, button hover states, stacked spines, writing mode, breadcrumbs and auto-hide |
| Ribbon, sidebars and file explorer | 90 | Edge targets, padding, hover/active icons, tree typography, indentation, panel headings, collapse icons, folder states, active file stripe/radius/shadow, extensions, header actions, sidebar toggle, auto-hiding vault switcher card styling and status bar island options |
| Typography and reading | 54 | UI, body, code, print fonts, body scale steps, bold weight step, reading/editor overrides, paragraphs, margins, fold gutter, editor grid pattern, focus mode and inline titles with divider |
| Headings | 97 | Markdown markers and 15 controls per level from H1 through H6, including font, weight, tracking, decoration, case, reading margins and bottom divider |
| Editor, links and emphasis | 121 | Caret, selection text/fill, gutter fill, active line bar, links and filters, emphasis, underline, colored highlights and blend mode, lists, guide offsets, tasks, blockquotes, rules and full footnote styling |
| Code, tables and callouts | 108 | Blocks, line height, shadow, copy button, syntax tokens, inline code, keyboard hints, table cells, full-width toggle, header alignment, editing handles, selection blend mode, callout layout, shadow, icon size and types |
| Tags, properties and embeds | 97 | Tag states, property visibility/layout/raw frontmatter, row shadows, editing states, full chip states, seamless embeds, all 4 embed borders, embed toolbar blur/shadow, images, Dark mode image dimming and lightbox |
| Controls and icons | 86 | Icon sizes/strokes/active opacity, fields, shadows, buttons, CTA colors, dropdowns, flair badges, standard and small switches, sliders, numeric steppers, color swatches, scrollbars, hide-scrollbars toggle and native backdrop blur/glass tokens |
| Floating panels and settings | 85 | Shared and per-overlay borders/shadows/radii/backdrop filters (menu, command palette, autocomplete, popover, dialog, notice), tooltips, shortcut hints and settings inset card styling |
| Core views | 158 | Search, backlinks, enhanced outline, bookmarks, tags pane, empty tabs, Graph panel, Canvas borders/groups, Bases tables, toolbar, embeds, cards and Kanban, date picker, Sync avatars, PDF shadows/layout and full Mermaid series palette |
| Motion and interaction | 18 | Reveal and hide timing, delay, easing, hover, tab, sidebar, menu, dialog, popover and tooltip fades, Obsidian swing curve, loading delay, native durations and reduced motion |
| Mobile and touch | 38 | Full-width phone drawer toggle, drawer limits/colors/radii, navbar dimensions, full touch target scale, toolbar sizing, note margins and tab overview shadows/menubar |

## How overrides work

1. The workspace always uses desktop cards. The former Light and Dark layout selectors, saved choices and flat-layout exceptions are gone. Obsidian owns its mobile layout.
2. The original island radius, gap, border width and two auto-hide controls retain their IDs. The theme checks for explicit requests to keep a bar visible. With no saved selection, both bars reveal on hover or focus.
3. Shared settings supply fallbacks. For example, an explicit editor radius wins over the shared radius. Clearing that editor value makes the card follow shared geometry again. Active and inactive styling can refine individual editor groups.
4. Saved native variables flow through Obsidian’s own styles. Theme-specific variables use the `island-` prefix. Per-mode shadows and backgrounds select the current palette. The generator links optional declarations to their settings so a reset restores the original cascade.
5. The root stylesheet is a generated, standalone distribution file. The source modules, build script and optional Playwright tests stay in the repository. No build is needed for installation.

## Choosing values

- **Colors** — The app accent and some platform colors are dynamic. Picker samples approximate a fresh vault. Use Reset to return to the current app value. A shared accent change can be hidden by a more specific link, action or heading color.
- **Background layers** — Enter a CSS gradient, `url("…")` or `none`. Use a trusted source. Remote images depend on connectivity and the webview’s loading rules. Backdrop blur is visible through a translucent fill. A separate note header color may cover the top of a card.
- **Typography** — Use installed font families such as `"Segoe UI", sans-serif`. The available weights depend on the font. Heading margins apply to Reading view. Some editor controls need visible line numbers, source markers, raw properties or indentation guides.
- **Interactions** — Underlines and active file stripes need positive thickness. Enable optional icons and the focus outline before choosing their colors. Width limits apply when the available space permits. The app’s Readable line length, Show ribbon and core plugin preferences still apply.
- **Platforms** — Windows caption settings affect Obsidian-drawn controls. The operating system manages native frames. Mobile navbar and toolbar options apply to HTML controls on devices where Obsidian renders them. System reduced motion takes precedence over custom durations.

## Verification

Historical checks for the original full catalog used a disposable Windows vault with Obsidian 1.16.2 and Style Settings 1.0.9. The original theme, the new theme with no plugin and the plugin’s reset state were compared on the same note.

| Check | Result |
| --- | --- |
| Catalog and CSS | The build verified unique IDs, class and variable references, paired color samples, slider ranges and steps, dropdown defaults, scoped target collisions and release file consistency. Variable tracing against the extracted Obsidian 1.16.2 `app.css` found 0 orphaned tokens across all 1,164 controls (762 app-only tokens). Brace balance is 0, `!important` count is 0, and self-matching `@container style()` queries count is 0. |
| YAML and labels | Strict line-by-line parsing confirmed 1,257 YAML entries (1,164 controls and 93 headings), 0 obsolete card-layout switches, 0 color RGB-tuple format mismatches, and 0 duplicate labels within any settings group. |
| New hooks (Chromium) | Automated assertions verified heading/inline-title dividers (width alone renders a solid border), editor grid pattern, focus mode, seamless embeds, Dark mode image dimming, full-width tables, enhanced outline hierarchy, panel gradients, focus ring offset/style, status bar border/radius, vault card radius, hidden scrollbars, auto-hiding vault switcher, phone full-width drawer, Windows caption button radius, per-mode canvas tint parity (Light 93%, Dark 94%), per-overlay border override priority, reduced motion, and reset restoration. |
| Preview | `scripts/test-preview.mjs` passed both palettes, edge reveals, focus states, stacked tabs, split toggles, overlays, synthetic Windows/macOS/Linux frame scoping, mobile drawer scoping and touch-only behavior. |

The full catalog was checked against Obsidian 1.16.2 `app.css` for token consumers, YAML validity, brace balance, and selector scoping. The newly added 363 controls were validated via automated build checks and headless Chromium assertions; the prior 801-control baseline was previously verified in a live Obsidian 1.16.2 + Style Settings 1.0.9 vault.

### Remaining manual checks

- Reload the theme in Obsidian 1.16.2 with Style Settings 1.0.9 to visually verify all 1,164 control rows render cleanly and spot-check the newly added controls (including `island-h1-divider`..`h6`, `island-editor-grid`, `island-focus-mode`, `island-seamless-embeds`, `island-darken-images`, `island-table-full-width`, `island-outline-enhanced`, `island-hide-scrollbars`, `island-auto-vault`, `blur-*`, Bases 1.16.2 tokens, Mermaid series colors, and Date Picker/Sync tokens) in both Light and Dark modes, plus Reset.

- Check Windows Snap Layouts, dragging and double-click maximize on the target Windows installation. The theme leaves the app’s hit targets and drag regions in place. Native window manager behavior is outside the browser preview.
- Verify macOS traffic lights, Linux window managers, iOS and Android safe areas, tablet rails, touch gestures and native mobile chrome on real devices. The automated platform checks simulate CSS classes.
- Check graph recoloring after redraw, diagram and PDF output, print, specialized Bases layouts, community views and interactions with other snippets. A renderer may cache its palette or use a platform-specific control.
- The manifest keeps compatibility with Obsidian 1.6.0. Features introduced later require a version that supplies those views and tokens. Older engines can ignore optional style queries. Legacy releases can use different color formats for callouts and Canvas. The minimum supported app version was not tested.

### References

The design review covered [Border’s CSS and settings](https://github.com/Akifyss/obsidian-border/blob/e78750f39410ba10492544c79a78ae3aa5ddefe5/theme.css), [Minimal](https://github.com/kepano/obsidian-minimal), the [Style Settings format](https://github.com/mgmeyers/obsidian-style-settings), and the [Obsidian CSS reference](https://docs.obsidian.md/css), including [tabs](https://docs.obsidian.md/css/tabs) and [headings](https://docs.obsidian.md/css/headings). Local app CSS and the running DOM were used to check actual selectors and token consumers.
