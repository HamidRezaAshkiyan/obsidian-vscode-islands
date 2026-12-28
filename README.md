# VS Code Modern Islands for Obsidian

Each group of tabs sits above a rounded card. The editor and sidebars use Obsidian’s primary background. A hint of your accent color separates the cards. Fresh installations inherit your fonts, accent, Markdown styles and syntax colors.

**Cards are permanent in Light and Dark.** The left ribbon and bottom status bar hide automatically on hover-capable desktops. All three behaviors work without plugins. Upgrading keeps your geometry and auto-hide preferences. Old card switches have no effect.

![Dark workspace with the file explorer, two editor cards and the outline](assets/preview-dark.png)

![Light workspace with the ribbon and status bar tucked away](assets/preview-light.png)

## Install

Copy `manifest.json` and `theme.css` to `<your-vault>/.obsidian/themes/VS Code Modern Islands/`. Select **VS Code Modern Islands** under **Settings → Appearance → Themes**. These two files are the complete theme.

The Bash installer can also copy or symlink them from the repository root.

```bash
./scripts/install.sh /path/to/your/vault
./scripts/install.sh --symlink /path/to/your/vault
```

## Find your controls

- Move the pointer to the **left edge** to reveal the ribbon and its sidebar toggle. Enable **Settings → Appearance → Show ribbon** in Obsidian.
- Move the pointer anywhere along the **bottom edge** to reveal the status bar. Both bars stay open during hover or keyboard focus. Touch-only desktops keep them visible.
- Mobile keeps its own drawers, navigation and tab switcher. The theme respects reduced motion.
- On Windows, the integrated and separate Obsidian title bars keep their original button targets. The operating system draws native window controls.

## Customize

Install the optional [Style Settings plugin](https://github.com/mgmeyers/obsidian-style-settings) and open **Settings → Style Settings → VS Code Modern Islands**. **Everyday settings** opens first. The other sections are collapsed and searchable. See the [control guide and validation report](CUSTOMIZATION.md) for all 16 categories.

| Everyday setting | Default | Try this |
| --- | --- | --- |
| Auto hide bottom status bar | Enabled | Select **Disabled** to keep status items visible |
| Auto hide left ribbon menu | Enabled | Select **Disabled** to pin the ribbon |
| Island corner radius | 8px | Increase for rounder cards |
| Island spacing | 16px | Use 6px for compact columns |
| Island border width | 1px | Set to 0px for borderless cards |
| Readable line width | 700px | Enable Obsidian’s **Readable line length** first |
| Accent by color scheme | Follow Obsidian | Choose separate Light and Dark colors |

A color row has independent Light and Dark swatches. Picker values are starting points. **Reset** clears an override and restores inheritance, including changes you make in Obsidian’s Appearance settings. Geometry and type settings are shared unless the label specifies a mode.

### Three ways to start

- **Focus on the active note.** Under **Workspace cards and dividers → Active and inactive editor groups**, enable the outline and set inactive opacity to 85%. Open a split to compare.
- **Add a backdrop.** Under **Colors and backgrounds → Workspace backdrop**, enter `linear-gradient(135deg, #253449, #352947)` for the dark layer. Lower the dark editor surface opacity under **Workspace cards and dividers → Editor cards** to see it through the card. Only use trusted image URLs. Remote backgrounds cause network requests.
- **Make notes easier to scan.** Under **Headings → Heading 2**, change the weight or add an underline. The **Typography and reading** section lets you choose different sizes for editing and reading.

## Interactive preview

Open [preview/index.html](preview/index.html) locally, or run `python3 -m http.server 8765` and visit [the preview](http://localhost:8765/preview/). **Customize** demonstrates a subset of controls using the actual stylesheet. Try per-mode surfaces, the active outline, stacked tabs and overlays. Reset clears both palettes. Changes stay in the page.

## Development and references

Edit `src/` and run `node scripts/build.mjs` to regenerate the distributed stylesheet. The build uses Node.js 18+ with no dependencies. Run `node scripts/build.mjs --check` to validate it. See [AGENTS.md](AGENTS.md) for the architecture and optional tests.

The workspace draws on the [Border 1.13.10 stylesheet by Akifyss](https://github.com/Akifyss/obsidian-border/blob/e78750f39410ba10492544c79a78ae3aa5ddefe5/theme.css) ([MIT license](https://github.com/Akifyss/obsidian-border/blob/e78750f39410ba10492544c79a78ae3aa5ddefe5/LICENSE)). The implementation is independent and uses [Obsidian’s CSS variables](https://docs.obsidian.md/css). No upstream theme is bundled or fetched.
