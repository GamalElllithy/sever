import puppeteer from 'puppeteer-core'
import { spawn } from 'node:child_process'
const server = spawn('npx',['vite','preview','--port','4178','--strictPort'],{cwd:process.cwd(),stdio:'pipe'})
await new Promise(r=>setTimeout(r,2500))
const b = await puppeteer.launch({executablePath:'/home/hatch/workspace/fashion-website/.browsers/chrome-headless-shell/linux-159.0.8154.112/chrome-headless-shell-linux64/chrome-headless-shell',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']})
const p = await b.newPage(); await p.setViewport({width:1440,height:900})
await p.goto('http://localhost:4178/',{waitUntil:'networkidle2'})
await new Promise(r=>setTimeout(r,1800))
for (const [sel,name] of [['#campaign','desktop-campaign'],['#lookbook','desktop-lookbook'],['#fitting','desktop-fitting']]) {
  await p.evaluate(s=>document.querySelector(s)?.scrollIntoView(),sel)
  await new Promise(r=>setTimeout(r,1600))
  await p.screenshot({path:`qa/${name}.png`})
}
await b.close(); server.kill(); console.log('done')
