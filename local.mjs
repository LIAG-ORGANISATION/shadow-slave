import {chromium} from 'playwright'
import {fileURLToPath} from 'node:url'
export const url='https://liag-organisation.github.io/shadow-slave/'
export const browser=await chromium.launch({executablePath:process.env.CHROMIUM || (await import('node:fs')).existsSync('/usr/bin/chromium') && '/usr/bin/chromium' || undefined,args:['--no-sandbox','--enable-unsafe-swiftshader']})
export async function makePage(){
 const p=await browser.newPage({reducedMotion:"reduce"})
 await p.route('**/*',r=>{
 const req=r.request().url()
 if (!req.startsWith(url))return r.abort()
 const pathname=new URL(req).pathname.slice(new URL(url).pathname.length).replace(/(^|\/)$/, '$1index.html')
 return r.fulfill({path:fileURLToPath(new URL('./docs/'+pathname,import.meta.url))})
 })
 return p
}
