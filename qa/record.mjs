import puppeteer from 'puppeteer-core'
import { spawn } from 'node:child_process'
import fs from 'node:fs'

const root = new URL('..', import.meta.url).pathname
const framesDir = root + 'media/frames'
fs.rmSync(framesDir, { recursive: true, force: true })
fs.mkdirSync(framesDir, { recursive: true })

const server = spawn('npx', ['vite', 'preview', '--port', '4177', '--strictPort'], { cwd: root, stdio: 'pipe' })
await new Promise(r => setTimeout(r, 2500))
const browser = await puppeteer.launch({
  executablePath: '/home/hatch/workspace/fashion-website/.browsers/chrome-headless-shell/linux-159.0.8154.112/chrome-headless-shell-linux64/chrome-headless-shell',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

let frameIndex = 0
const stamps = []
async function record(page, segment) {
  const client = await page.createCDPSession()
  client.on('Page.screencastFrame', async ({ data, sessionId, metadata }) => {
    const name = `${segment}-${String(frameIndex++).padStart(5, '0')}.jpg`
    fs.writeFileSync(`${framesDir}/${name}`, Buffer.from(data, 'base64'))
    stamps.push({ segment, name, ts: metadata.timestamp })
    try { await client.send('Page.screencastFrameAck', { sessionId }) } catch {}
  })
  await client.send('Page.startScreencast', { format: 'jpeg', quality: 82, maxWidth: 1280, maxHeight: 900, everyNthFrame: 2 })
  return client
}
const wait = ms => new Promise(r => setTimeout(r, ms))
async function smoothScroll(page, y, ms = 2600) {
  await page.evaluate((target, dur) => new Promise(done => {
    const start = window.scrollY, t0 = performance.now()
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur)
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2
      window.scrollTo(0, start + (target - start) * e)
      if (k < 1) requestAnimationFrame(step); else done()
    }
    requestAnimationFrame(step)
  }), y, ms)
}
async function clickText(page, text) {
  await page.evaluate((t) => {
    const el = [...document.querySelectorAll('button, a')].find(e => e.textContent.trim().startsWith(t))
    if (el) { el.scrollIntoView({ block: 'center' }); el.click() }
  }, text)
  await wait(900)
}

// Desktop segment
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 720 })
await page.goto('http://localhost:4177/', { waitUntil: 'networkidle2', timeout: 60000 })
const client = await record(page, 'desktop')
await wait(4200)                                   // hero entrance + light field
await page.mouse.move(900, 300, { steps: 24 })
await wait(1200)
await smoothScroll(page, 780, 3000)                // gallery
await wait(1800)
await smoothScroll(page, 1750, 3200)               // salon
await wait(1200)
await clickText(page, 'Dresses')                   // filter
await wait(1400)
await clickText(page, 'All')
await clickText(page, 'Quick view')                // quick view
await wait(1600)
await page.evaluate(() => [...document.querySelectorAll('button')].find(e => e.textContent.trim() === 'M')?.click())
await wait(700)
await clickText(page, 'Add to bag')                // cart drawer
await wait(2200)
await page.evaluate(() => document.querySelector('[aria-label="Close bag"]')?.click())
await wait(800)
await page.evaluate(() => document.querySelector('#lookbook')?.scrollIntoView({ behavior: 'smooth' }))
await wait(2600)
await page.evaluate(() => document.querySelector('[aria-label="Scroll lookbook forward"]')?.click())                      // lookbook scroll
await wait(2000)
await page.evaluate(() => document.querySelector('#fitting')?.scrollIntoView({ behavior: 'smooth' }))
await wait(2400)
await page.type('#f-name', 'Gamal Ellithy', { delay: 45 })
await page.type('#f-email', 'hello@example.com', { delay: 35 })
await wait(1600)
await client.send('Page.stopScreencast')
await page.close()

// Mobile segment
const mob = await browser.newPage()
await mob.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true })
await mob.goto('http://localhost:4177/', { waitUntil: 'networkidle2', timeout: 60000 })
const mclient = await record(mob, 'mobile')
await wait(3600)
await smoothScroll(mob, 900, 3000)
await wait(1400)
await smoothScroll(mob, 2100, 3200)
await wait(1600)
await clickText(mob, 'Coats')
await wait(1600)
await smoothScroll(mob, 1500, 2400)
await wait(1800)
await mclient.send('Page.stopScreencast')
await mob.close()

await browser.close()
server.kill()
fs.writeFileSync(root + 'media/stamps.json', JSON.stringify(stamps))
console.log('frames', frameIndex)
