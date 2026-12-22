import {chromium} from 'playwright-core'
import {createServer} from 'node:http'
import {readFileSync} from 'node:fs'
import {resolve,sep,extname} from 'node:path'
import assert from 'node:assert/strict'
const headers=Object.fromEntries(readFileSync('dist/_headers','utf8').trim().split(/\r?\n/).slice(1).map(l=>[l.split(':')[0].trim(),l.slice(l.indexOf(':')+1).trim()]))
const server=createServer((req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 const file=resolve('dist','.'+path+(path.endsWith('/')?'index.html':''))
 try{
 if(!file.startsWith(resolve('dist')+sep))throw Error()
 const data=readFileSync(file)
 res.writeHead(200,{...headers,'Content-Type':({'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.svg':'image/svg+xml'})[extname(file)]||'application/octet-stream'})
 res.end(data)
 }catch{res.writeHead(404);res.end()}
})
server.listen(0,'127.0.0.1')
let browser
try{
browser=await chromium.launch({channel:'chrome',headless:true})
for(const width of [375,820,1440]){
 const p=await browser.newPage({viewport:{width,height:900}})
 p.setDefaultTimeout(4000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await p.goto('http://127.0.0.1:'+server.address().port)
 await p.evaluate(()=>document.fonts.ready)
 console.log(width,await p.evaluate(()=>[document.body.scrollWidth,document.querySelector('h1').clientHeight,[...document.querySelectorAll('select')].map(el=>el.clientWidth)]))
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 if(width===1440)await p.screenshot({path:'vista.png'})
 await p.click('.arrows button:last-child')
 assert.equal(await p.locator('.slide:visible').getAttribute('href'),'/casas/los-tilos/')
 await p.selectOption('[name=op]','Alquiler')
 await p.selectOption('[name=zona]','Pilar')
 await p.click('form button')
 assert.equal(await p.locator('.card:visible').count(),1)
 await p.selectOption('[name=dorm]','5')
 await p.click('form button')
 assert(await p.locator('#empty').isVisible())
 await p.click('#reset')
 assert.equal(await p.locator('.card:visible').count(),6)
 await p.click('#preguntas summary')
 assert(await p.locator('#preguntas p').first().isVisible())
 await p.locator('.card').first().click()
 assert.match(await p.locator('main .btn').getAttribute('href'),/^https:\/\/wa\.me\/\?text=/)
 assert.deepEqual(errors,[])
 await p.close()
}
}finally{await browser?.close();server.close()}
