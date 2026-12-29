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

```bash
python3 -m http.server 8765
# Open http://localhost:8765/preview/
```

## Releases

Stable versions are available under [GitHub Releases](https://github.com/HamidRezaAshkiyan/obsidian-vscode-islands/releases). Download the two individual assets, `manifest.json` and `theme.css`, for manual installation.

### Publishing a new version

1. Update `version` in `manifest.json` and the version in the `theme.css` header to the same new `x.y.z` version.
2. Run `bash scripts/check-release.sh` to validate the metadata and both installer modes.
3. Commit and merge the version changes into `main`.
4. Create and push a tag matching that exact version, without a `v` prefix (for example, `1.0.1`).

GitHub Actions will validate the tag, attest the two theme files, and publish them as individual release assets. No dependency installation or build step is needed. If publishing fails before the release exists, rerun the workflow for the same tag. Do not overwrite or reuse an already published version.

This follows the [Obsidian theme release guide](https://docs.obsidian.md/themes/github-actions).
