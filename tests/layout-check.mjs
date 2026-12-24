import {readFileSync} from "node:fs"
import {chromium} from 'playwright'
import sharp from 'sharp'
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH,args:['--disable-gpu','--disable-dev-shm-usage']})
for (let width of [1440,390,320,960]) {
 const page=await browser.newPage({viewport:{width,height:900}})
 await page.route("https://preview.test/**",route=>{const path=new URL(route.request().url()).pathname;return route.fulfill(path==="/"?{contentType:"text/html",body:readFileSync("dist/index.html","utf8").replaceAll("loading=\"lazy\"","loading=\"eager\"")}:{path:"dist"+path})}); await page.goto("https://preview.test/")
 if(await page.locator("img").evaluateAll(els=>els.some(el=>!el.naturalWidth))) throw Error("missing image")
 console.log(width,await page.evaluate(async()=>{
 await document.fonts.ready
 return [document.body.scrollWidth,...[...document.querySelectorAll('img[alt=Movendo]')].map(i=>[i.width,i.height]),getComputedStyle(document.querySelector('.hero-copy')).color,...[...document.querySelectorAll('h1,h2')].filter(e=>e.scrollWidth>e.clientWidth+3).map(e=>e.textContent)]
 }))
 if(width===390||width===1440)await sharp(await page.screenshot({fullPage:true})).resize(width===390?88:245).toFile('/tmp/layout'+width+'.jpg')
 await page.close()
}
await browser.close()
