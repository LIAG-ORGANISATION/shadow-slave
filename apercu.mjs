import {browser as b, url, makePage} from './local.mjs'
try {
 const p=await makePage()
 for(const [name,w,h] of [['index',1440,940],['index',390,844],['sunny',1350,850],['atlas',1300,820],['ashen-barrow',1280,800]]){
 await p.setViewportSize({width:w,height:name==='index'?h+120:h}); await p.goto(url+name+'.html')
 await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:'/tmp/'+name+w+'.jpg',quality:90})
 }
}finally{await b.close()}
