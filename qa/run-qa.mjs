import puppeteer from 'puppeteer-core'
import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const root = new URL('..', import.meta.url).pathname
const server = spawn('npx', ['vite', 'preview', '--port', '4176', '--strictPort'], { cwd: root, stdio: 'pipe' })
await new Promise(r => setTimeout(r, 2500))
const browser = await puppeteer.launch({
  executablePath: '/home/hatch/workspace/fashion-website/.browsers/chrome-headless-shell/linux-159.0.8154.112/chrome-headless-shell-linux64/chrome-headless-shell',
  headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'],
})
const results = { consoleErrors: [], pageErrors: [], viewports: {}, interactions: {} }
const shot = n => new URL(`./${n}.png`, import.meta.url).pathname
try {
  for (const [name, width, height] of [['mobile360',360,740],['mobile',390,844],['tablet',768,1024],['laptop',1024,768],['desktop',1440,900],['large',1920,1080]]) {
    const page = await browser.newPage()
    page.on('console', m => { if (m.type() === 'error') results.consoleErrors.push(`${name}: ${m.text()}`) })
    page.on('pageerror', e => results.pageErrors.push(`${name}: ${e.message}`))
    await page.setViewport({ width, height })
    await page.goto('http://localhost:4176/', { waitUntil: 'networkidle2', timeout: 60000 })
    await new Promise(r => setTimeout(r, 2200))
    results.viewports[name] = {
      width,
      overflowPx: await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth),
      h1: await page.evaluate(() => document.querySelector('h1')?.getAttribute('aria-label')),
      imagesLoaded: await page.evaluate(() => [...document.images].filter(i => i.complete && i.naturalWidth > 0).length + '/' + document.images.length),
    }
    await page.screenshot({ path: shot(`${name}-hero`) })
    await page.evaluate(() => document.querySelector('#collection')?.scrollIntoView())
    await new Promise(r => setTimeout(r, 1500))
    await page.screenshot({ path: shot(`${name}-collection`) })
    await page.close()
  }
  const page = await browser.newPage()
  page.on('console', m => { if (m.type() === 'error') results.consoleErrors.push(`interactions: ${m.text()}`) })
  page.on('pageerror', e => results.pageErrors.push(`interactions: ${e.message}`))
  await page.setViewport({ width: 1440, height: 900 })
  await page.goto('http://localhost:4176/', { waitUntil: 'networkidle2', timeout: 60000 })
  await new Promise(r => setTimeout(r, 1600))
  const clickText = async (text) => {
    const ok = await page.evaluate((t) => {
      const el = [...document.querySelectorAll('button, a')].find(e => e.textContent.trim().startsWith(t))
      if (el) { el.scrollIntoView({ block: 'center' }); el.click(); return true }
      return false
    }, text)
    await new Promise(r => setTimeout(r, 600))
    return ok
  }
  results.interactions.filterDresses = await clickText('Dresses')
  results.interactions.visibleAfterFilter = await page.evaluate(() => document.querySelectorAll('#collection article').length)
  await page.select('select[aria-label="Sort products"]', 'price-asc')
  await new Promise(r => setTimeout(r, 400))
  results.interactions.sortFirstPrice = await page.evaluate(() => document.querySelector('#collection article')?.textContent.match(/€[\d,]+/)?.[0])
  await clickText('All')
  results.interactions.quickView = await clickText('Quick view')
  await clickText('Add to bag')
  results.interactions.sizeRequiredError = await page.evaluate(() => document.body.textContent.includes('Please choose a size first'))
  await page.evaluate(() => [...document.querySelectorAll('button')].find(e => e.textContent.trim() === 'M')?.click())
  await new Promise(r => setTimeout(r, 300))
  await clickText('Add to bag')
  results.interactions.cartOpened = await page.evaluate(() => document.body.textContent.includes('Reserve for fitting'))
  await page.screenshot({ path: shot('desktop-cart') })
  await clickText('Reserve for fitting')
  results.interactions.reserved = await page.evaluate(() => document.body.textContent.includes('nothing was charged'))
  await page.keyboard.press('Escape')
  await page.evaluate(() => document.querySelector('#fitting')?.scrollIntoView())
  await new Promise(r => setTimeout(r, 800))
  await clickText('Request fitting')
  results.interactions.formErrors = await page.evaluate(() => document.body.textContent.includes('Tell us your name'))
  await page.type('#f-name', 'Test Person')
  await page.type('#f-email', 'test@example.com')
  await page.focus('#f-date'); await page.keyboard.type('01152027'); await new Promise(r => setTimeout(r, 300))
  await clickText('Request fitting')
  results.interactions.formSuccess = await page.evaluate(() => document.body.textContent.includes('Request noted'))
  await page.close()
} finally {
  writeFileSync(new URL('./results.json', import.meta.url), JSON.stringify(results, null, 2))
  await browser.close(); server.kill()
}
console.log(JSON.stringify(results, null, 2))
