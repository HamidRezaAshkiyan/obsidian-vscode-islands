// Optional development check. Point at an existing Playwright installation
// with the first argument, or run with Playwright available locally.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)(process.argv[2] || 'playwright')
const url = new URL('../preview/index.html', import.meta.url)
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 800 }, reducedMotion: 'reduce' })
  page.setDefaultTimeout(3000)
  const full = process.argv.includes('--full')
  if (full) await page.route('**/theme.css', route => route.fulfill({ path: 'theme-full.css', contentType: 'text/css' }))
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const first = selector => page.locator(selector).first()
  const css = (selector, property) => first(selector).evaluate((el, prop) => getComputedStyle(el)[prop], property)
  const card = '.mod-root .workspace-tab-container'
  const ribbon = '.workspace-ribbon'
  const status = '.status-bar'
  const edges = async (left, bottom) => {
    assert.equal(await css(ribbon, 'opacity'), String(left))
    assert.equal(await css(status, 'opacity'), String(bottom))
  }
  for (const mode of ['dark', 'light']) {
    await page.goto(url.href + '?theme=' + mode)
    await page.mouse.move(600, 280)
    await edges(0, 0)
    await page.evaluate(() => document.body.classList.add('islands-dark-flat', 'islands-light-flat'))
    assert.equal(await css(card, 'borderRadius'), '8px')
    assert((await css(ribbon, 'transitionDuration')).split(', ').every(value => value === '0s'))
    assert.equal(await css(ribbon, 'width'), '16px')
    assert.equal(await css(status, 'height'), '16px')
    await page.mouse.move(4, 180)
    await edges(1, 0)
    await page.mouse.move(80, 799)
    await edges(0, 1)
    await page.mouse.move(600, 280)
    await first('.side-dock-ribbon-action').focus()
    await edges(1, 0)
    await first('.status-bar-item').focus()
    await edges(0, 1)
    await first('summary').click()
    for (const name of ['ribbon','status']) {
      const field = first('[data-off=islands-' + name + '-visible]')
      await field.uncheck()
      await edges(Number(name === 'ribbon'), Number(name === 'status'))
      await field.check()
      await edges(0, 0)
    }
    await first('#stackTabs').check()
    assert.equal(await css(card, 'overflowX'), 'auto')
    assert(await first(card).evaluate(el => el.scrollWidth > el.clientWidth))
    await first('#stackTabs').uncheck()
    assert.equal(await css('.mod-left-split', 'marginInlineEnd'), '4px')
    assert.equal(await css('.mod-right-split', 'marginInlineStart'), '4px')
    assert.equal(await css('.mod-root .workspace-tabs', 'gap'), '2px')
    await first('[name=island-gap]').press('ArrowLeft')
    assert.equal(await css('.mod-root', 'gap'), '3px')
    await first('[data-on=island-focus-ring]').check()
    assert.equal(await css(card, 'outlineWidth'), '2px')
    const original = await css(card, 'backgroundColor')
    await first('[name=island-editor-fill]').fill('#375888')
    assert.equal(await css(card, 'backgroundColor'), 'rgb(55, 88, 136)')
    await first('#toggleThemeBtn').click()
    assert.notEqual(await css(card, 'backgroundColor'), 'rgb(55, 88, 136)')
    await first('#toggleThemeBtn').click()
    assert.equal(await css(card, 'backgroundColor'), 'rgb(55, 88, 136)')
    await first('summary').click()
    await first('#resetStyles').click()
    assert.equal(await css('.mod-root', 'gap'), '4px')
    assert.equal(await css(card, 'backgroundColor'), original)
    await first('summary').click()
    for (const side of ['Left','Right']) {
      const button = first('#toggle' + side + 'Btn')
      const split = first('.mod-' + side.toLowerCase() + '-split')
      await button.click()
      assert(!await split.isVisible())
      await button.click()
      assert(await split.isVisible())
    }
    for (const [trigger,overlay] of [['#toggleMenuBtn','#contextMenu'],['#togglePaletteBtn','#paletteModal']]) {
      await first('summary').click()
      await first(trigger).click()
      assert(await first(overlay).isVisible())
      await page.keyboard.press('Escape')
      assert(!await first(overlay).isVisible())
    }
    // Exercise platform scoping with a synthetic frame and mobile drawer.
    // OS caption hit testing still needs an actual Obsidian window.
    await page.evaluate(() => {
      document.querySelector('.titlebar-button-container').classList.add('mod-right')
      document.body.classList.add('is-frameless','is-hidden-frameless')
    })
    for (const platform of ['mod-macos','mod-linux','mod-windows']) {
      await page.evaluate(name => document.body.classList.add(name), platform)
      assert.equal(await css('.mod-close > svg', 'display') === 'none', platform === 'mod-windows')
      assert.equal(await css(card, 'borderRadius'), '8px')
      await page.evaluate(name => document.body.classList.remove(name), platform)
    }
    await page.evaluate(() => {
      document.body.insertAdjacentHTML('beforeend', '<div class="workspace-drawer"></div>')
      document.body.style.setProperty('--island-drawer-radius','17px')
    })
    assert.equal(await css('.workspace-drawer','borderRadius'), '0px')
    await page.evaluate(() => document.body.classList.add('is-mobile'))
    assert.equal(await css('.workspace-drawer','borderRadius'), full ? '17px' : '0px')
    assert.equal(await css(card,'borderRadius'), '0px')
    await edges(1, 1)
  }
  const phone = await browser.newPage({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })
  await phone.goto(url.href)
  for (const el of [ribbon, status]) {
    assert.equal(await phone.locator(el).evaluate(node => getComputedStyle(node).opacity), '1')
  }
  assert.deepEqual(errors, [])
  console.log('Both palettes passed preview, interaction and platform scope checks.')
} finally {
  await browser.close()
}
